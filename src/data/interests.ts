/**
 * interests.ts — SINGLE SOURCE OF TRUTH for personal / creative content.
 *
 * The creative layer is one photography gallery — real shots Arnav has
 * taken, mixed subjects rather than split into per-category sections —
 * plus a small reel of real drone footage he's filmed and posted to
 * YouTube.
 *
 * To update the site's personal content, edit ONLY this file.
 */

export interface CreativeIdentityCard {
  interest: string;
  /** SWE-relevant quality this maps to. */
  quality: string;
  detail: string;
}

export interface Photo {
  id: string;
  title: string;
  meta: string;
  /** Path inside /public, e.g. "/photos/photography-01.webp" */
  src: string;
}

export interface DroneVideo {
  id: string;
  title: string;
  location: string;
  youtubeId: string;
}

export const beyondCodeIntro =
  "Engineering is how I build; photography is how I recharge and keep an eye trained on light, framing and detail.";

export const photographyBlurb =
  "A mix of what's caught my eye with a camera in hand: wildlife, coastline, and golden-hour light.";

/** Beyond Code — the one photography gallery. */
export const photographyPhotos: Photo[] = [
  { id: "photography-01", title: "Feeding time", meta: "Garden, midday light", src: "/photos/photography-01.webp" },
  { id: "photography-02", title: "Song thrush", meta: "Garden, dappled shade", src: "/photos/photography-02.webp" },
  { id: "photography-03", title: "Swan, golden hour", meta: "Backlit, still water", src: "/photos/photography-03.webp" },
  { id: "photography-04", title: "Swan, backlit water", meta: "Low sun, textured surface", src: "/photos/photography-04.webp" },
  { id: "photography-05", title: "Swan at dusk", meta: "Low-key light, still water", src: "/photos/photography-05.webp" },
  { id: "photography-06", title: "Coastal cliffs", meta: "Hazy morning, wide view", src: "/photos/photography-06.webp" },
  { id: "photography-07", title: "Coastal hills", meta: "Overcast, diffused sun", src: "/photos/photography-07.webp" },
  { id: "photography-08", title: "River sunset", meta: "City skyline, bridge silhouette", src: "/photos/photography-08.jpeg" },
  { id: "photography-09", title: "Portrait", meta: "Indoor, available light", src: "/photos/photography-09.jpeg" },
];

export const droneBlurb =
  "A handful of cinematic drone flights, shot on a DJI Mini 4 Pro and edited into short reels.";

/** Beyond Code — real drone footage, filmed and uploaded to YouTube. */
export const droneVideos: DroneVideo[] = [
  { id: "drone-iceland", title: "Icelandic Coast From Above", location: "Iceland", youtubeId: "c5pUG2Uk2zg" },
  { id: "drone-como", title: "Lake Como From Above", location: "Italy", youtubeId: "-tBkb1yAtdg" },
  { id: "drone-nepal", title: "Nepal From Above", location: "Nepal", youtubeId: "o3V887DGXX0" },
  { id: "drone-cork", title: "Cork City From Above", location: "Ireland", youtubeId: "J6SlNqNdAW4" },
];

/** Creative Identity Cards — photography mapped to SWE-relevant qualities. */
export const creativeIdentity: CreativeIdentityCard[] = [
  {
    interest: "Photography",
    quality: "Visual taste & attention to detail",
    detail: "Framing a shot sharpens the same eye that polishes a UI.",
  },
  {
    interest: "Wildlife & landscape shooting",
    quality: "Patience & precision under constraints",
    detail: "One good window of light, one shot to get it right.",
  },
  {
    interest: "Editing & post-processing",
    quality: "Iterative refinement",
    detail: "Adjusting exposure, crop and color until the shot reads right.",
  },
  {
    interest: "Composition & light",
    quality: "Systems thinking",
    detail: "Reading a scene for what will and won't work before pressing the shutter.",
  },
];
