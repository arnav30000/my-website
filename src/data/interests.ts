/**
 * interests.ts — SINGLE SOURCE OF TRUTH for personal / creative content.
 *
 * The creative layer centres on ASTROPHOTOGRAPHY, with room for the other
 * interests Arnav has mentioned (wildlife, drone, basketball, travel). Copy
 * for categories without confirmed detail is intentionally neutral and
 * marked TODO — replace it with real notes and drop real images into
 * /public/photos (see public/photos/README.txt for filenames) so nothing on
 * the page reads as invented.
 *
 * To update the site's personal content, edit ONLY this file.
 */

export interface CreativeIdentityCard {
  interest: string;
  /** SWE-relevant quality this maps to. */
  quality: string;
  detail: string;
}

export interface PhotoPlaceholder {
  id: string;
  title: string; // TODO: replace with a real title (e.g. "Orion Nebula")
  meta: string; // camera-style metadata placeholder — TODO: replace
  /** Path inside /public once a real file is dropped in, e.g. "/photos/astrophotography-01.webp" */
  src?: string;
}

export interface BeyondCodeCategory {
  id: string;
  label: string;
  blurb: string;
  /** Filename prefix expected in /public/photos, e.g. "astrophotography" -> astrophotography-01.webp */
  filePrefix: string;
  photos: PhotoPlaceholder[];
}

export const beyondCodeIntro =
  "Engineering is how I build; the rest of this is how I recharge and keep an eye trained on detail. Four interests, one lens.";

const placeholderPhotos = (prefix: string, count: number): PhotoPlaceholder[] =>
  Array.from({ length: count }, (_, i) => ({
    id: `${prefix}-${String(i + 1).padStart(2, "0")}`,
    title: "Untitled — TODO",
    meta: "TODO • add camera/shot metadata",
  }));

/**
 * Beyond Code — one entry per interest. Astrophotography carries a real
 * blurb from Arnav's notes; the rest are clearly TODO until he supplies
 * detail. Photos are empty-state placeholders until real files land in
 * /public/photos (see the README there for exact filenames).
 */
export const beyondCodeCategories: BeyondCodeCategory[] = [
  {
    id: "astrophotography",
    label: "Astrophotography",
    blurb:
      "Long nights, long exposures. I shoot the night sky — stacking frames, chasing focus, and learning the patience deep-sky work demands.",
    filePrefix: "astrophotography",
    photos: placeholderPhotos("astrophotography", 6),
  },
  {
    id: "wildlife",
    label: "Wildlife",
    blurb: "Wildlife and nature photography. TODO: add a real note from Arnav.",
    filePrefix: "wildlife",
    photos: placeholderPhotos("wildlife", 3),
  },
  {
    id: "drone",
    label: "Drone",
    blurb: "Aerial footage and drone flights. TODO: add a real note from Arnav.",
    filePrefix: "drone",
    photos: placeholderPhotos("drone", 3),
  },
  {
    id: "basketball",
    label: "Basketball",
    blurb: "On the court. TODO: add a real note from Arnav.",
    filePrefix: "basketball",
    photos: placeholderPhotos("basketball", 3),
  },
  {
    id: "travel",
    label: "Travel",
    blurb: "Travel through the lens. TODO: add a real note from Arnav.",
    filePrefix: "travel",
    photos: placeholderPhotos("travel", 3),
  },
];

/** Creative Identity Cards — astrophotography mapped to SWE-relevant qualities. */
export const creativeIdentity: CreativeIdentityCard[] = [
  {
    interest: "Astrophotography",
    quality: "Visual taste & attention to detail",
    detail: "Framing the cosmos sharpens the same eye that polishes a UI.",
  },
  {
    interest: "Long-exposure night shoots",
    quality: "Patience & precision under constraints",
    detail: "One clear window, narrow margins — get the capture right the first time.",
  },
  {
    interest: "Frame stacking & processing",
    quality: "Iterative refinement",
    detail: "Hundreds of frames aligned and averaged — debugging signal out of noise.",
  },
  {
    interest: "Stargazing & astronomy",
    quality: "Systems thinking at scale",
    detail: "Orbits, scale, and cause-and-effect — comfort reasoning about big systems.",
  },
];
