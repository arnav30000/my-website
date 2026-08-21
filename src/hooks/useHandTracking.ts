"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import type { HandLandmarker } from "@mediapipe/tasks-vision";
import { loadHandLandmarker } from "@/lib/handLandmarker";
import {
  assignHandRoles,
  getPalmCenter,
  getScrollIntent,
  isFistClosed,
  mapToScreen,
  normalizeToActiveRegion,
  POINTER_ACTIVE_REGION,
  type ScrollIntent,
} from "@/lib/gestureDetection";
import { clearHoverHighlight } from "@/lib/syntheticPointer";
import { lerp } from "@/lib/utils";

export type HandTrackingStatus =
  | "idle"
  | "requesting-permission"
  | "loading-model"
  | "tracking"
  | "hand-lost"
  | "error";

interface UseHandTrackingOptions {
  /** Turns the camera + tracking loop on or off. */
  enabled: boolean;
  videoRef: RefObject<HTMLVideoElement>;
  /** Moved via direct style.transform every frame — kept out of React state for perf. */
  cursorRef: RefObject<HTMLElement>;
  onFistClick?: (point: { x: number; y: number }) => void;
  /** Fired every tracked frame (and once more on hand-lost, to zero it out) with the
   *  current position-based scroll intent and the seconds elapsed since the last frame. */
  onScrollIntent?: (intent: ScrollIntent, dtSeconds: number) => void;
  /** Fired every tracked frame with the mapped screen point — drives hover state. */
  onFrame?: (point: { x: number; y: number }) => void;
}

interface UseHandTrackingResult {
  status: HandTrackingStatus;
  error: string | null;
}

// Exponential smoothing factor for palm-center positions — higher tracks
// faster but jitters more, lower feels laggy.
const CURSOR_SMOOTHING = 0.42;

// Minimum time between fist-triggered clicks. Fist detection can flicker
// open/closed for a frame or two on noisy tracking, which without this
// would fire several clicks from what's meant to be one.
const CLICK_COOLDOWN_MS = 350;

export function useHandTracking({
  enabled,
  videoRef,
  cursorRef,
  onFistClick,
  onScrollIntent,
  onFrame,
}: UseHandTrackingOptions): UseHandTrackingResult {
  const [status, setStatus] = useState<HandTrackingStatus>("idle");
  const [error, setError] = useState<string | null>(null);
  const statusRef = useRef<HandTrackingStatus>("idle");
  const onFistClickRef = useRef(onFistClick);
  const onScrollIntentRef = useRef(onScrollIntent);
  const onFrameRef = useRef(onFrame);
  onFistClickRef.current = onFistClick;
  onScrollIntentRef.current = onScrollIntent;
  onFrameRef.current = onFrame;

  const setStatusIfChanged = (next: HandTrackingStatus) => {
    if (statusRef.current === next) return;
    statusRef.current = next;
    setStatus(next);
  };

  useEffect(() => {
    if (!enabled) {
      setStatusIfChanged("idle");
      setError(null);
      return;
    }
    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setStatusIfChanged("error");
      setError("This browser doesn't support camera access.");
      return;
    }

    let cancelled = false;
    let stream: MediaStream | null = null;
    let landmarker: HandLandmarker | null = null;
    let rafId = 0;
    let attachedVideo: HTMLVideoElement | null = null;

    // Two independent smoothing states — one per role, not per physical
    // hand — since which detected hand holds which role is recomputed
    // fresh every frame from current hand position (see assignHandRoles).
    const pointerSmoothed = { x: 0.5, y: 0.5, initialized: false };
    const scrollSmoothed = { y: 0.5, initialized: false };
    let wasFist = false;
    let lastFrameTime: number | null = null;
    let lastClickAt = 0;

    const detectLoop = () => {
      const video = videoRef.current;
      if (!video || !landmarker || cancelled) return;

      if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
        const now = performance.now();
        const dtSeconds = lastFrameTime === null ? 0 : (now - lastFrameTime) / 1000;
        lastFrameTime = now;

        const result = landmarker.detectForVideo(video, now);
        const hands = result.landmarks;

        if (hands.length > 0) {
          setStatusIfChanged("tracking");

          const palmCenters = hands.map(getPalmCenter);
          const roles = assignHandRoles(palmCenters.map((p) => p.x));
          const pointerIndex = roles.indexOf("pointer");
          const scrollIndex = roles.indexOf("scroll");

          if (pointerIndex !== -1) {
            // Remapped from a smaller central region of the frame to the
            // full 0..1 range *before* smoothing, so the smoothing operates
            // on the same amplified scale the cursor actually moves at.
            const palm = normalizeToActiveRegion(palmCenters[pointerIndex], POINTER_ACTIVE_REGION);
            pointerSmoothed.x = pointerSmoothed.initialized
              ? lerp(pointerSmoothed.x, palm.x, CURSOR_SMOOTHING)
              : palm.x;
            pointerSmoothed.y = pointerSmoothed.initialized
              ? lerp(pointerSmoothed.y, palm.y, CURSOR_SMOOTHING)
              : palm.y;
            pointerSmoothed.initialized = true;

            const screenPoint = mapToScreen(
              { x: pointerSmoothed.x, y: pointerSmoothed.y },
              { width: window.innerWidth, height: window.innerHeight }
            );
            const cursorEl = cursorRef.current;
            if (cursorEl) {
              cursorEl.style.opacity = "1";
              cursorEl.style.transform = `translate(${screenPoint.x}px, ${screenPoint.y}px)`;
            }

            onFrameRef.current?.(screenPoint);

            const fist = isFistClosed(hands[pointerIndex]);
            cursorEl?.classList.toggle("hand-cursor--fist", fist);
            if (fist && !wasFist && now - lastClickAt > CLICK_COOLDOWN_MS) {
              lastClickAt = now;
              onFistClickRef.current?.(screenPoint);
            }
            wasFist = fist;
          }

          if (scrollIndex !== -1) {
            const palm = palmCenters[scrollIndex];
            scrollSmoothed.y = scrollSmoothed.initialized
              ? lerp(scrollSmoothed.y, palm.y, CURSOR_SMOOTHING)
              : palm.y;
            scrollSmoothed.initialized = true;
            onScrollIntentRef.current?.(getScrollIntent(scrollSmoothed.y), dtSeconds);
          } else {
            scrollSmoothed.initialized = false;
            onScrollIntentRef.current?.({ zone: null, intensity: 0 }, 0);
          }
        } else {
          setStatusIfChanged("hand-lost");
          wasFist = false;
          pointerSmoothed.initialized = false;
          scrollSmoothed.initialized = false;
          lastFrameTime = null;
          onScrollIntentRef.current?.({ zone: null, intensity: 0 }, 0);
          clearHoverHighlight();
          const cursorEl = cursorRef.current;
          if (cursorEl) {
            cursorEl.style.opacity = "0";
            cursorEl.classList.remove("hand-cursor--fist");
          }
        }
      }

      rafId = requestAnimationFrame(detectLoop);
    };

    const start = async () => {
      setStatusIfChanged("requesting-permission");
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "user", width: 640, height: 480 },
          audio: false,
        });
        if (cancelled) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }

        const video = videoRef.current;
        if (video) {
          attachedVideo = video;
          video.srcObject = stream;
          await video.play();
        }

        setStatusIfChanged("loading-model");
        landmarker = await loadHandLandmarker();
        if (cancelled) return;

        setStatusIfChanged("tracking");
        rafId = requestAnimationFrame(detectLoop);
      } catch (err: unknown) {
        if (cancelled) return;
        setStatusIfChanged("error");
        setError(
          err instanceof DOMException && err.name === "NotAllowedError"
            ? "Camera access was denied."
            : "Couldn't start camera mode."
        );
      }
    };

    start();

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      stream?.getTracks().forEach((track) => track.stop());
      if (attachedVideo) attachedVideo.srcObject = null;
      clearHoverHighlight();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);

  return { status, error };
}
