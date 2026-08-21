"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";
import type { HandTrackingStatus } from "@/hooks/useHandTracking";
import { HAND_TRACKING_STATUS_LABEL } from "./statusLabels";

interface CameraPreviewProps {
  status: HandTrackingStatus;
  error: string | null;
  onClose: () => void;
}

/** Small mirrored webcam PiP with a live status caption. Desktop only. */
export const CameraPreview = forwardRef<HTMLVideoElement, CameraPreviewProps>(function CameraPreview(
  { status, error, onClose },
  videoRef
) {
  return (
    <div className="glass fixed bottom-5 right-5 z-40 hidden w-48 flex-col overflow-hidden rounded-2xl lg:flex">
      <div className="relative aspect-[4/3] w-full bg-void/60">
        <video ref={videoRef} muted playsInline className="h-full w-full scale-x-[-1] object-cover opacity-90" />
        <span
          className={cn(
            "absolute right-2 top-2 h-1.5 w-1.5 rounded-full",
            status === "tracking" && "bg-neon-lime",
            status === "error" && "bg-red-400",
            status !== "tracking" && status !== "error" && "bg-neon-cyan/70"
          )}
          aria-hidden
        />
      </div>
      <div className="mono flex items-start justify-between gap-2 px-2.5 py-2 text-[10px] leading-snug text-muted">
        <span role="status">{error ?? HAND_TRACKING_STATUS_LABEL[status]}</span>
        <button
          onClick={onClose}
          className="focus-ring shrink-0 text-muted hover:text-ink"
          aria-label="Turn off camera mode"
        >
          ✕
        </button>
      </div>
    </div>
  );
});
