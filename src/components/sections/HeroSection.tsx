"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { profile, resumeIntelligence, social } from "@/data/resume";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { scrollToSection } from "@/lib/SmoothScroll";

const [FIRST_NAME, ...REST_NAME] = profile.name.split(" ");
const LAST_NAME = REST_NAME.join(" ");

/** Small floating technical readouts scattered around the DNA — replaces the
 * old single dashboard-style identity panel. Position is expressed as a
 * percentage of the hero so it holds up across viewport sizes. */
const ANNOTATIONS = [
  { label: "Status", value: "CS Student", style: { top: "10%", right: "6%" } },
  { label: "Focus", value: "SWE Internships", style: { top: "27%", right: "1%" } },
  { label: "Stack", value: resumeIntelligence.technicalStack[0], style: { top: "48%", right: "8%" } },
  { label: "Stack", value: resumeIntelligence.technicalStack[2], style: { top: "66%", right: "2%" } },
  { label: "Stack", value: resumeIntelligence.technicalStack[4], style: { top: "83%", right: "10%" } },
] as const;

const fade = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 + i * 0.08, duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

/**
 * Hero — the opening read of the digital genome. The DNA (rendered by the
 * persistent 3D canvas) dominates the frame behind and around this content;
 * this component only owns the copy, CTAs and a handful of small floating
 * technical annotations connected to it — no large dashboard panel.
 */
export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const scrollCueOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16"
    >
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-void to-transparent" />
      {/* Scrim so the DNA can cross behind the copy without hurting legibility. */}
      <div className="absolute inset-y-0 left-0 -z-10 w-[62%] bg-gradient-to-r from-void via-void/85 to-transparent sm:w-[58%]" />

      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <motion.div custom={0} variants={fade} initial="hidden" animate="show">
          <span className="pill">
            <span className="h-1.5 w-1.5 rounded-full bg-neon-lime" />
            <span className="mono">COMPUTER SCIENCE · UCC · SOFTWARE ENGINEERING</span>
          </span>
        </motion.div>

        <motion.h1
          custom={1}
          variants={fade}
          initial="hidden"
          animate="show"
          className="mt-6 text-6xl font-bold leading-[0.95] tracking-tight sm:text-8xl lg:text-9xl"
        >
          <span className="block">{FIRST_NAME}</span>
          <span className="text-gradient block">{LAST_NAME}</span>
        </motion.h1>

        <motion.p
          custom={2}
          variants={fade}
          initial="hidden"
          animate="show"
          className="text-scrim mt-6 max-w-lg text-base text-muted sm:text-lg"
        >
          {profile.tagline}
        </motion.p>

        <motion.p
          custom={3}
          variants={fade}
          initial="hidden"
          animate="show"
          className="text-scrim mono mt-3 max-w-lg text-sm text-ink/80"
        >
          {profile.pitch}
        </motion.p>

        <motion.div
          custom={4}
          variants={fade}
          initial="hidden"
          animate="show"
          className="mt-8 flex flex-wrap gap-3"
        >
          <MagneticButton variant="primary" onClick={() => scrollToSection("projects")}>
            View Projects
          </MagneticButton>
          <MagneticButton
            variant="outline"
            href={social.resumePdf}
            download
            ariaLabel="Download resume PDF"
          >
            Download Résumé
          </MagneticButton>
          <MagneticButton variant="ghost" onClick={() => scrollToSection("contact")}>
            Contact Me
          </MagneticButton>
        </motion.div>

        {/* Mobile/tablet: a simple inline readout instead of floating labels. */}
        <motion.div
          custom={5}
          variants={fade}
          initial="hidden"
          animate="show"
          className="mono mt-8 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted lg:hidden"
        >
          <span>
            <span className="text-neon-cyan">Status</span> · CS Student
          </span>
          <span>
            <span className="text-neon-cyan">Focus</span> · SWE Internships
          </span>
        </motion.div>
      </div>

      {/* Desktop: small floating technical annotations connected to the DNA. */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden>
        {ANNOTATIONS.map((a, i) => (
          <motion.div
            key={`${a.label}-${a.value}`}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9 + i * 0.12, duration: 0.6 }}
            className="mono absolute w-40 border-l border-neon-cyan/40 pl-3 text-xs"
            style={a.style}
          >
            <div className="uppercase tracking-[0.2em] text-neon-cyan/80">{a.label}</div>
            <div className="mt-0.5 text-ink/90">{a.value}</div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="absolute inset-x-0 bottom-8 mx-auto flex w-fit"
      >
        <motion.button
          onClick={() => scrollToSection("about")}
          style={{ opacity: scrollCueOpacity }}
          className="focus-ring flex flex-col items-center gap-2 text-muted hover:text-ink"
          aria-label="Scroll to decode the next section"
        >
          <span className="mono text-[11px] uppercase tracking-[0.3em]">Scroll to decode</span>
          <span className="h-8 w-px bg-gradient-to-b from-neon-cyan to-transparent" />
        </motion.button>
      </motion.div>
    </section>
  );
}
