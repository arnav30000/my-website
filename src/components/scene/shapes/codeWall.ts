/** Offset columns of code-like fragments for the shared particle scene. */
export function codeWallPositions(count: number): Float32Array {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    const row = i % 42;
    const column = Math.floor(i / 42) % 3;
    const seed = Math.sin(row * 17.13 + column * 71.7) * 43758.5453;
    const length = 0.6 + (seed - Math.floor(seed)) * 3.1;
    const fraction = ((i * 0.61803398875) % 1);
    positions[i * 3] = (column - 1) * 5.2 - 1.8 + fraction * length;
    positions[i * 3 + 1] = 6.3 - row * 0.3;
    positions[i * 3 + 2] = -1.5 + Math.sin(row * 0.18 + column) * 0.45;
  }
  return positions;
}
