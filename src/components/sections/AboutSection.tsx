"use client";

import { motion } from "framer-motion";
import { AnimatedSection, revealItem } from "@/components/ui/AnimatedSection";
import { GlowCard } from "@/components/ui/GlowCard";
import { education, profile, resumeIntelligence } from "@/data/resume";

const CARDS = [
  {
    key: "education",
    title: "Current Education",
    body: education.degree,
    sub: `${education.institution} · ${education.start}–${education.end}`,
  },
  {
    key: "direction",
    title: "Technical Direction",
    body: "Backend & distributed systems",
    sub: "Full-stack and API integration foundation",
  },
  {
    key: "focus",
    title: "Internship Focus",
    body: "Open to SWE internships",
    sub: resumeIntelligence.bestFitRoles.slice(0, 2).join(" · "),
  },
  {
    key: "strengths",
    title: "Core Strengths",
    body: "Build, integrate, ship",
    sub: resumeIntelligence.mainStrengths[0],
  },
];

/**
 * About — "The Source Code". The helix (behind, in the persistent scene)
 * eases apart as this section becomes active; the content layer stays a
 * plain, readable editorial block plus compact metadata.
 */
export function AboutSection() {
  return (
    <AnimatedSection
      id="about"
      eyebrow="The Source Code"
      title={
        <>
          The education, interests and <span className="text-gradient">engineering mindset</span>{" "}
          behind the work
        </>
      }
      subtitle={profile.summary}
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {CARDS.map((card) => (
          <motion.div key={card.key} variants={revealItem}>
            <GlowCard className="group h-full p-5">
              <div className="mono mb-3 text-[11px] uppercase tracking-[0.2em] text-neon-cyan">
                {card.title}
              </div>
              <p className="text-lg font-semibold leading-snug text-ink">{card.body}</p>
              <p className="mt-2 text-sm text-muted">{card.sub}</p>
            </GlowCard>
          </motion.div>
        ))}
      </div>

      {/* Relevant modules ribbon */}
      <motion.div variants={revealItem} className="scrim-plate mt-6 flex flex-wrap gap-2">
        {education.modules.map((m) => (
          <span key={m} className="pill text-muted">
            {m}
          </span>
        ))}
      </motion.div>
    </AnimatedSection>
  );
}
