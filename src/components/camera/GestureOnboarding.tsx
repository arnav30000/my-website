"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { HandTrackingStatus } from "@/hooks/useHandTracking";
import { GESTURE_LEGEND } from "./gestureLegend";

const AUTO_DISMISS_MS = 6000;

interface GestureOnboardingProps {
  status: HandTrackingStatus;
}

/**
 * A brief, dismissible reminder of the gesture legend that appears the
 * moment tracking actually finds a hand — so the instructions show up right
 * when they're useful, not before the camera has even started.
 */
export function GestureOnboarding({ status }: GestureOnboardingProps) {
  const [everTracked, setEverTracked] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (status === "tracking") setEverTracked(true);
  }, [status]);

  useEffect(() => {
    if (!everTracked) return;
    const timeout = window.setTimeout(() => setDismissed(true), AUTO_DISMISS_MS);
    return () => window.clearTimeout(timeout);
  }, [everTracked]);

  const visible = everTracked && !dismissed;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
          className="glass glow-border pointer-events-auto fixed left-1/2 top-20 z-50 hidden w-full max-w-md -translate-x-1/2 rounded-2xl px-5 py-4 lg:block"
          role="status"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-ink">Camera Mode is live</p>
              <p className="mono mt-0.5 text-[11px] text-muted">Your right hand is now the pointer.</p>
            </div>
            <button
              onClick={() => setDismissed(true)}
              className="focus-ring shrink-0 text-muted hover:text-ink"
              aria-label="Dismiss instructions"
            >
              ✕
            </button>
          </div>
          <ul className="mt-3 grid grid-cols-3 gap-2">
            {GESTURE_LEGEND.map((g) => (
              <li key={g.label} className="rounded-xl border border-line bg-white/[0.03] px-2 py-2 text-center">
                <div className="text-lg" aria-hidden>
                  {g.icon}
                </div>
                <div className="mono mt-1 text-[10px] text-neon-cyan">{g.result}</div>
              </li>
            ))}
          </ul>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
