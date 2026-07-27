/**
 * An abstract quadruped silhouette (body, head, legs, tail) built from
 * layered ellipsoid volumes — evokes "scanning a creature" without needing
 * a literal animal model.
 */
export function speciesPositions(count: number): Float32Array {
  const positions = new Float32Array(count * 3);

  const parts = [
    { cx: 0, cy: 0.3, cz: 0, rx: 2.6, ry: 1.3, rz: 1.4, share: 0.46 }, // body
    { cx: 3.2, cy: 1.1, cz: 0, rx: 1.0, ry: 0.9, rz: 0.9, share: 0.14 }, // head
    { cx: -2.6, cy: -0.4, cz: 0, rx: 1.1, ry: 0.5, rz: 0.5, share: 0.08 }, // tail
    { cx: 1.6, cy: -1.8, cz: 0.9, rx: 0.35, ry: 1.3, rz: 0.35, share: 0.08 }, // front leg
    { cx: 1.6, cy: -1.8, cz: -0.9, rx: 0.35, ry: 1.3, rz: 0.35, share: 0.08 },
    { cx: -1.6, cy: -1.8, cz: 0.9, rx: 0.35, ry: 1.3, rz: 0.35, share: 0.08 },
    { cx: -1.6, cy: -1.8, cz: -0.9, rx: 0.35, ry: 1.3, rz: 0.35, share: 0.08 },
  ];

  let idx = 0;
  parts.forEach((part, partIndex) => {
    const isLast = partIndex === parts.length - 1;
    const n = isLast ? count - idx : Math.round(count * part.share);
    for (let i = 0; i < n && idx < count; i += 1, idx += 1) {
      // Sample a point inside a unit sphere, then scale to the ellipsoid radii
      // (surface-weighted so the silhouette reads solid, not hollow).
      const u = Math.random() ** (1 / 3);
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const sx = u * Math.sin(phi) * Math.cos(theta);
      const sy = u * Math.sin(phi) * Math.sin(theta);
      const sz = u * Math.cos(phi);
      positions[idx * 3] = part.cx + sx * part.rx;
      positions[idx * 3 + 1] = part.cy + sy * part.ry;
      positions[idx * 3 + 2] = part.cz + sz * part.rz;
    }
  });

  return positions;
}
