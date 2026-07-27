/**
 * A flattened top-down tactical map: a jittered grid plane plus a handful of
 * brighter "unit" clusters (player + enemy nodes) rising slightly off it.
 */
export function tacticalGridPositions(count: number): Float32Array {
  const positions = new Float32Array(count * 3);
  const unitClusters = [
    { cx: 0, cz: 0 }, // player
    { cx: 4, cz: 3 },
    { cx: -3.5, cz: 2.5 },
    { cx: 3, cz: -3.5 },
    { cx: -4, cz: -2 },
  ];
  const unitShare = 0.05; // per cluster
  const unitCount = Math.floor(count * unitShare);
  const gridCount = count - unitCount * unitClusters.length;

  let idx = 0;
  const gridSize = Math.ceil(Math.sqrt(gridCount));
  for (let i = 0; i < gridCount && idx < count; i += 1, idx += 1) {
    const col = i % gridSize;
    const row = Math.floor(i / gridSize);
    const x = (col / gridSize - 0.5) * 16 + (Math.random() - 0.5) * 0.3;
    const z = (row / gridSize - 0.5) * 16 + (Math.random() - 0.5) * 0.3;
    positions[idx * 3] = x;
    positions[idx * 3 + 1] = (Math.random() - 0.5) * 0.15;
    positions[idx * 3 + 2] = z;
  }

  unitClusters.forEach((unit) => {
    for (let i = 0; i < unitCount && idx < count; i += 1, idx += 1) {
      const t1 = Math.random() * Math.PI * 2;
      const r = Math.random() * 0.5;
      positions[idx * 3] = unit.cx + Math.cos(t1) * r;
      positions[idx * 3 + 1] = 0.3 + Math.random() * 0.8;
      positions[idx * 3 + 2] = unit.cz + Math.sin(t1) * r;
    }
  });

  return positions;
}
