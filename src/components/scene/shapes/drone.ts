/**
 * A small hovering quadcopter, rendered as a sparse point cloud plus four
 * connecting arm lines: a compact body, four diagonal arms, and four rotor
 * rings — laid out in the X/Y plane so it actually faces DroneHoverScene's
 * front-on camera (X = screen-horizontal, Y = screen-vertical). Z is used
 * only for a little depth jitter, never the shape's primary spread — a
 * plane the camera looks straight down doesn't render as width. Decorative
 * only, independent of the persistent global scene's shape set.
 */

export const ARM_ANGLES = [Math.PI / 4, (3 * Math.PI) / 4, (5 * Math.PI) / 4, (7 * Math.PI) / 4] as const;
export const ARM_LENGTH = 1.15;
export const ROTOR_RADIUS = 0.34;

/** The four rotor-hub positions, [x, y, z] — used for both the rotor rings and the arm lines. */
export const ROTOR_CENTERS: [number, number, number][] = ARM_ANGLES.map((angle) => [
  Math.cos(angle) * ARM_LENGTH,
  Math.sin(angle) * ARM_LENGTH,
  0,
]);

export function dronePositions(count: number): Float32Array {
  const positions = new Float32Array(count * 3);
  const bodyShare = 0.22;
  const armShare = 0.28;
  // remaining share -> four rotor rings

  const bodyEnd = Math.floor(count * bodyShare);
  const armEnd = bodyEnd + Math.floor(count * armShare);

  for (let i = 0; i < count; i += 1) {
    if (i < bodyEnd) {
      // Compact body cluster at the center, flattened only in Z (depth) —
      // X/Y stay round so it reads as a solid hub head-on.
      const t1 = Math.random() * Math.PI * 2;
      const t2 = Math.acos(2 * Math.random() - 1);
      const r = 0.24 * (0.5 + Math.random() * 0.5);
      positions[i * 3] = r * Math.sin(t2) * Math.cos(t1);
      positions[i * 3 + 1] = r * Math.sin(t2) * Math.sin(t1);
      positions[i * 3 + 2] = r * Math.cos(t2) * 0.4;
    } else if (i < armEnd) {
      const armProgress = (i - bodyEnd) / Math.max(1, armEnd - bodyEnd);
      const angle = ARM_ANGLES[Math.floor(armProgress * 4) % 4];
      const r = 0.2 + Math.random() * ARM_LENGTH;
      const jitter = (Math.random() - 0.5) * 0.045;
      positions[i * 3] = Math.cos(angle) * r + jitter;
      positions[i * 3 + 1] = Math.sin(angle) * r + jitter;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 0.05;
    } else {
      const rotorProgress = (i - armEnd) / Math.max(1, count - armEnd);
      const armIndex = Math.floor(rotorProgress * 4) % 4;
      const [cx, cy] = ROTOR_CENTERS[armIndex];
      const ringAngle = Math.random() * Math.PI * 2;
      const ringR = ROTOR_RADIUS * (0.85 + Math.random() * 0.15);
      positions[i * 3] = cx + Math.cos(ringAngle) * ringR;
      positions[i * 3 + 1] = cy + Math.sin(ringAngle) * ringR;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 0.04;
    }
  }

  return positions;
}

/** Four line segments (origin -> rotor hub) so the arms read as a real
 * quadcopter cross rather than just a faint scatter of points. */
export function droneArmLinePositions(): Float32Array {
  const positions = new Float32Array(ROTOR_CENTERS.length * 2 * 3);
  ROTOR_CENTERS.forEach(([x, y, z], i) => {
    positions[i * 6] = 0;
    positions[i * 6 + 1] = 0;
    positions[i * 6 + 2] = 0;
    positions[i * 6 + 3] = x;
    positions[i * 6 + 4] = y;
    positions[i * 6 + 5] = z;
  });
  return positions;
}

/**
 * Sparse dot backdrop behind the drone model. Spread wide and short to
 * match the wide, short strip DroneHoverScene renders into — the drone's
 * own hover container is a full-width, ~11rem-tall band, not a square.
 */
export function droneBackdropPositions(count: number): Float32Array {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    positions[i * 3] = (Math.random() - 0.5) * 16;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 3.2;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 4 - 1.5;
  }
  return positions;
}
