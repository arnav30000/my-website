/** A vertical evolving data strand with two dense nodes — one per experience entry. */
export function timelinePositions(count: number, nodeCount = 2): Float32Array {
  const positions = new Float32Array(count * 3);
  const height = 14;

  for (let i = 0; i < count; i += 1) {
    const t = i / count;
    const nearestNode = Math.round(t * (nodeCount - 1)) / Math.max(1, nodeCount - 1);
    const distToNode = Math.abs(t - nearestNode);
    const bulge = Math.max(0, 1 - distToNode * 7);
    const r = 0.1 + bulge * (0.6 + Math.random() * 0.9) + Math.random() * 0.15;
    const angle = Math.random() * Math.PI * 2;

    positions[i * 3] = Math.cos(angle) * r;
    positions[i * 3 + 1] = (t - 0.5) * height;
    positions[i * 3 + 2] = Math.sin(angle) * r;
  }

  return positions;
}
