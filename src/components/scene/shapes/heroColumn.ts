import { HELIX_HEIGHT } from "./dna";

/**
 * The opening state: a calm vertical stream of particles, bulging slightly
 * at the top and bottom and pinched through the centre — an abstract energy
 * column rather than any recognisable object. Sized to match the DNA helix's
 * height/radius scale so the Scene 1 -> Scene 3 blend never jumps in size.
 */
export function heroColumnPositions(count: number): Float32Array {
  const positions = new Float32Array(count * 3);

  for (let i = 0; i < count; i += 1) {
    const t = Math.random();
    const y = (t - 0.5) * HELIX_HEIGHT;
    const edge = Math.abs(t - 0.5) * 2; // 0 at the centre, 1 at the ends
    const radius = 0.55 + edge ** 1.7 * 2.4;
    const angle = Math.random() * Math.PI * 2;
    // Surface-weighted fill so the column reads as a volume, not a flat disc.
    const fill = 0.55 + Math.random() * 0.45;

    positions[i * 3] = Math.cos(angle) * radius * fill;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = Math.sin(angle) * radius * fill;
  }

  return positions;
}
