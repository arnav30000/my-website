"use client";

import { motion } from "framer-motion";
import { revealItem } from "@/components/ui/AnimatedSection";

/**
 * Final Identity — the particles behind this section (driven by the
 * persistent scene's "identity" state) draw themselves into "AB" before the
 * page settles into Contact. This component only owns the supporting line;
 * the visual payoff lives in the WebGL layer so it never blocks on canvas
 * readiness or WebGL support. The caption sits well clear of the particle
 * formation (which occupies the vertical centre) so neither is fighting
 * the other for legibility.
 */
export function IdentitySection() {
  return (
    <section
      id="identity"
      aria-label="Identity"
      className="relative flex min-h-[90svh] flex-col items-center justify-between px-5 py-20 text-center sm:px-8"
    >
      <span aria-hidden className="mono select-none text-[16vw] font-bold leading-none text-white/[0.025] sm:text-[10vw]">
        AB
      </span>
      <motion.p
        variants={revealItem}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-20% 0px -20% 0px" }}
        className="glass mono max-w-xl rounded-2xl px-6 py-4 text-sm uppercase tracking-[0.25em] text-ink sm:text-base"
      >
        Built from curiosity,
        <br />
        code and continuous iteration.
      </motion.p>
    </section>
  );
}
