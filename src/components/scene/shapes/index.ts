import type { SceneState } from "@/lib/sections";
import { cloudPositions } from "./cloud";
import { dnaPositions } from "./dna";
import { networkPositions } from "./network";
import { speciesPositions } from "./species";
import { lastingwordsPipelinePositions } from "./lastingwordsPipeline";
import { tacticalGridPositions } from "./tacticalGrid";
import { timelinePositions } from "./timeline";
import { routesPositions } from "./routes";
import { beyondPositions } from "./beyond";
import { textPositions } from "./text";
import { corePositions } from "./core";

export interface ShapeSet {
  positions: Record<SceneState, Float32Array>;
  dnaRungPairs: [number, number][];
  networkHubPairs: [number, number][];
}

/**
 * Builds every target shape once, at a shared particle count, so positions
 * can be linearly interpolated between any two states by index. Persistent
 * per-particle identity (index) is what lets rung/hub line overlays stay
 * meaningful across shape changes.
 */
export function buildShapeSet(count: number, skillCategoryCount: number): ShapeSet {
  const dna = dnaPositions(count, { separate: false });
  const dnaSeparated = dnaPositions(count, { separate: true });
  const network = networkPositions(count, skillCategoryCount);

  const positions: Record<SceneState, Float32Array> = {
    cloud: cloudPositions(count),
    hero: dna.positions,
    about: dnaSeparated.positions,
    skills: network.positions,
    "project-species": speciesPositions(count),
    "project-lastingwords": lastingwordsPipelinePositions(count),
    "project-game": tacticalGridPositions(count),
    proof: network.positions,
    experience: timelinePositions(count),
    resume: corePositions(count, 2.6),
    routes: routesPositions(count),
    beyond: beyondPositions(count),
    identity: textPositions(count, "AB"),
    contact: corePositions(count, 3.4),
  };

  return {
    positions,
    dnaRungPairs: dna.rungPairs,
    networkHubPairs: network.hubPairs,
  };
}
