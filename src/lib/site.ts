/** Every public URL points at the existing production hostname, including in preview builds. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://arnavbhushan.vercel.app").replace(/\/$/, "");
export const IS_PREVIEW = process.env.VERCEL_ENV === "preview" || process.env.PORTFOLIO_PREVIEW === "1";

