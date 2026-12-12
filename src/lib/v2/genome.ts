import { HELIX_RADIUS_HERO, pointOnHelix } from "@/components/scene/shapes/dna";

export const GENOME_WIDTH = 600;
export const GENOME_HEIGHT = 360;

interface Mark {
  x: number;
  y: number;
  z: number;
}
export function genomeProjection(radius: number, rotation: number) {
  function project(t: number, strand: number): Mark {
    const [x, height, z] = pointOnHelix(t, radius, strand * Math.PI + rotation);
    const px = height * 30 + z * 4;
    const py = x * 24 + z * 7;
    return {
      x: GENOME_WIDTH / 2 + px * 0.92 + py * 0.38,
      y: GENOME_HEIGHT / 2 - px * 0.38 + py * 0.92,
      z,
    };
  }
  const numSteps = 560;
  const strands = [0, 1].map((strand) =>
    Array.from({ length: numSteps + 1 }, (_, i) =>
      project(i / numSteps, strand),
    ),
  );
  const joins = Array.from({ length: 84 }, (_, i) => {
    const t = i / 83;
    return [project(t, 0), project(t, 1)];
  });
  return { strands, joins };
}

export const initialGenomeRadius = HELIX_RADIUS_HERO;
