"use client";

import { motion } from "framer-motion";
import { AnimatedSection, revealItem } from "@/components/ui/AnimatedSection";
import { GlowCard } from "@/components/ui/GlowCard";
import { resumeIntelligence, social } from "@/data/resume";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { usePrefersReducedMotion } from "@/lib/hooks";

const stackAndTools = Array.from(
  new Set([...resumeIntelligence.technicalStack, ...resumeIntelligence.toolsUsed])
);
const fit = [...resumeIntelligence.bestFitRoles, ...resumeIntelligence.projectDomains];

/**
 * Resume — "The resume, parsed". A visual recruiter summary, not a
 * dashboard: three larger asymmetric groups instead of six uniform cards,
 * with a scan-line motif standing in for "a recruiter scanning the profile"
 * rather than any claim of AI analysis.
 */
export function ResumeSection() {
  const reduced = usePrefersReducedMotion();

  return (
    <AnimatedSection
      id="intelligence"
      eyebrow="Recruiter Snapshot"
      title={
        <>
          The resume, <span className="text-gradient">parsed</span>
        </>
      }
      subtitle="The stack, fit, and strengths you'd pull from my resume in thirty seconds."
    >
      <div className="relative">
        {!reduced && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-full overflow-hidden opacity-70"
          >
            <div className="h-24 w-full bg-gradient-to-b from-neon-cyan/15 via-neon-cyan/0 to-transparent [animation:scan-sweep_5s_ease-in-out_infinite]" />
          </div>
        )}

        <div className="grid gap-4 lg:grid-cols-5">
          <motion.div variants={revealItem} className="lg:col-span-3">
            <GlowCard className="h-full p-6">
              <div className="mb-4 flex items-center justify-between">
                <span className="mono text-[11px] uppercase tracking-[0.18em] text-neon-cyan">
                  Stack &amp; Tools
                </span>
                <span className="mono text-[11px] text-muted">{stackAndTools.length}</span>
              </div>
              <ul className="flex flex-wrap gap-1.5">
                {stackAndTools.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-line bg-white/[0.03] px-2.5 py-1 text-xs text-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </GlowCard>
          </motion.div>

          <motion.div variants={revealItem} className="lg:col-span-2">
            <GlowCard className="h-full p-6">
              <div className="mb-4 flex items-center justify-between">
                <span className="mono text-[11px] uppercase tracking-[0.18em] text-neon-cyan">
                  Fit
                </span>
                <span className="mono text-[11px] text-muted">{fit.length}</span>
              </div>
              <ul className="flex flex-wrap gap-1.5">
                {fit.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-line bg-white/[0.03] px-2.5 py-1 text-xs text-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </GlowCard>
          </motion.div>

          <motion.div variants={revealItem} className="lg:col-span-5">
            <GlowCard className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex-1">
                <span className="mono text-[11px] uppercase tracking-[0.18em] text-neon-cyan">
                  Strengths &amp; Education
                </span>
                <p className="mt-3 max-w-2xl text-sm text-ink">
                  {resumeIntelligence.mainStrengths.join(" · ")}
                </p>
                <p className="mt-2 text-sm text-muted">{resumeIntelligence.educationSnapshot}</p>
              </div>
              <MagneticButton
                variant="outline"
                href={social.resumePdf}
                download
                ariaLabel="Download full resume PDF"
              >
                Resume
              </MagneticButton>
            </GlowCard>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  );
}
