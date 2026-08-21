import { HELIX_HEIGHT } from "./dna";

/**
 * The DNA mid-way through coming apart: rungs detach and drift outward into
 * loose dust, the two strands stretch out into a wavy horizontal ribbon.
 * Reuses the exact same index->role assignment as dnaPositions() (same
 * `i % 10` bucketing) so blending hero-DNA -> this -> the Skills network
 * moves each particle continuously rather than reassigning identities.
 */
export function dnaLoosenPositions(count: number): Float32Array {
  const positions = new Float32Array(count * 3);

  const rungPool: number[] = [];
  const strandA: number[] = [];
  const strandB: number[] = [];
  for (let i = 0; i < count; i += 1) {
    const bucket = i % 10;
    if (bucket === 0) rungPool.push(i);
    else if (bucket % 2 === 0) strandA.push(i);
    else strandB.push(i);
  }

  const placeStrand = (indices: number[], sign: 1 | -1) => {
    indices.forEach((idx, order) => {
      const t = order / Math.max(1, indices.length - 1);
      const x = (t - 0.5) * 15;
      const wave = Math.sin(t * Math.PI * 4 + (sign === 1 ? 0 : Math.PI)) * 1.7;
      positions[idx * 3] = x;
      positions[idx * 3 + 1] = wave + sign * 1.5;
      positions[idx * 3 + 2] = (Math.random() - 0.5) * 1.4;
    });
  };

  placeStrand(strandA, 1);
  placeStrand(strandB, -1);

  rungPool.forEach((idx, order) => {
    const t = order / Math.max(1, rungPool.length - 1);
    const angle = t * Math.PI * 10 + order;
    const r = 3.2 + Math.random() * 4.2;
    positions[idx * 3] = Math.cos(angle) * r * 0.6;
    positions[idx * 3 + 1] = (Math.random() - 0.5) * HELIX_HEIGHT * 1.05;
    positions[idx * 3 + 2] = Math.sin(angle) * r * 0.6 - 1.2;
  });

  return positions;
}
