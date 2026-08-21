"use client";

import { useEffect, useRef } from "react";
import { ensureGsapRegistered, ScrollTrigger } from "@/lib/gsap";

/**
 * A single scrubbed progress value (0..1) spanning from the top of the Hero
 * section to the point where the existing Skills section's own discrete
 * trigger takes over ("top center" — the same condition useScrollScene
 * already uses to flip sceneState to "skills"). Written into a ref rather
 * than React state so scrolling never triggers a re-render; the WebGL scene
 * reads `.current` directly inside its own render loop.
 *
 * This is intentionally a second, independent ScrollTrigger alongside the
 * ones useScrollScene already owns — it only overrides the *pre-Skills*
 * visual, and defers back to the untouched discrete-state system the moment
 * progress reaches 1, right as Skills' own trigger fires.
 */
export function usePreSkillsScrub(ready: boolean) {
  const progressRef = useRef(0);

  useEffect(() => {
    if (!ready) return;
    ensureGsapRegistered();

    const heroEl = document.getElementById("hero");
    const skillsEl = document.getElementById("skills");
    if (!heroEl || !skillsEl) return;

    const trigger = ScrollTrigger.create({
      trigger: heroEl,
      start: "top top",
      endTrigger: skillsEl,
      end: "top center",
      scrub: 0.35,
      onUpdate: (self) => {
        progressRef.current = self.progress;
      },
    });

    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(raf);
      trigger.kill();
    };
  }, [ready]);

  return progressRef;
}
