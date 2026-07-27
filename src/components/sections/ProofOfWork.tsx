"use client";

import { motion } from "framer-motion";
import { AnimatedSection, revealItem } from "@/components/ui/AnimatedSection";
import { GlowCard } from "@/components/ui/GlowCard";
import { projects, resumeIntelligence } from "@/data/resume";

/**
 * Proof of Work — sharper than a project list. Turns the resume into concrete
 * evidence: what was built, the problem solved, and the tools applied. All
 * content derives from resume.ts.
 */
export function ProofSection() {
  const evidence = projects.map((p) => ({
    title: p.title,
    built: p.features[0],
    solved: p.features[1] ?? p.description,
    tools: p.tech.slice(0, 4),
    domain: p.domain,
  }));

  return (
    <AnimatedSection
      id="proof"
      eyebrow="Proof, Not Just Claims"
      title={
        <>
          Evidence I can <span className="text-gradient">ship software</span>
        </>
      }
      subtitle="Less manifesto, more receipts: what was built, what problem it solved, and the tools used."
    >
      {/* capability strip */}
      <motion.div variants={revealItem} className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { k: "Problem solving", v: "Error-resilient async, retries, graceful degradation" },
          { k: "Product thinking", v: "Pricing tiers, structured outputs, real UX" },
          { k: "Systems", v: "Auth, file pipelines, state machines" },
          { k: "Applied ML", v: "RNN / LSTM / transformer training" },
        ].map((c) => (
          <div key={c.k} className="glass rounded-xl p-4">
            <p className="mono text-[10px] uppercase tracking-[0.18em] text-neon-cyan">{c.k}</p>
            <p className="mt-2 text-sm text-muted">{c.v}</p>
          </div>
        ))}
      </motion.div>

      <div className="grid gap-4 lg:grid-cols-3">
        {evidence.map((e) => (
          <motion.div key={e.title} variants={revealItem} className="h-full">
            <GlowCard className="flex h-full flex-col p-5">
              <span className="mono text-[10px] uppercase tracking-[0.18em] text-neon-violet">
                {e.domain}
              </span>
              <h3 className="mt-2 text-base font-bold leading-snug">{e.title}</h3>
              <dl className="mt-4 space-y-3 text-sm">
                <div>
                  <dt className="mono text-[10px] uppercase tracking-wide text-muted">Built</dt>
                  <dd className="mt-0.5 text-ink">{e.built}</dd>
                </div>
                <div>
                  <dt className="mono text-[10px] uppercase tracking-wide text-muted">Solved</dt>
                  <dd className="mt-0.5 text-muted">{e.solved}</dd>
                </div>
              </dl>
              <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                {e.tools.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-line bg-white/[0.03] px-2 py-0.5 text-[11px] text-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </GlowCard>
          </motion.div>
        ))}
      </div>

      <motion.p variants={revealItem} className="mono mt-6 text-xs text-muted">
        Stack in rotation: {resumeIntelligence.toolsUsed.join(" · ")}
      </motion.p>
    </AnimatedSection>
  );
}
