"use client";

import { motion } from "framer-motion";
import { AnimatedSection, revealItem } from "@/components/ui/AnimatedSection";
import { experience } from "@/data/resume";

/**
 * Vertical timeline rendered as a glowing data stream. Each node reveals on
 * scroll. Content comes entirely from resume.ts (no invented impact).
 */
export function ExperienceSection() {
  return (
    <AnimatedSection
      id="experience"
      eyebrow="Evolution Timeline"
      title={
        <>
          A short, <span className="text-gradient">honest</span> data stream
        </>
      }
      subtitle="Two software engineering internships: edtech/embedded ML and production frontend."
    >
      <div className="relative ml-2 sm:ml-4">
        {/* the stream line */}
        <div className="absolute left-0 top-2 h-full w-px bg-gradient-to-b from-neon-cyan via-neon-violet to-transparent" />

        <div className="space-y-10">
          {experience.map((item) => (
            <motion.div key={`${item.company}-${item.start}`} variants={revealItem} className="relative pl-8 sm:pl-10">
              {/* node */}
              <span className="absolute -left-[7px] top-1.5 flex h-3.5 w-3.5 items-center justify-center">
                <span className="absolute h-full w-full animate-ping rounded-full bg-neon-cyan/40" />
                <span className="relative h-3 w-3 rounded-full bg-neon-cyan shadow-glow" />
              </span>

              <div className="glass rounded-2xl p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold">{item.role}</h3>
                  <span className="mono text-xs text-neon-cyan">
                    {item.start} – {item.end}
                  </span>
                </div>
                <p className="mt-0.5 text-sm text-neon-blue">
                  {item.company} · {item.location}
                  {item.link && (
                    <>
                      {" · "}
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="focus-ring underline decoration-neon-cyan/40 underline-offset-2 hover:text-neon-cyan"
                      >
                        Live site ↗
                      </a>
                    </>
                  )}
                </p>

                <ul className="mt-4 space-y-2">
                  {item.bullets.map((b) => (
                    <li key={b} className="flex gap-2 text-sm text-muted">
                      <span className="mt-1 text-neon-violet">▹</span>
                      {b}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {item.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-line bg-white/[0.03] px-2 py-0.5 text-[11px] text-muted"
                    >
                      {t}
                    </span>
                  ))}
                  {item.impact && (
                    <span className="pill ml-auto text-neon-lime">
                      <span className="h-1.5 w-1.5 rounded-full bg-neon-lime" />
                      {item.impact}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
