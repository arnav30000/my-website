/**
 * Central registry of navigable sections and the scene states they drive.
 * Used by the navbar, command palette, mini terminal, scroll-spy, footer and
 * the central Three.js scene controller so every surface stays in sync from
 * one place.
 */

/** Scene states the persistent 3D genome interpolates between while scrolling. */
export type SceneState =
  | "cloud"
  | "hero"
  | "about"
  | "skills"
  | "project-species"
  | "project-truck"
  | "project-lastingwords"
  | "project-game"
  | "proof"
  | "experience"
  | "resume"
  | "routes"
  | "beyond"
  | "identity"
  | "contact";

export interface SectionDef {
  id: string;
  label: string;
  /** Scene state the central canvas morphs toward while this section is active. */
  scene: SceneState;
  /** Shown in the primary navbar links. */
  inNav: boolean;
  /** Path classification for the Professional / Creative guided routes. */
  path: "professional" | "creative" | "both";
}

export const SECTIONS: SectionDef[] = [
  { id: "hero", label: "Home", scene: "hero", inNav: false, path: "both" },
  { id: "about", label: "About", scene: "about", inNav: true, path: "professional" },
  { id: "skills", label: "Skills", scene: "skills", inNav: true, path: "professional" },
  { id: "projects", label: "Projects", scene: "project-truck", inNav: true, path: "professional" },
  {
    id: "project-eldtcertify",
    label: "ELDTCertify",
    scene: "project-truck",
    inNav: false,
    path: "professional",
  },
  {
    id: "project-species",
    label: "Species Identifier",
    scene: "project-species",
    inNav: false,
    path: "professional",
  },
  {
    id: "project-lastingwords",
    label: "LastingWords",
    scene: "project-lastingwords",
    inNav: false,
    path: "professional",
  },
  {
    id: "project-game",
    label: "Top-Down Shooter",
    scene: "project-game",
    inNav: false,
    path: "professional",
  },
  { id: "proof", label: "Proof of Work", scene: "proof", inNav: false, path: "professional" },
  { id: "experience", label: "Experience", scene: "experience", inNav: true, path: "professional" },
  { id: "intelligence", label: "Resume", scene: "resume", inNav: false, path: "professional" },
  { id: "paths", label: "Guided Routes", scene: "routes", inNav: false, path: "both" },
  { id: "beyond", label: "Beyond Code", scene: "beyond", inNav: true, path: "creative" },
  { id: "identity", label: "Identity", scene: "identity", inNav: false, path: "both" },
  { id: "contact", label: "Contact", scene: "contact", inNav: true, path: "both" },
];

export const NAV_SECTIONS = SECTIONS.filter((s) => s.inNav);

export const PROFESSIONAL_PATH = ["intelligence", "skills", "projects", "experience", "contact"];
export const CREATIVE_PATH = ["beyond", "contact"];

export const sceneForSection = (id: string): SceneState =>
  SECTIONS.find((s) => s.id === id)?.scene ?? "cloud";
