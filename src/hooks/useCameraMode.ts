"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { useIsMobile, usePrefersReducedMotion } from "@/lib/hooks";
import { scrollByPixels } from "@/lib/SmoothScroll";
import { dispatchClickAt, dispatchPointerMove } from "@/lib/syntheticPointer";
import { useHandTracking, type HandTrackingStatus } from "./useHandTracking";
import type { ScrollIntent } from "@/lib/gestureDetection";

export interface CameraModeState {
  /** False on mobile / reduced-motion — the feature shouldn't be offered at all. */
  supported: boolean;
  enabled: boolean;
  toggle: () => void;
  status: HandTrackingStatus;
  error: string | null;
  loading: boolean;
  videoRef: RefObject<HTMLVideoElement>;
  cursorRef: RefObject<HTMLDivElement>;
}

const ERROR_AUTO_DISABLE_MS = 3200;
// Pixels/second scrolled at full intensity (hand at the edge of frame). Continuous
// and proportional, not a fixed jump — small hand offsets already produce a
// clearly perceptible speed thanks to getScrollIntent's easing.
const MAX_SCROLL_SPEED_PX_PER_SEC = 2600;

/**
 * Single source of truth for Camera Mode — one webcam stream, one tracking
 * loop, shared by the navbar control panel and the on-page cursor/preview
 * overlay. Everything that reads or drives Camera Mode goes through this
 * hook so we never accidentally spin up two camera streams.
 *
 * Gesture-to-scroll uses the "natural scroll" convention (same as a
 * trackpad): holding your hand up drags the page content up with it, which
 * scrolls the page *down*; holding it down scrolls back *up*. Scrolling is
 * driven by the hand's current position relative to a neutral center band
 * (see getScrollIntent), not by swipe motion — so returning your hand to a
 * resting height just stops the scroll instead of reversing it.
 */
export function useCameraMode(): CameraModeState {
  const isMobile = useIsMobile();
  const reducedMotion = usePrefersReducedMotion();
  const supported = !isMobile && !reducedMotion;

  const [enabled, setEnabled] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  const handleFistClick = useCallback((point: { x: number; y: number }) => {
    dispatchClickAt(point.x, point.y);
  }, []);

  const handleScrollIntent = useCallback((intent: ScrollIntent, dtSeconds: number) => {
    if (!intent.zone || dtSeconds <= 0) return;
    const pixels = intent.intensity * MAX_SCROLL_SPEED_PX_PER_SEC * dtSeconds;
    scrollByPixels(intent.zone === "up" ? pixels : -pixels);
  }, []);

  const handleFrame = useCallback((point: { x: number; y: number }) => {
    dispatchPointerMove(point.x, point.y);
  }, []);

  const { status, error } = useHandTracking({
    enabled: enabled && supported,
    videoRef,
    cursorRef,
    onFistClick: handleFistClick,
    onScrollIntent: handleScrollIntent,
    onFrame: handleFrame,
  });

  useEffect(() => {
    window.dispatchEvent(new CustomEvent<boolean>("app:camera-mode", { detail: enabled }));
  }, [enabled]);

  // Give up automatically after a permission/hardware error instead of
  // leaving a dead toggle on — the panel already explains why.
  useEffect(() => {
    if (!enabled || status !== "error") return;
    const timeout = window.setTimeout(() => setEnabled(false), ERROR_AUTO_DISABLE_MS);
    return () => window.clearTimeout(timeout);
  }, [enabled, status]);

  useEffect(() => {
    if (!supported) setEnabled(false);
  }, [supported]);

  const toggle = useCallback(() => setEnabled((v) => !v), []);
  const loading = enabled && (status === "requesting-permission" || status === "loading-model");

  return { supported, enabled, toggle, status, error, loading, videoRef, cursorRef };
}
