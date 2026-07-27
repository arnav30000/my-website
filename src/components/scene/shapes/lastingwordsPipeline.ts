export interface PipelineStage {
  cx: number;
  label: string;
}

/** Four stages left to right the message capsule visibly moves through. */
export const PIPELINE_STAGES: PipelineStage[] = [
  { cx: -6, label: "Capture" },
  { cx: -2, label: "Server" },
  { cx: 2, label: "Storage" },
  { cx: 6, label: "Delivery" },
];

/**
 * A secure pipeline: four stage clusters connected by a thin channel, with a
 * denser "message capsule" cluster riding at the midpoint. Energy pulses
 * (rendered separately) travel stage to stage along the same x-axis.
 */
export function lastingwordsPipelinePositions(count: number): Float32Array {
  const positions = new Float32Array(count * 3);
  const stageShare = 0.16; // per stage
  const stageCount = Math.floor(count * stageShare);
  const channelCount = count - stageCount * PIPELINE_STAGES.length;

  let idx = 0;
  PIPELINE_STAGES.forEach((stage) => {
    for (let i = 0; i < stageCount && idx < count; i += 1, idx += 1) {
      const t1 = Math.random() * Math.PI * 2;
      const t2 = Math.acos(2 * Math.random() - 1);
      const r = Math.random() * 0.85;
      positions[idx * 3] = stage.cx + r * Math.sin(t2) * Math.cos(t1) * 0.6;
      positions[idx * 3 + 1] = r * Math.sin(t2) * Math.sin(t1);
      positions[idx * 3 + 2] = r * Math.cos(t2);
    }
  });

  // Remaining particles form the thin connecting channel along x.
  for (let i = 0; i < channelCount && idx < count; i += 1, idx += 1) {
    const t = i / Math.max(1, channelCount - 1);
    const x = -7 + t * 14;
    const wobble = Math.sin(t * Math.PI * 10) * 0.08;
    positions[idx * 3] = x;
    positions[idx * 3 + 1] = wobble + (Math.random() - 0.5) * 0.12;
    positions[idx * 3 + 2] = (Math.random() - 0.5) * 0.12;
  }

  return positions;
}
