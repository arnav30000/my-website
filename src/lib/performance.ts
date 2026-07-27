/** Particle-count tiers by rough device capability. Desktop/tablet/mobile only —
 * a static, low-power fallback (SceneFallback) covers everything below mobile. */
export const PARTICLE_COUNTS = {
  desktop: 18000,
  tablet: 9000,
  mobile: 4500,
} as const;

export type DeviceTier = keyof typeof PARTICLE_COUNTS;

/** Cheap, synchronous capability check — viewport width plus core count. */
export function detectDeviceTier(): DeviceTier {
  if (typeof window === "undefined") return "desktop";
  const width = window.innerWidth;
  const cores = navigator.hardwareConcurrency ?? 4;

  if (width < 640) return "mobile";
  if (width < 1024) return "tablet";
  if (cores <= 4) return "tablet";
  return "desktop";
}

export function particleCountForTier(tier: DeviceTier): number {
  return PARTICLE_COUNTS[tier];
}

/** Cap devicePixelRatio so retina/4K displays don't tank the frame budget. */
export function cappedDpr(tier: DeviceTier): [number, number] {
  if (typeof window === "undefined") return [1, 1.5];
  const max = tier === "desktop" ? 2 : 1.5;
  const dpr = Math.min(window.devicePixelRatio || 1, max);
  return [1, dpr];
}
