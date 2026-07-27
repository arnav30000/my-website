"use client";

import { useMemo } from "react";
import { SECTIONS } from "@/lib/sections";
import { useActiveSection } from "@/lib/hooks";

const SECTION_IDS = SECTIONS.map((s) => s.id);

type Ambient = "grid" | "flow" | "focus" | "stars" | "calm" | "none";

const AMBIENT_BY_SECTION: Record<string, Ambient> = {
  hero: "none",
  about: "none",
  skills: "grid",
  projects: "focus",
  "project-species": "focus",
  "project-lastingwords": "focus",
  "project-game": "focus",
  proof: "focus",
  experience: "flow",
  intelligence: "none",
  paths: "none",
  beyond: "stars",
  identity: "calm",
  contact: "calm",
};

const LAYERS: { key: Ambient; className: string; maxOpacity: number }[] = [
  { key: "grid", className: "bg-grid-faint bg-[size:46px_46px]", maxOpacity: 0.1 },
  {
    key: "flow",
    className:
      "bg-[linear-gradient(180deg,transparent_0%,rgba(76,125,255,0.09)_50%,transparent_100%)] bg-[size:100%_260px]",
    maxOpacity: 1,
  },
  {
    key: "focus",
    className: "bg-[radial-gradient(640px_circle_at_50%_45%,rgba(139,107,255,0.09),transparent_70%)]",
    maxOpacity: 1,
  },
  {
    key: "stars",
    className: "bg-[radial-gradient(1100px_circle_at_50%_20%,rgba(139,107,255,0.12),transparent_65%)]",
    maxOpacity: 1,
  },
  {
    key: "calm",
    className: "bg-[radial-gradient(900px_circle_at_50%_60%,rgba(3,5,10,0.45),transparent_70%)]",
    maxOpacity: 1,
  },
];

/**
 * Cheap, CSS-only ambient tint layered above the WebGL canvas and below page
 * content — cross-fades between a handful of moods as the active section
 * changes, so the backdrop isn't identical flat black everywhere.
 */
export function AmbientBackground() {
  const active = useActiveSection(SECTION_IDS);
  const ambient = useMemo(() => AMBIENT_BY_SECTION[active] ?? "none", [active]);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden>
      {LAYERS.map((layer) => (
        <div
          key={layer.key}
          className={`absolute inset-0 transition-opacity duration-[1200ms] ease-out ${layer.className}`}
          style={{ opacity: ambient === layer.key ? layer.maxOpacity : 0 }}
        />
      ))}
    </div>
  );
}
