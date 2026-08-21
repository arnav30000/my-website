"use client";

import { useEffect, useRef, useState } from "react";
import { useIsMobile, usePrefersReducedMotion } from "@/lib/hooks";
import { cn } from "@/lib/utils";

/**
 * Subtle two-part custom cursor (dot + trailing ring). Desktop only and never
 * when reduced-motion is set. Grows over interactive elements. Also hides
 * itself whenever Camera Mode is driving the page, so its hand cursor is the
 * only pointer on screen.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();
  const reduced = usePrefersReducedMotion();
  const [cameraModeActive, setCameraModeActive] = useState(false);

  useEffect(() => {
    const onCameraMode = (e: Event) => setCameraModeActive((e as CustomEvent<boolean>).detail);
    window.addEventListener("app:camera-mode", onCameraMode);
    return () => window.removeEventListener("app:camera-mode", onCameraMode);
  }, []);

  useEffect(() => {
    if (isMobile || reduced) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate(${mx - 3}px, ${my - 3}px)`;
    };

    const loop = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = `translate(${rx - 17}px, ${ry - 17}px)`;
      raf = requestAnimationFrame(loop);
    };

    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const interactive = t.closest("a,button,[role='button'],input,[data-cursor]");
      ring.classList.toggle("hovering", !!interactive);
    };

    document.body.style.cursor = "none";
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    raf = requestAnimationFrame(loop);

    return () => {
      document.body.style.cursor = "";
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, [isMobile, reduced]);

  if (isMobile || reduced) return null;

  return (
    <>
      <div
        ref={ringRef}
        className={cn("cursor-ring hidden lg:block", cameraModeActive && "opacity-0")}
        aria-hidden
      />
      <div
        ref={dotRef}
        className={cn("cursor-dot hidden lg:block", cameraModeActive && "opacity-0")}
        aria-hidden
      />
    </>
  );
}
