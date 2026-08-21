/**
 * Canonical site URL, used by metadataBase, robots.ts, sitemap.ts and the
 * JSON-LD structured data so they never drift out of sync.
 *
 * Set NEXT_PUBLIC_SITE_URL in the deployment environment (e.g. Vercel
 * project settings) to the real production domain once one exists. The
 * localhost fallback keeps local dev and preview builds working without it.
 */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
