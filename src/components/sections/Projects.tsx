"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { revealItem } from "@/components/ui/AnimatedSection";
import { ProjectFeature } from "./ProjectFeature";
import { ProjectArchitectureModal } from "./ProjectArchitectureModal";
import { ProjectScreenshotsModal } from "./ProjectScreenshotsModal";
import { projects, type ProjectItem } from "@/data/resume";

/** Each project owns a scene anchor (see lib/sections.ts) so the central
 * particle field morphs into a shape representing that specific system. */
const PROJECT_ANCHORS: Record<string, string> = {
  eldtcertify: "project-eldtcertify",
  "species-identifier": "project-species",
  lastingwords: "project-lastingwords",
  "topdown-shooter": "project-game",
};

export function ProjectsSection() {
  const [active, setActive] = useState<ProjectItem | null>(null);
  const [activeGallery, setActiveGallery] = useState<ProjectItem | null>(null);

  return (
    <>
      <section id="projects" className="relative mx-auto w-full max-w-6xl px-5 pt-24 sm:px-8">
        <motion.header
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-12% 0px -12% 0px" }}
          className="max-w-3xl"
        >
          <motion.p variants={revealItem} className="mono mb-3 text-xs uppercase tracking-[0.3em] text-neon-cyan">
            Systems Built
          </motion.p>
          <h2 className="text-3xl font-bold leading-tight sm:text-5xl">
            Four systems, <span className="text-gradient">built end to end</span>
          </h2>
          <p className="mt-4 text-base text-muted sm:text-lg">
            Each one takes over the scene as it scrolls into view. Open Architecture View for the data flow.
          </p>
        </motion.header>
      </section>

      {projects.map((p, i) => (
        <ProjectFeature
          key={p.id}
          project={p}
          index={i}
          anchorId={PROJECT_ANCHORS[p.id] ?? "projects"}
          onOpenArchitecture={setActive}
          onOpenScreenshots={setActiveGallery}
        />
      ))}

      <ProjectArchitectureModal project={active} onClose={() => setActive(null)} />
      <ProjectScreenshotsModal project={activeGallery} onClose={() => setActiveGallery(null)} />
    </>
  );
}
