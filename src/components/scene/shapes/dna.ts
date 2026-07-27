export interface DNAResult {
  positions: Float32Array;
  /** Persistent-index pairs (across all shapes) that form a rung between the two strands. */
  rungPairs: [number, number][];
}

/** Shared helix geometry — used by particle placement, the glowing curve overlay and energy pulses so every visual stays mathematically consistent. */
export const HELIX_TURNS = 7;
export const HELIX_HEIGHT = 16;
export const HELIX_RADIUS_HERO = 2.3;
export const HELIX_RADIUS_ABOUT = 4.0;

/** A point on strand `phaseOffset` at normalised height `t` (0..1), for a given radius. */
export function pointOnHelix(
  t: number,
  radius: number,
  phaseOffset: number
): [number, number, number] {
  const angle = t * HELIX_TURNS * Math.PI * 2 + phaseOffset;
  const y = (t - 0.5) * HELIX_HEIGHT;
  return [Math.cos(angle) * radius, y, Math.sin(angle) * radius];
}

/**
 * A digital, not biological, double helix — built from two offset point
 * strands plus a subset of "rung" particles that bridge them. `separate`
 * widens the two strands apart (used for the About section reveal).
 */
export function dnaPositions(count: number, opts: { separate?: boolean } = {}): DNAResult {
  const positions = new Float32Array(count * 3);
  const radius = opts.separate ? HELIX_RADIUS_ABOUT : HELIX_RADIUS_HERO;

  // Reserve ~10% of particles as rungs; the rest split evenly between strands.
  const rungPool: number[] = [];
  const strandA: number[] = [];
  const strandB: number[] = [];
  for (let i = 0; i < count; i += 1) {
    const bucket = i % 10;
    if (bucket === 0) rungPool.push(i);
    else if (bucket % 2 === 0) strandA.push(i);
    else strandB.push(i);
  }

  const placeStrand = (indices: number[], phaseOffset: number) => {
    indices.forEach((idx, order) => {
      const t = order / Math.max(1, indices.length - 1);
      const [x, y, z] = pointOnHelix(t, radius, phaseOffset);
      const jitter = (Math.random() - 0.5) * 0.14;
      positions[idx * 3] = x + Math.cos(phaseOffset) * jitter;
      positions[idx * 3 + 1] = y;
      positions[idx * 3 + 2] = z + Math.sin(phaseOffset) * jitter;
    });
  };

  placeStrand(strandA, 0);
  placeStrand(strandB, Math.PI);

  const rungPairs: [number, number][] = [];
  rungPool.forEach((idx, order) => {
    const t = order / Math.max(1, rungPool.length - 1);
    const angle = t * HELIX_TURNS * Math.PI * 2;
    const y = (t - 0.5) * HELIX_HEIGHT;
    const mix = (order % 2) * 0.94; // alternate which side the rung sits closer to
    const rx = Math.cos(angle) * radius * (0.15 + mix * 0.7);
    const rz = Math.sin(angle) * radius * (0.15 + mix * 0.7);
    positions[idx * 3] = rx;
    positions[idx * 3 + 1] = y;
    positions[idx * 3 + 2] = rz;

    // Pair consecutive rung particles across the gap to draw as a line.
    if (order % 2 === 1) {
      rungPairs.push([rungPool[order - 1], idx]);
    }
  });

  return { positions, rungPairs };
}
