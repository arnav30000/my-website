/**
 * A box truck on a road: blocky cab + trailer volumes, three wheels, and a
 * wide ground plane with a dashed centre line — reads as "ELDT" (driver
 * training / trucking) rather than the organic species silhouette.
 */
interface BoxPart {
  kind: "box";
  cx: number;
  cy: number;
  cz: number;
  rx: number;
  ry: number;
  rz: number;
  share: number;
}

interface DiskPart {
  kind: "disk";
  cx: number;
  cy: number;
  cz: number;
  radius: number;
  depth: number;
  share: number;
}

type TruckPart = BoxPart | DiskPart;

function sampleBoxPoint(part: BoxPart): [number, number, number] {
  return [
    part.cx + (Math.random() * 2 - 1) * part.rx,
    part.cy + (Math.random() * 2 - 1) * part.ry,
    part.cz + (Math.random() * 2 - 1) * part.rz,
  ];
}

function sampleDiskPoint(part: DiskPart): [number, number, number] {
  const angle = Math.random() * Math.PI * 2;
  const r = Math.sqrt(Math.random()) * part.radius;
  return [
    part.cx + Math.cos(angle) * r,
    part.cy + Math.sin(angle) * r,
    part.cz + (Math.random() * 2 - 1) * part.depth,
  ];
}

const DASH_XS = [-6, -3.6, -1.2, 1.2, 3.6, 6];

export function roadTruckPositions(count: number): Float32Array {
  const positions = new Float32Array(count * 3);

  const parts: TruckPart[] = [
    // trailer (tall box, sits behind the cab)
    { kind: "box", cx: -1.8, cy: 0.5, cz: 0, rx: 2.6, ry: 1.0, rz: 1.0, share: 0.28 },
    // cab (lower roofline than the trailer, classic box-truck step)
    { kind: "box", cx: 2.0, cy: 0.15, cz: 0, rx: 0.75, ry: 0.85, rz: 0.9, share: 0.12 },
    // hood
    { kind: "box", cx: 3.05, cy: -0.45, cz: 0, rx: 0.45, ry: 0.3, rz: 0.8, share: 0.045 },
    // wheels: rear axle, mid axle, front (steer) axle
    { kind: "disk", cx: -3.4, cy: -1.35, cz: 0, radius: 0.55, depth: 0.32, share: 0.065 },
    { kind: "disk", cx: -0.6, cy: -1.35, cz: 0, radius: 0.55, depth: 0.32, share: 0.065 },
    { kind: "disk", cx: 2.5, cy: -1.35, cz: 0, radius: 0.5, depth: 0.3, share: 0.055 },
    // dashed centre line on the road
    ...DASH_XS.map(
      (x): BoxPart => ({
        kind: "box",
        cx: x,
        cy: -2.0,
        cz: 0,
        rx: 0.5,
        ry: 0.04,
        rz: 0.12,
        share: 0.018,
      })
    ),
    // road surface — wide, thin, absorbs the remaining particle budget
    { kind: "box", cx: 0, cy: -2.05, cz: 0, rx: 8, ry: 0.05, rz: 1.3, share: 0 },
  ];

  let idx = 0;
  parts.forEach((part, partIndex) => {
    const isLast = partIndex === parts.length - 1;
    const n = isLast ? count - idx : Math.round(count * part.share);
    for (let i = 0; i < n && idx < count; i += 1, idx += 1) {
      const [x, y, z] = part.kind === "box" ? sampleBoxPoint(part) : sampleDiskPoint(part);
      positions[idx * 3] = x;
      positions[idx * 3 + 1] = y;
      positions[idx * 3 + 2] = z;
    }
  });

  return positions;
}
