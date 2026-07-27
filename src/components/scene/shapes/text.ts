/**
 * Samples a canvas-rendered string into opaque-pixel coordinates and maps
 * them onto a 3D plane. Used for the final "AB" identity formation.
 */
export function textPositions(count: number, text: string, depthJitter = 0.35): Float32Array {
  const positions = new Float32Array(count * 3);

  if (typeof document === "undefined") return positions;

  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return positions;

  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, size, size);
  ctx.fillStyle = "#fff";
  ctx.font = `700 ${size * 0.52}px "Space Grotesk", sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, size / 2, size / 2 + size * 0.03);

  const { data } = ctx.getImageData(0, 0, size, size);
  const candidates: { x: number; y: number }[] = [];
  const step = 3;
  for (let y = 0; y < size; y += step) {
    for (let x = 0; x < size; x += step) {
      const alpha = data[(y * size + x) * 4];
      if (alpha > 128) candidates.push({ x, y });
    }
  }

  const scale = 10 / size;
  for (let i = 0; i < count; i += 1) {
    const p = candidates.length
      ? candidates[Math.floor(Math.random() * candidates.length)]
      : { x: size / 2, y: size / 2 };
    positions[i * 3] = (p.x - size / 2) * scale;
    positions[i * 3 + 1] = -(p.y - size / 2) * scale;
    positions[i * 3 + 2] = (Math.random() - 0.5) * depthJitter;
  }

  return positions;
}
