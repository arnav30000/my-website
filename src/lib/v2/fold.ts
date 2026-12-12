// A bent spine carries eighty rounded paper sections. The same geometry
// supplies the cover sculpture, its registration drawing and the Lab instrument.
type Point = [number, number, number];
export const SECTION_COUNT = 80;
export const STUDY_WIDTH = 640;
export const STUDY_HEIGHT = 490;

const tau = 2 * Math.PI;
const add = (a: Point, b: Point): Point => [
  a[0] + b[0],
  a[1] + b[1],
  a[2] + b[2],
];
const scale = (a: Point, k: number): Point => [a[0] * k, a[1] * k, a[2] * k];
const dot = (a: Point, b: Point) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const unit = (a: Point) => scale(a, 1 / Math.hypot(...a));
const cross = (a: Point, b: Point): Point => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];

function spine(t: number): Point {
  return [
    1.39 * Math.cos(t) - 0.23 * Math.cos(2 * t + 0.4),
    1.0 * Math.sin(t) + 0.23 * Math.sin(2 * t - 0.3),
    0.86 * Math.sin(2 * t + 0.25),
  ];
}

// The broad and narrow faces turn at different rates as the pages travel
// around the spine. Parallel transport is unnecessary for this closed path:
// its outward vector never becomes parallel to the tangent.
export function paperSections(opening = 0, turn = 0): Point[][] {
  return Array.from({ length: SECTION_COUNT }, (_, i) => {
    const f = i / (SECTION_COUNT - 1);
    const t = 0.7 + f * (tau - 0.77);
    const tangent = unit(add(spine(t + 0.001), scale(spine(t - 0.001), -1)));
    const radial: Point = [Math.cos(t), Math.sin(t), 0];
    const outward = unit(add(radial, scale(tangent, -dot(tangent, radial))));
    const normal = cross(tangent, outward);
    const angle = 0.46 + 1.82 * Math.sin(t - 0.5) + 0.44 * t + turn;
    const u = add(
      scale(outward, Math.cos(angle)),
      scale(normal, Math.sin(angle)),
    );
    const v = add(
      scale(normal, Math.cos(angle)),
      scale(outward, -Math.sin(angle)),
    );
    const origin = add(
      spine(t),
      scale(outward, opening * (0.3 + 0.46 * Math.sin(t - 0.35) ** 2)),
    );
    const w = 0.76 + 0.085 * Math.cos(t - 0.6);
    const h = 0.35 + 0.12 * Math.sin(t + 0.4);
    const radius = 0.06;
    const corners: Point[] = [];
    for (let corner = 0; corner < 4; corner++) {
      const xu = [1, -1, -1, 1][corner] * (w - radius);
      const yv = [1, 1, -1, -1][corner] * (h - radius);
      for (let step = 0; step <= 4; step++) {
        const a = ((corner + step / 4) * Math.PI) / 2;
        const y = yv + Math.sin(a) * radius;
        const x = xu + Math.cos(a) * radius + 0.36 * y;
        const p = add(origin, add(scale(u, x), scale(v, y)));
        // Tip the form across the image plane and slightly towards the viewer.
        const tilt = 0.33,
          spin = -0.4;
        const py = p[1] * Math.cos(tilt) - p[2] * Math.sin(tilt);
        const pz = p[1] * Math.sin(tilt) + p[2] * Math.cos(tilt);
        corners.push([
          p[0] * Math.cos(spin) - py * Math.sin(spin),
          p[0] * Math.sin(spin) + py * Math.cos(spin),
          pz,
        ]);
      }
    }
    return corners;
  });
}

export function projectSection(points: Point[]) {
  return points
    .map(
      ([x, y]) =>
        (STUDY_WIDTH / 2 + (x + 0.16) * 118).toFixed(1) +
        "," +
        (STUDY_HEIGHT / 2 - (y - 0.19) * 118).toFixed(1),
    )
    .join(" ");
}

export function depthSortedSections(opening = 0, turn = 0) {
  return paperSections(opening, turn)
    .map((points, index) => ({
      depth: points.reduce((sum, p) => sum + p[2], 0) / points.length,
      index,
      polygon: projectSection(points),
    }))
    .sort((a, b) => a.depth - b.depth);
}
