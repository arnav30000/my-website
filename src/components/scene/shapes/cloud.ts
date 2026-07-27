/** Scattered binary particles — the resting/idle state before the genome forms. */
export function cloudPositions(count: number, radius = 9): Float32Array {
  const out = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    // Gaussian-ish falloff so the cloud is denser toward the centre.
    const u = Math.random() + Math.random() + Math.random() - 1.5;
    const r = radius * (0.35 + Math.abs(u) * 0.5);
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    out[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    out[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7;
    out[i * 3 + 2] = r * Math.cos(phi);
  }
  return out;
}
