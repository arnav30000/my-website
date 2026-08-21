import { describe, expect, test } from "vitest";
import {
  assignHandRoles,
  getPalmCenter,
  getScrollIntent,
  isFistClosed,
  mapToScreen,
  normalizeToActiveRegion,
  type ActiveRegion,
  type HandLandmark,
} from "./gestureDetection";

/** Builds a 21-point landmark set (MediaPipe hand layout) with overrides. */
function buildHand(overrides: Record<number, HandLandmark>): HandLandmark[] {
  const base: HandLandmark = { x: 0.5, y: 0.5, z: 0 };
  return Array.from({ length: 21 }, (_, i) => overrides[i] ?? { ...base });
}

const WRIST: HandLandmark = { x: 0.5, y: 0.9, z: 0 };

// Knuckles sit a fixed distance above the wrist; fingertips either extend
// further away (open hand) or curl back past the knuckle (fist).
const MCPS = { 5: { x: 0.5, y: 0.6, z: 0 }, 9: { x: 0.52, y: 0.58, z: 0 }, 13: { x: 0.54, y: 0.6, z: 0 }, 17: { x: 0.56, y: 0.62, z: 0 } };
const OPEN_TIPS = { 8: { x: 0.5, y: 0.1, z: 0 }, 12: { x: 0.52, y: 0.08, z: 0 }, 16: { x: 0.54, y: 0.1, z: 0 }, 20: { x: 0.56, y: 0.14, z: 0 } };
const CURLED_TIPS = { 8: { x: 0.5, y: 0.82, z: 0 }, 12: { x: 0.52, y: 0.8, z: 0 }, 16: { x: 0.54, y: 0.82, z: 0 }, 20: { x: 0.56, y: 0.84, z: 0 } };

describe("isFistClosed", () => {
  test("returns false for an open hand with extended fingers", () => {
    const hand = buildHand({ 0: WRIST, ...MCPS, ...OPEN_TIPS });
    expect(isFistClosed(hand)).toBe(false);
  });

  test("returns true when fingertips curl back past their knuckles", () => {
    const hand = buildHand({ 0: WRIST, ...MCPS, ...CURLED_TIPS });
    expect(isFistClosed(hand)).toBe(true);
  });

  test("returns false when fewer than 21 landmarks are provided", () => {
    expect(isFistClosed([WRIST])).toBe(false);
  });

  test("tolerates one extended finger among four curled", () => {
    const hand = buildHand({
      0: WRIST,
      ...MCPS,
      ...CURLED_TIPS,
      8: OPEN_TIPS[8], // index still extended
    });
    expect(isFistClosed(hand)).toBe(true);
  });
});

describe("getPalmCenter", () => {
  test("averages the wrist and four knuckles", () => {
    const hand = buildHand({ 0: { x: 0, y: 0, z: 0 }, 5: { x: 1, y: 0, z: 0 }, 9: { x: 0, y: 1, z: 0 }, 13: { x: 1, y: 1, z: 0 }, 17: { x: 0, y: 0, z: 0 } });
    const center = getPalmCenter(hand);
    expect(center.x).toBeCloseTo(0.4);
    expect(center.y).toBeCloseTo(0.4);
  });
});

describe("mapToScreen", () => {
  test("mirrors the x axis by default", () => {
    const result = mapToScreen({ x: 0.3, y: 0.4 }, { width: 1000, height: 500 });
    expect(result.x).toBeCloseTo(700);
    expect(result.y).toBeCloseTo(200);
  });

  test("does not mirror when disabled", () => {
    const result = mapToScreen({ x: 0.3, y: 0.4 }, { width: 1000, height: 500 }, false);
    expect(result.x).toBeCloseTo(300);
  });
});

describe("getScrollIntent", () => {
  test("returns a null zone with zero intensity dead-center", () => {
    expect(getScrollIntent(0.5)).toEqual({ zone: null, intensity: 0 });
  });

  test("returns a null zone for a hand resting near center", () => {
    expect(getScrollIntent(0.45).zone).toBeNull();
    expect(getScrollIntent(0.55).zone).toBeNull();
  });

  test("returns 'up' with partial intensity for a hand held above center", () => {
    const intent = getScrollIntent(0.25);
    expect(intent.zone).toBe("up");
    expect(intent.intensity).toBeGreaterThan(0);
    expect(intent.intensity).toBeLessThan(1);
  });

  test("returns 'down' with partial intensity for a hand held below center", () => {
    const intent = getScrollIntent(0.75);
    expect(intent.zone).toBe("down");
    expect(intent.intensity).toBeGreaterThan(0);
    expect(intent.intensity).toBeLessThan(1);
  });

  test("clamps intensity at 1 for a hand near the top of frame", () => {
    expect(getScrollIntent(0.02)).toEqual({ zone: "up", intensity: 1 });
  });

  test("clamps intensity at 1 for a hand near the bottom of frame", () => {
    expect(getScrollIntent(0.98)).toEqual({ zone: "down", intensity: 1 });
  });

  test("is symmetric above and below center", () => {
    const above = getScrollIntent(0.5 - 0.2);
    const below = getScrollIntent(0.5 + 0.2);
    expect(above.intensity).toBeCloseTo(below.intensity);
  });

  test("intensity grows monotonically further from center", () => {
    const near = getScrollIntent(0.3);
    const far = getScrollIntent(0.15);
    expect(far.intensity).toBeGreaterThan(near.intensity);
  });
});

describe("assignHandRoles", () => {
  test("returns pointer for a single hand", () => {
    expect(assignHandRoles([0.4])).toEqual(["pointer"]);
  });

  test("returns an empty array for no hands", () => {
    expect(assignHandRoles([])).toEqual([]);
  });

  test("the hand with the smaller raw x (appears on-screen-right, mirrored) is the pointer", () => {
    // rawX 0.2 mirrors to screen-right, rawX 0.8 mirrors to screen-left.
    expect(assignHandRoles([0.2, 0.8])).toEqual(["pointer", "scroll"]);
  });

  test("role follows raw x regardless of array order", () => {
    expect(assignHandRoles([0.8, 0.2])).toEqual(["scroll", "pointer"]);
  });

  test("never assigns both hands the same role", () => {
    const roles = assignHandRoles([0.5, 0.5]);
    expect(roles).toContain("pointer");
    expect(roles).toContain("scroll");
    expect(roles[0]).not.toBe(roles[1]);
  });
});

describe("normalizeToActiveRegion", () => {
  const region: ActiveRegion = { xMin: 0.2, xMax: 0.8, yMin: 0.1, yMax: 0.9 };

  test("maps the region's top-left corner to 0,0", () => {
    expect(normalizeToActiveRegion({ x: 0.2, y: 0.1 }, region)).toEqual({ x: 0, y: 0 });
  });

  test("maps the region's bottom-right corner to 1,1", () => {
    const result = normalizeToActiveRegion({ x: 0.8, y: 0.9 }, region);
    expect(result.x).toBeCloseTo(1);
    expect(result.y).toBeCloseTo(1);
  });

  test("maps the region's center to 0.5,0.5", () => {
    const result = normalizeToActiveRegion({ x: 0.5, y: 0.5 }, region);
    expect(result.x).toBeCloseTo(0.5);
    expect(result.y).toBeCloseTo(0.5);
  });

  test("clamps points outside the region instead of overshooting", () => {
    expect(normalizeToActiveRegion({ x: 0, y: 0 }, region)).toEqual({ x: 0, y: 0 });
    expect(normalizeToActiveRegion({ x: 1, y: 1 }, region)).toEqual({ x: 1, y: 1 });
  });

  test("a small movement near the region edge covers a large screen distance", () => {
    // 0.05 of raw movement near the edge should move far more than 0.05
    // across the remapped 0..1 range — that's the entire point of shrinking
    // the active region.
    const near = normalizeToActiveRegion({ x: 0.25, y: 0.5 }, region).x;
    const further = normalizeToActiveRegion({ x: 0.3, y: 0.5 }, region).x;
    expect(further - near).toBeGreaterThan(0.05);
  });
});
