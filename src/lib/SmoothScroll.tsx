"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { usePrefersReducedMotion } from "./hooks";
import { ensureGsapRegistered, gsap, ScrollTrigger } from "./gsap";

/**
 * Lenis smooth scroll, bridged into GSAP's ticker + ScrollTrigger so pinned/
 * scrubbed timelines stay in sync with the smoothed scroll position. Disabled
 * entirely when the user prefers reduced motion so native scrolling — and
 * static section states — take over for accessibility.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    ensureGsapRegistered();

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    window.__lenisActive = true;

    lenis.on("scroll", ScrollTrigger.update);
    const tickerFn = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);
    window.__lenis = lenis;

    // Bridge for anchor navigation from nav / palette / terminal.
    const scrollToId = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      const el = document.getElementById(id);
      if (el) lenis.scrollTo(el, { offset: -80 });
    };
    window.addEventListener("app:scroll-to", scrollToId as EventListener);

    return () => {
      gsap.ticker.remove(tickerFn);
      window.removeEventListener("app:scroll-to", scrollToId as EventListener);
      window.__lenisActive = false;
      window.__lenis = undefined;
      lenis.destroy();
    };
  }, [reduced]);

  return <>{children}</>;
}

/** Navigate to a section from anywhere — works with or without Lenis. */
export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (typeof window !== "undefined" && window.__lenisActive) {
    window.dispatchEvent(new CustomEvent("app:scroll-to", { detail: id }));
  } else {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  // Update the hash without jumping, for shareable deep links.
  history.replaceState(null, "", `#${id}`);
}

/**
 * Nudges the scroll position by a raw pixel delta with no animation of its
 * own — meant to be called many times a second with small deltas (e.g. once
 * per tracked hand frame in Camera Mode) so the caller's own per-frame
 * cadence *is* the smoothing. A negative delta scrolls up, positive scrolls
 * down. Goes through Lenis when active so it stays in sync with everything
 * else Lenis owns, falling back to native scrolling otherwise.
 */
export function scrollByPixels(deltaPixels: number) {
  const lenis = window.__lenis;
  if (window.__lenisActive && lenis) {
    lenis.scrollTo(lenis.animatedScroll + deltaPixels, { immediate: true });
  } else {
    window.scrollBy({ top: deltaPixels });
  }
}
