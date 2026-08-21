"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { HandTrackingStatus } from "@/hooks/useHandTracking";
import { GESTURE_LEGEND } from "./gestureLegend";
import { HAND_TRACKING_STATUS_LABEL } from "./statusLabels";

interface CameraModeMenuProps {
  enabled: boolean;
  loading: boolean;
  status: HandTrackingStatus;
  error: string | null;
  onToggle: () => void;
}

/**
 * Navbar entry point for Camera Mode: an icon button with a live status dot,
 * opening a dropdown that doubles as the instructions and the on/off switch.
 */
export function CameraModeMenu({ enabled, loading, status, error, onToggle }: CameraModeMenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label="Camera Mode: navigate with your hand"
        title="Camera Mode"
        className={cn(
          "focus-ring relative hidden h-8 w-8 items-center justify-center rounded-full text-muted transition-colors hover:text-ink sm:flex",
          enabled && "text-neon-cyan"
        )}
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
          <rect x="3" y="7" width="13" height="10" rx="2" stroke="currentColor" strokeWidth="1.6" fill="none" />
          <path
            d="M16 10.5 21 8v8l-5-2.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
        {enabled && (
          <span
            className={cn(
              "absolute right-0.5 top-0.5 h-1.5 w-1.5 rounded-full border border-void",
              status === "tracking" && "bg-neon-lime",
              status === "error" && "bg-red-400",
              (loading || status === "hand-lost") && "bg-neon-cyan"
            )}
            aria-hidden
          />
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            className="glass glow-border absolute right-0 top-full mt-3 w-72 overflow-hidden rounded-2xl p-4"
            role="dialog"
            aria-label="Camera Mode settings"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-semibold text-ink">Camera Mode</p>
              <span className="pill !py-0.5 !text-[10px]">Beta</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-ink">
              Navigate hands-free with your webcam. Your right hand is always the pointer; add your
              left hand to scroll, so clicking never drags the page underneath it. Nothing leaves
              your browser.
            </p>

            <ul className="mt-3.5 grid grid-cols-3 gap-2">
              {GESTURE_LEGEND.map((g) => (
                <li key={g.label} className="rounded-xl border border-line bg-white/[0.03] px-1.5 py-2 text-center">
                  <div className="text-base" aria-hidden>
                    {g.icon}
                  </div>
                  <div className="mono mt-1 text-[9px] leading-tight text-neon-cyan">{g.result}</div>
                </li>
              ))}
            </ul>

            <button
              onClick={onToggle}
              className={cn(
                "focus-ring mt-4 w-full rounded-full px-4 py-2 text-xs font-semibold transition-colors",
                enabled
                  ? "border border-line text-muted hover:text-ink"
                  : "bg-neon-gradient bg-[length:200%_auto] text-void hover:bg-[position:100%]"
              )}
            >
              {enabled ? "Turn off Camera Mode" : "Turn on Camera Mode"}
            </button>

            {enabled && (
              <p className="mono mt-2 text-center text-[10px] text-muted" role="status">
                {error ?? HAND_TRACKING_STATUS_LABEL[status]}
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
