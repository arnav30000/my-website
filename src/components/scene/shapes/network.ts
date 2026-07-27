export interface NetworkResult {
  positions: Float32Array;
  /** Persistent-index pairs linking each cluster's hub particle to a handful of members. */
  hubPairs: [number, number][];
}

/**
 * Clustered node graph — each cluster is a gaussian blob of particles
 * arranged in an arc, used for the Skills / Proof-of-Work states.
 */
export function networkPositions(count: number, clusterCount: number): NetworkResult {
  const positions = new Float32Array(count * 3);
  const hubPairs: [number, number][] = [];
  const perCluster = Math.floor(count / clusterCount);
  const arcRadius = 7.5;

  for (let c = 0; c < clusterCount; c += 1) {
    const start = c * perCluster;
    const end = c === clusterCount - 1 ? count : start + perCluster;
    const angle = (c / clusterCount) * Math.PI * 2;
    const cx = Math.cos(angle) * arcRadius;
    const cy = Math.sin(c * 1.3) * 2.4;
    const cz = Math.sin(angle) * arcRadius;
    const hub = start;

    for (let i = start; i < end; i += 1) {
      const spread = i === hub ? 0 : 0.6 + Math.random() ** 0.6 * 2.7;
      const t1 = Math.random() * Math.PI * 2;
      const t2 = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = cx + spread * Math.sin(t2) * Math.cos(t1);
      positions[i * 3 + 1] = cy + spread * Math.sin(t2) * Math.sin(t1) * 0.8;
      positions[i * 3 + 2] = cz + spread * Math.cos(t2);

      if (i !== hub && i - start <= 22) {
        hubPairs.push([hub, i]);
      }
    }
  }

  return { positions, hubPairs };
}
