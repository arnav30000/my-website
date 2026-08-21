import type { HandTrackingStatus } from "@/hooks/useHandTracking";

/** Shared between the navbar panel and the webcam preview caption. */
export const HAND_TRACKING_STATUS_LABEL: Record<HandTrackingStatus, string> = {
  idle: "Off",
  "requesting-permission": "Requesting camera access…",
  "loading-model": "Loading hand-tracking model…",
  tracking: "Tracking your hands",
  "hand-lost": "Show your hand(s) to the camera",
  error: "Camera mode unavailable",
};
