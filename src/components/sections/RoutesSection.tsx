"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { AnimatedSection, revealItem } from "@/components/ui/AnimatedSection";
import { SECTIONS } from "@/lib/sections";
import { scrollToSection } from "@/lib/SmoothScroll";
import { cn } from "@/lib/utils";

const PATHS = {
  professional: {
    label: "Professional Path",
    blurb: "Resume → Skills → Projects → Experience → Contact",
    ids: ["intelligence", "skills", "projects", "experience", "contact"],
    accent: "#4C7DFF",
  },
  creative: {
    label: "Creative Path",
    blurb: "Beyond Code → Photography → Drone Footage → Contact",
    ids: ["beyond", "beyond-photography", "beyond-drone", "contact"],
    accent: "#8B6BFF",
  },
} as const;

const EXTRA_LABELS: Record<string, string> = {
  "beyond-photography": "Photography",
  "beyond-drone": "Drone Footage",
};

const labelFor = (id: string) =>
  EXTRA_LABELS[id] ?? SECTIONS.find((s) => s.id === id)?.label ?? id;

/**
 * Guided Routes — two branches forking from the genome (visualised in the
 * persistent scene as a literal fork). Picking a stop scrolls there; the
 * rest of the site stays fully scrollable regardless of which route is
 * selected — this never gates content behind a choice.
 */
export function RoutesSection() {
  const [path, setPath] = useState<keyof typeof PATHS>("professional");
  const current = PATHS[path];

  return (
    <AnimatedSection
      id="paths"
      eyebrow="Choose Your Route"
      title={
        <>
          Two ways to <span className="text-gradient">explore</span>
        </>
      }
      subtitle="Hiring? Take the professional route. Curious about the rest of me? Take the creative one."
      className="py-20"
    >
      <motion.div variants={revealItem} className="scrim-plate mb-8 flex flex-wrap gap-3">
        {(Object.keys(PATHS) as Array<keyof typeof PATHS>).map((key) => (
          <button
            key={key}
            onClick={() => setPath(key)}
            className={cn(
              "focus-ring rounded-xl border px-5 py-3 text-left transition-colors",
              path === key ? "border-line bg-white/[0.06]" : "border-transparent hover:bg-white/[0.03]"
            )}
          >
            <span
              className="mb-1 block h-1 w-10 rounded-full"
              style={{ background: PATHS[key].accent }}
            />
            <span className="text-sm font-semibold text-ink">{PATHS[key].label}</span>
          </button>
        ))}
      </motion.div>

      <motion.div
        key={path}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-2xl p-6"
      >
        <p className="mono mb-5 text-xs text-muted">{current.blurb}</p>
        <ol className="flex flex-wrap items-center gap-2">
          {current.ids.map((id, i) => (
            <li key={id} className="flex items-center gap-2">
              <button
                onClick={() => scrollToSection(id)}
                className="focus-ring rounded-lg border border-line bg-white/[0.03] px-3 py-2 text-sm text-ink hover:border-neon-cyan/60"
              >
                <span className="mono mr-2 text-[11px] text-neon-cyan">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {labelFor(id)}
              </button>
              {i < current.ids.length - 1 && <span className="text-muted">→</span>}
            </li>
          ))}
        </ol>
      </motion.div>
    </AnimatedSection>
  );
}
