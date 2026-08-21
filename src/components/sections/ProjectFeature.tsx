"use client";

import { motion } from "framer-motion";
import type { ProjectItem } from "@/data/resume";
import { cn } from "@/lib/utils";

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

interface ProjectFeatureProps {
  project: ProjectItem;
  index: number;
  anchorId: string;
  onOpenArchitecture: (p: ProjectItem) => void;
  onOpenScreenshots: (p: ProjectItem) => void;
}

/**
 * One project taking over the viewport for a full scroll beat — the central
 * scene morphs into a shape representing this specific system while its
 * anchor is active (see lib/sections.ts + shapes/). Content is large,
 * asymmetric and progressively revealed rather than boxed into a card.
 */
export function ProjectFeature({
  project,
  index,
  anchorId,
  onOpenArchitecture,
  onOpenScreenshots,
}: ProjectFeatureProps) {
  const alignEnd = index % 2 === 1;
  const hasScreenshots = (project.screenshots?.length ?? 0) > 0;

  return (
    <section
      id={anchorId}
      className={cn(
        "relative flex min-h-[100svh] items-center px-5 py-24 sm:px-8",
        alignEnd && "justify-end lg:pr-24"
      )}
    >
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-15% 0px -15% 0px" }}
        className={cn("scrim-plate w-full max-w-2xl", alignEnd && "text-right")}
      >
        <motion.div
          custom={0}
          variants={fadeUp}
          className={cn("mono flex items-center gap-3 text-xs text-muted", alignEnd && "justify-end")}
        >
          <span className="text-4xl font-bold text-white/[0.08] sm:text-6xl">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="uppercase tracking-[0.2em] text-neon-cyan">{project.domain}</span>
        </motion.div>

        <motion.h3
          custom={1}
          variants={fadeUp}
          className="text-scrim mt-3 text-3xl font-bold leading-tight sm:text-5xl"
        >
          {project.title}
        </motion.h3>
        <motion.p
          custom={2}
          variants={fadeUp}
          className="text-scrim mt-2 text-base text-neon-blue sm:text-lg"
        >
          {project.tagline}
        </motion.p>
        <motion.p
          custom={3}
          variants={fadeUp}
          className="text-scrim mt-5 max-w-xl text-sm text-muted sm:text-base"
        >
          {project.description}
        </motion.p>

        <motion.ul
          custom={4}
          variants={fadeUp}
          className={cn("mt-6 space-y-2", alignEnd && "flex flex-col items-end")}
        >
          {project.features.slice(0, 4).map((f) => (
            <li key={f} className={cn("text-scrim flex max-w-xl gap-2 text-sm text-ink/90", alignEnd && "flex-row-reverse text-right")}>
              <span className="mt-1 shrink-0 text-neon-cyan">▹</span>
              {f}
            </li>
          ))}
        </motion.ul>

        <motion.div
          custom={5}
          variants={fadeUp}
          className={cn("mt-6 flex flex-wrap gap-1.5", alignEnd && "justify-end")}
        >
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-md border border-line bg-white/[0.03] px-2 py-0.5 text-[11px] text-muted"
            >
              {t}
            </span>
          ))}
        </motion.div>

        <motion.div
          custom={6}
          variants={fadeUp}
          className={cn("mt-7 flex flex-wrap items-center gap-2", alignEnd && "justify-end")}
        >
          <button
            onClick={() => onOpenArchitecture(project)}
            className="focus-ring group relative overflow-hidden rounded-lg border border-neon-blue/40 px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-neon-cyan/70"
          >
            <span
              className="absolute inset-y-0 left-0 w-0 bg-neon-cyan/10 transition-[width] duration-300 group-hover:w-full"
              aria-hidden
            />
            <span className="relative">Architecture View</span>
          </button>
          {hasScreenshots && (
            <button
              onClick={() => onOpenScreenshots(project)}
              className="focus-ring group relative overflow-hidden rounded-lg border border-neon-blue/40 px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-neon-cyan/70"
            >
              <span
                className="absolute inset-y-0 left-0 w-0 bg-neon-cyan/10 transition-[width] duration-300 group-hover:w-full"
                aria-hidden
              />
              <span className="relative">Screenshots</span>
            </button>
          )}
          {project.links.repo && (
            <a
              href={project.links.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring rounded-lg px-3 py-2 text-xs text-muted hover:text-ink"
            >
              Code ↗
            </a>
          )}
          {project.links.demo && (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring rounded-lg px-3 py-2 text-xs text-muted hover:text-ink"
            >
              Demo ↗
            </a>
          )}
        </motion.div>
      </motion.div>
    </section>
  );
}
