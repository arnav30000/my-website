/**
 * The creative layer: a wide star scatter plus an orbital ring, a rising
 * drone-flight spiral, and a basketball-style arc — one motif per interest,
 * blended into a single point cloud.
 */
export function beyondPositions(count: number): Float32Array {
  const positions = new Float32Array(count * 3);
  const starShare = 0.55;
  const ringShare = 0.2;
  const spiralShare = 0.15;
  // remaining share -> arc

  const starEnd = Math.floor(count * starShare);
  const ringEnd = starEnd + Math.floor(count * ringShare);
  const spiralEnd = ringEnd + Math.floor(count * spiralShare);

  for (let i = 0; i < count; i += 1) {
    if (i < starEnd) {
      const r = 6 + Math.random() * 8;
      const t1 = Math.random() * Math.PI * 2;
      const t2 = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(t2) * Math.cos(t1);
      positions[i * 3 + 1] = r * Math.sin(t2) * Math.sin(t1) * 0.6;
      positions[i * 3 + 2] = r * Math.cos(t2);
    } else if (i < ringEnd) {
      const t = (i - starEnd) / (ringEnd - starEnd);
      const angle = t * Math.PI * 2;
      const r = 5.5 + (Math.random() - 0.5) * 0.3;
      positions[i * 3] = Math.cos(angle) * r;
      positions[i * 3 + 1] = Math.sin(angle * 2) * 0.4;
      positions[i * 3 + 2] = Math.sin(angle) * r * 0.4;
    } else if (i < spiralEnd) {
      const t = (i - ringEnd) / (spiralEnd - ringEnd);
      const angle = t * Math.PI * 8;
      const r = 1 + t * 4.5;
      positions[i * 3] = Math.cos(angle) * r;
      positions[i * 3 + 1] = -5 + t * 10;
      positions[i * 3 + 2] = Math.sin(angle) * r;
    } else {
      const t = (i - spiralEnd) / Math.max(1, count - spiralEnd);
      const x = (t - 0.5) * 10;
      positions[i * 3] = x;
      positions[i * 3 + 1] = 4 - x * x * 0.28 + (Math.random() - 0.5) * 0.25;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 0.6;
    }
  }

  return positions;
}
