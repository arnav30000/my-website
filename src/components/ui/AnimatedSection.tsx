"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedSectionProps {
  id: string;
  children: React.ReactNode;
  className?: string;
  /** Optional eyebrow + title header rendered with a reveal. */
  eyebrow?: string;
  title?: React.ReactNode;
  subtitle?: string;
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

export const revealItem = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

/**
 * Scroll-triggered section wrapper. Children using `revealItem` as their
 * variants will stagger in. Honours reduced-motion via Framer's defaults.
 */
export function AnimatedSection({
  id,
  children,
  className,
  eyebrow,
  title,
  subtitle,
}: AnimatedSectionProps) {
  return (
    <motion.section
      id={id}
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-12% 0px -12% 0px" }}
      className={cn("relative mx-auto w-full max-w-6xl px-5 py-24 sm:px-8 sm:py-28", className)}
    >
      {(eyebrow || title) && (
        <header className="relative mb-12 max-w-3xl">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 -inset-y-8 -z-10 sm:-inset-x-6 bg-void/55 [mask-image:radial-gradient(ellipse_100%_100%_at_0%_50%,black_40%,transparent_85%)]"
          />
          {eyebrow && (
            <motion.p
              variants={revealItem}
              className="mono mb-3 text-xs uppercase tracking-[0.3em] text-neon-cyan"
            >
              {eyebrow}
            </motion.p>
          )}
          {title && (
            <motion.h2
              variants={revealItem}
              className="text-scrim text-3xl font-bold leading-tight sm:text-5xl"
            >
              {title}
            </motion.h2>
          )}
          {subtitle && (
            <motion.p
              variants={revealItem}
              className="text-scrim mt-4 max-w-2xl text-base text-muted sm:text-lg"
            >
              {subtitle}
            </motion.p>
          )}
        </header>
      )}
      {children}
    </motion.section>
  );
}
