/**
 * Pure geometry/classification helpers for hand-gesture navigation. Kept
 * free of DOM and MediaPipe types so they can run in tests without a
 * browser or a loaded model.
 */

import { clamp } from "./utils";

export interface HandLandmark {
  x: number;
  y: number;
  z: number;
}

export interface NormalizedPoint {
  x: number;
  y: number;
}

export type ScrollZone = "up" | "down";

export interface ScrollIntent {
  /** Which side of the neutral zone the hand is currently in, or null if centered. */
  zone: ScrollZone | null;
  /** 0..1 — how far past the dead-zone edge the hand sits, eased for quick response. */
  intensity: number;
}

/** MediaPipe Hand landmark indices used by the gesture heuristics below. */
const WRIST = 0;
const FINGER_JOINTS = [
  { tip: 8, mcp: 5 }, // index
  { tip: 12, mcp: 9 }, // middle
  { tip: 16, mcp: 13 }, // ring
  { tip: 20, mcp: 17 }, // pinky
] as const;
const PALM_LANDMARKS = [0, 5, 9, 13, 17] as const;

/** Fraction of curled fingers (of 4) required to call the hand a fist. */
const FIST_FOLD_RATIO = 0.75;

function distance(a: HandLandmark, b: HandLandmark): number {
  return Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
}

/**
 * A finger is "folded" when its tip sits closer to the wrist than its own
 * knuckle does — true regardless of hand rotation or camera angle, unlike a
 * fixed y-threshold. A fist is called once enough fingers are folded.
 */
export function isFistClosed(landmarks: HandLandmark[]): boolean {
  if (landmarks.length < 21) return false;
  const wrist = landmarks[WRIST];
  const foldedCount = FINGER_JOINTS.filter(
    ({ tip, mcp }) => distance(landmarks[tip], wrist) < distance(landmarks[mcp], wrist)
  ).length;
  return foldedCount / FINGER_JOINTS.length >= FIST_FOLD_RATIO;
}

/** Centroid of the wrist and four knuckles — steadier than any single fingertip. */
export function getPalmCenter(landmarks: HandLandmark[]): NormalizedPoint {
  const points = PALM_LANDMARKS.map((i) => landmarks[i]);
  const x = points.reduce((sum, p) => sum + p.x, 0) / points.length;
  const y = points.reduce((sum, p) => sum + p.y, 0) / points.length;
  return { x, y };
}

/**
 * Maps a normalized (0..1) landmark point to CSS pixel coordinates. Mirrors
 * horizontally by default so the on-screen cursor moves the way it would in
 * a mirror — the same convention as the selfie-view video preview.
 */
export function mapToScreen(
  point: NormalizedPoint,
  viewport: { width: number; height: number },
  mirror = true
): NormalizedPoint {
  const x = (mirror ? 1 - point.x : point.x) * viewport.width;
  const y = point.y * viewport.height;
  return { x, y };
}

export interface ActiveRegion {
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
}

/**
 * The slice of the camera frame that counts as "the whole screen" for
 * pointer control. Without this, reaching a corner of the browser window
 * means physically moving your hand to the true edge of the camera's field
 * of view — often awkward or impossible depending on how far back you're
 * sitting. Shrinking the region that maps to the full screen means a
 * comfortable, small hand movement is enough to reach anywhere.
 */
export const POINTER_ACTIVE_REGION: ActiveRegion = { xMin: 0.18, xMax: 0.82, yMin: 0.15, yMax: 0.85 };

/** Remaps a point from `region` to the full 0..1 range, clamped at the edges. */
export function normalizeToActiveRegion(point: NormalizedPoint, region: ActiveRegion): NormalizedPoint {
  return {
    x: clamp((point.x - region.xMin) / (region.xMax - region.xMin), 0, 1),
    y: clamp((point.y - region.yMin) / (region.yMax - region.yMin), 0, 1),
  };
}

const ZONE_CENTER = 0.5;
// Half-height of the resting dead zone around center — no scroll while the
// hand sits in this band, so a hand held roughly still never drifts the page.
const NEUTRAL_ZONE = 0.13;
// Distance beyond the dead-zone edge at which intensity reaches its max.
// Kept short on purpose: the whole point of this design is to respond to
// small, deliberate offsets rather than requiring a big arm swing.
const ACTIVE_RANGE = 0.22;

/**
 * Position-based scroll control, like a joystick: scroll speed is driven by
 * how far the hand currently sits above or below a neutral center band —
 * not by which way it was just moving. That's deliberate: a motion-direction
 * ("swipe") design misreads the natural follow-through of bringing your hand
 * back to a resting height as a swipe in the opposite direction, since that
 * return motion has its own direction and speed. Here, only the hand's
 * current position matters, so moving back toward center just stops the
 * scroll — it can never register as scrolling the other way unless the hand
 * actually crosses past center into the opposite zone.
 *
 * Intensity is eased with a square root so it ramps up fast for small
 * offsets and only tapers as it approaches the max — small, precise hand
 * movements still produce a clearly perceptible scroll speed.
 */
export function getScrollIntent(normalizedY: number): ScrollIntent {
  const offset = normalizedY - ZONE_CENTER; // negative = hand above center, positive = below
  const pastZone = Math.abs(offset) - NEUTRAL_ZONE;
  if (pastZone <= 0) return { zone: null, intensity: 0 };

  const intensity = Math.sqrt(clamp(pastZone / ACTIVE_RANGE, 0, 1));
  return { zone: offset < 0 ? "up" : "down", intensity };
}

export type HandRole = "pointer" | "scroll";

/**
 * Splits scrolling and pointing across two hands so moving in to click
 * something can never also drag the page around underneath it. With one
 * hand visible, it's always the pointer — scrolling only ever engages once
 * a second hand joins. With two, the one appearing further right in the
 * mirrored preview (the smaller raw, unmirrored x — mapToScreen mirrors x,
 * so a small raw x lands on the right of the screen) is the pointer/click
 * hand, matching a user looking at their own mirrored feed and raising
 * their physical right hand; the other hand drives scroll.
 */
export function assignHandRoles(rawXs: number[]): HandRole[] {
  if (rawXs.length < 2) return rawXs.map(() => "pointer");
  const pointerIndex = rawXs[0] <= rawXs[1] ? 0 : 1;
  return rawXs.map((_, i) => (i === pointerIndex ? "pointer" : "scroll"));
}
