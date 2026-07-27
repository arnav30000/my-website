/** Two branches forking from a shared trunk — the Professional / Creative routes. */
export function routesPositions(count: number): Float32Array {
  const positions = new Float32Array(count * 3);
  const trunkShare = 0.25;
  const trunkCount = Math.floor(count * trunkShare);
  const branchCount = Math.floor((count - trunkCount) / 2);

  for (let i = 0; i < count; i += 1) {
    if (i < trunkCount) {
      const t = i / trunkCount;
      positions[i * 3] = (Math.random() - 0.5) * 0.4;
      positions[i * 3 + 1] = -5 + t * 4;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 0.4;
      continue;
    }

    const branchIndex = i - trunkCount;
    const isLeft = branchIndex < branchCount;
    const local = isLeft ? branchIndex : branchIndex - branchCount;
    const denom = Math.max(1, branchCount - 1);
    const t = local / denom;
    const dir = isLeft ? -1 : 1;
    const spread = (Math.random() - 0.5) * (0.5 + t * 1.6);

    positions[i * 3] = dir * t * 7 + spread;
    positions[i * 3 + 1] = -1 + t * 7 + (Math.random() - 0.5) * 0.6;
    positions[i * 3 + 2] = spread * 0.8;
  }

  return positions;
}
