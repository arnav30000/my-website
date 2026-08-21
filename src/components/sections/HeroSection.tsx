"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { profile, social } from "@/data/resume";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { scrollToSection } from "@/lib/SmoothScroll";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { cn } from "@/lib/utils";

const [FIRST_NAME, ...REST_NAME] = profile.name.split(" ");
const LAST_NAME = REST_NAME.join(" ");

/** Wave 1 is identity, visible immediately. Wave 2 is a technology "decode"
 * that reveals a little later and clears before Skills. Kept to three items
 * per wave (no repeated labels) and positioned well clear of the extreme
 * edge, in the centre-right zone the WebGL structure occupies. */
const IDENTITY_ANNOTATIONS = [
  { label: "Identity", value: "CS Student", style: { top: "14%", left: "52%" } },
  { label: "Focus", value: "Software Engineering", style: { top: "34%", left: "60%" } },
  { label: "Stack", value: "Python · Java · TypeScript", style: { top: "56%", left: "51%" } },
] as const;

const DECODE_ANNOTATIONS = [
  { label: "Frontend", value: "Next.js", style: { top: "22%", left: "63%" } },
  { label: "Backend", value: "PHP · MySQL", style: { top: "44%", left: "55%" } },
  { label: "Applied", value: "AI Systems", style: { top: "66%", left: "62%" } },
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
 * persistent 3D canvas) forms in the centre-right of the frame; this
 * component owns the copy, CTAs and a small set of floating technical
 * annotations, all kept inside a strict left content-safe zone so the
 * structure never crosses the name, paragraphs or buttons.
 */
export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const scrollCueOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);
  const identityOpacity = useTransform(scrollYProgress, [0, 0.32, 0.42], [1, 1, 0]);
  const decodeOpacity = useTransform(scrollYProgress, [0.4, 0.5, 0.82, 0.94], [0, 1, 1, 0]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className={cn(
        "relative overflow-hidden pb-16",
        // Extra height gives the pre-Skills scroll choreography room to
        // breathe: the floating annotations below are deliberately spread
        // across this whole span (not just the first viewport) so different
        // ones surface as the user scrolls through it.
        !reducedMotion && "lg:min-h-[170svh]"
      )}
    >
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-void to-transparent" />
      {/* Content-safe scrim — the structure may drift behind this edge but never past it. */}
      <div className="absolute inset-y-0 left-0 -z-10 w-[54%] bg-gradient-to-r from-void via-void/80 to-transparent lg:w-[48%]" />

      {/* Anchored to the top viewport-height slice of the section (not the
          full tall box above), so the name and copy always land in the
          first fold instead of centering somewhere deep in the scroll
          choreography height. */}
      <div className="relative flex min-h-[100svh] items-center px-5 pt-28 sm:px-8 lg:px-16">
        <div className="lg:max-w-[44%]">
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
            className="mt-6 text-6xl font-bold leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl"
          >
            <span className="block">{FIRST_NAME}</span>
            <span className="text-gradient block">{LAST_NAME}</span>
          </motion.h1>

          <motion.p
            custom={2}
            variants={fade}
            initial="hidden"
            animate="show"
            className="text-scrim mt-6 max-w-md text-base text-muted sm:text-lg"
          >
            {profile.tagline}
          </motion.p>

          <motion.p
            custom={3}
            variants={fade}
            initial="hidden"
            animate="show"
            className="text-scrim mono mt-3 max-w-md text-sm text-ink/80"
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
              Resume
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
      </div>

      {/* Desktop: floating technical annotations, two waves, fading with scroll.
          Positioned across the full (tall) section height on purpose — see
          the comment above the className. */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden>
        <motion.div style={{ opacity: identityOpacity }}>
          {IDENTITY_ANNOTATIONS.map((a, i) => (
            <motion.div
              key={a.label}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9 + i * 0.12, duration: 0.6 }}
              className="mono absolute w-44 border-l border-neon-cyan/40 pl-3 text-xs"
              style={a.style}
            >
              <div className="text-scrim uppercase tracking-[0.2em] text-neon-cyan/80">{a.label}</div>
              <div className="text-scrim mt-0.5 text-ink/90">{a.value}</div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div style={{ opacity: decodeOpacity }}>
          {DECODE_ANNOTATIONS.map((a) => (
            <div
              key={a.label}
              className="mono absolute w-44 border-l border-neon-cyan/40 pl-3 text-xs"
              style={a.style}
            >
              <div className="text-scrim uppercase tracking-[0.2em] text-neon-cyan/80">{a.label}</div>
              <div className="text-scrim mt-0.5 text-ink/90">{a.value}</div>
            </div>
          ))}
        </motion.div>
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
