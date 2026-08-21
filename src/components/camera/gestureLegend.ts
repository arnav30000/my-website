export interface GestureLegendItem {
  icon: string;
  label: string;
  result: string;
}

/**
 * Shared between the navbar control panel and the on-page onboarding
 * callout so the two never drift out of sync. Scroll and pointing are
 * split across two hands on purpose: with one hand doing both, moving in to
 * click something also dragged the page around underneath it. "Up"/"down"
 * describe the natural-scroll convention: holding your LEFT hand up drags
 * the page up with it (scrolls down), the same way a trackpad's natural
 * scroll works — position-based, not a swipe, so returning it to the
 * middle just stops the scroll. Your RIGHT hand is always the pointer;
 * scrolling only engages once the left hand joins it in frame.
 */
export const GESTURE_LEGEND: GestureLegendItem[] = [
  { icon: "🤚⬆", label: "Left hand up", result: "Scroll down" },
  { icon: "🤚⬇", label: "Left hand down", result: "Scroll up" },
  { icon: "✊", label: "Right hand fist", result: "Click" },
];
