/** A glowing spherical shell — the compiled/identity core state. */
export function corePositions(count: number, radius = 3.2): Float32Array {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    const t1 = Math.random() * Math.PI * 2;
    const t2 = Math.acos(2 * Math.random() - 1);
    const r = radius * (0.92 + Math.random() * 0.12);
    positions[i * 3] = r * Math.sin(t2) * Math.cos(t1);
    positions[i * 3 + 1] = r * Math.sin(t2) * Math.sin(t1);
    positions[i * 3 + 2] = r * Math.cos(t2);
  }
  return positions;
}
