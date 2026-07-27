"use client";

import { useEffect, useState } from "react";
import { SECTIONS, type SceneState } from "@/lib/sections";
import { ensureGsapRegistered, ScrollTrigger } from "@/lib/gsap";

export interface ScrollSceneState {
  /** The shape the central particle field should be morphing toward. */
  sceneState: SceneState;
}

/**
 * Drives the persistent 3D scene's target state from real scroll position via
 * GSAP ScrollTrigger (one lightweight, non-pinned trigger per section). Each
 * trigger just reports "this section is active" in both scroll directions —
 * the actual visual morph/interpolation happens continuously in the scene's
 * render loop, so it stays smooth and reverses naturally.
 */
export function useScrollScene(ready: boolean): ScrollSceneState {
  const [sceneState, setSceneState] = useState<SceneState>("cloud");

  // On-load reveal: once the loading screen clears, let the opening cloud of
  // particles organise into the DNA helix — the cinematic entrance — even
  // before the user scrolls. Skipped if the page already loaded scrolled
  // down (e.g. a shared deep link); the correction pass below handles that.
  useEffect(() => {
    if (!ready || window.scrollY > 40) return;
    const t = setTimeout(() => setSceneState("hero"), 500);
    return () => clearTimeout(t);
  }, [ready]);

  useEffect(() => {
    if (!ready) return;
    ensureGsapRegistered();
    const triggers: ScrollTrigger[] = [];

    SECTIONS.forEach((section) => {
      const el = document.getElementById(section.id);
      if (!el) return;
      triggers.push(
        ScrollTrigger.create({
          trigger: el,
          start: "top center",
          end: "bottom center",
          onEnter: () => setSceneState(section.scene),
          onEnterBack: () => setSceneState(section.scene),
        })
      );
    });

    const raf = requestAnimationFrame(() => {
      ScrollTrigger.refresh();

      // Correction pass: a page that loads already scrolled (a shared
      // #hash link, or a browser scroll-position restore) jumps there via
      // the native anchor scroll, which happens before Lenis/ScrollTrigger
      // exist to fire onEnter — so figure out which section is actually
      // under the viewport centre right now and sync directly to it.
      const viewportCenter = window.innerHeight / 2;
      const active = SECTIONS.find((section) => {
        const el = document.getElementById(section.id);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= viewportCenter && rect.bottom >= viewportCenter;
      });
      if (active) setSceneState(active.scene);
    });

    return () => {
      cancelAnimationFrame(raf);
      triggers.forEach((t) => t.kill());
    };
  }, [ready]);

  return { sceneState };
}
