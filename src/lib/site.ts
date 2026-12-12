/** Every public URL points at the existing production hostname, including in preview builds. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://arnavbhushan.vercel.app").replace(/\/$/, "");
export const IS_PREVIEW = process.env.VERCEL_ENV === "preview" || process.env.PORTFOLIO_PREVIEW === "1";

// Preview captures live alongside the deployed pages. Canonical links still identify production.
export function socialImage(path: string) {
  const origin = IS_PREVIEW && process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : SITE_URL;
  return new URL(path, origin).href;
}
