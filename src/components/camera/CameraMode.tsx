"use client";

import type { CameraModeState } from "@/hooks/useCameraMode";
import { CameraPreview } from "./CameraPreview";
import { GestureOnboarding } from "./GestureOnboarding";
import { HandCursor } from "./HandCursor";

/**
 * The on-page half of Camera Mode: the live cursor, the webcam preview, and
 * a one-time onboarding callout. The control panel (toggle + instructions)
 * lives in the navbar — see CameraModeMenu — both driven by the single
 * useCameraMode() instance so there's only ever one camera stream.
 */
export function CameraMode({ supported, enabled, status, error, toggle, videoRef, cursorRef }: CameraModeState) {
  if (!supported || !enabled) return null;

  return (
    <>
      <CameraPreview ref={videoRef} status={status} error={error} onClose={toggle} />
      <HandCursor ref={cursorRef} />
      <GestureOnboarding status={status} />
    </>
  );
}
