"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { AnimatedSection, revealItem } from "@/components/ui/AnimatedSection";
import { projects, skillCategories } from "@/data/resume";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { cn } from "@/lib/utils";

/** skill name -> project titles that used it, derived once from project data. */
function useSkillProjectIndex(): Map<string, string[]> {
  return useMemo(() => {
    const index = new Map<string, string[]>();
    projects.forEach((p) => {
      p.tech.forEach((t) => {
        const key = t.toLowerCase();
        const existing = index.get(key) ?? [];
        index.set(key, [...existing, p.title]);
      });
    });
    return index;
  }, []);
}

/**
 * Skills — "Technical Genome". Each category is a branch of the genome; the
 * central scene forms a branching network while this section is active.
 * Skill names float directly over that scene rather than sitting inside a
 * dashboard panel. Tap/click a skill to see which projects put it to use.
 */
export function SkillsSection() {
  const [active, setActive] = useState<string>(skillCategories[0].name);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const reduced = usePrefersReducedMotion();
  const current = skillCategories.find((c) => c.name === active) ?? skillCategories[0];
  const skillProjects = useSkillProjectIndex();
  const matches = selectedSkill ? skillProjects.get(selectedSkill.toLowerCase()) ?? [] : [];

  return (
    <AnimatedSection
      id="skills"
      eyebrow="Technical Genome"
      title={
        <>
          The stack, <span className="text-gradient">decoded by category</span>
        </>
      }
      subtitle="Everything here is from my resume, sorted into groups. Click a skill to see which project used it."
    >
      <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
        {/* category selector — thin accent bars, not boxed buttons */}
        <motion.div variants={revealItem} className="scrim-plate flex flex-col">
          {skillCategories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => {
                setActive(cat.name);
                setSelectedSkill(null);
              }}
              className={cn(
                "focus-ring group flex items-center justify-between border-l-2 py-3 pl-4 text-left transition-colors",
                active === cat.name ? "bg-white/[0.03]" : "border-transparent hover:bg-white/[0.02]"
              )}
              style={{ borderLeftColor: active === cat.name ? cat.accent : "transparent" }}
            >
              <span
                className={cn(
                  "text-scrim text-base font-semibold transition-colors",
                  active === cat.name ? "text-ink" : "text-muted group-hover:text-ink"
                )}
              >
                {cat.name}
              </span>
              <span className="text-scrim mono text-xs text-muted">{cat.skills.length}</span>
            </button>
          ))}
        </motion.div>

        {/* node view — floats directly over the scene, no card chrome */}
        <motion.div variants={revealItem} className="scrim-plate relative min-h-[320px] py-2">
          <div
            className="pointer-events-none absolute inset-0 -z-10 opacity-50"
            style={{
              background: `radial-gradient(480px circle at 30% 40%, ${current.accent}1c, transparent 70%)`,
            }}
          />
          <div className="text-scrim mono mb-6 text-[11px] uppercase tracking-[0.2em] text-muted">
            {current.name} · {current.skills.length} nodes
          </div>
          <motion.div
            key={current.name}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-wrap gap-3"
          >
            {current.skills.map((skill, i) => {
              const isSelected = selectedSkill === skill;
              return (
                <motion.button
                  key={skill}
                  type="button"
                  initial={{ opacity: 0, scale: 0.85, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  whileHover={reduced ? undefined : { y: -4, scale: 1.05 }}
                  onClick={() => setSelectedSkill(isSelected ? null : skill)}
                  aria-pressed={isSelected}
                  className={cn(
                    "focus-ring group relative rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors",
                    isSelected
                      ? "border-neon-cyan/70 bg-white/[0.08] text-ink"
                      : "border-line bg-white/[0.04] text-ink"
                  )}
                  style={
                    reduced
                      ? undefined
                      : { animation: `float ${5 + (i % 4)}s ease-in-out ${i * 0.2}s infinite` }
                  }
                >
                  <span
                    className="absolute -inset-px rounded-xl opacity-0 transition-opacity group-hover:opacity-100"
                    style={{ boxShadow: `0 0 24px -6px ${current.accent}` }}
                  />
                  {skill}
                </motion.button>
              );
            })}
          </motion.div>

          <motion.div
            initial={false}
            animate={{ opacity: selectedSkill ? 1 : 0, height: selectedSkill ? "auto" : 0 }}
            className="mono mt-6 overflow-hidden border-t border-line pt-0 text-xs text-muted"
          >
            <p className="text-scrim pt-4">
              <span className="text-neon-cyan">{selectedSkill}</span>{" "}
              {matches.length > 0
                ? `→ used in ${matches.join(", ")}`
                : "→ core stack, not tied to a single project below"}
            </p>
          </motion.div>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
