"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/hooks";

const LINES = [
  "Initialising digital genome",
  "Loading systems",
  "Mapping experience",
  "Compiling projects",
  "Open to SWE internships",
];

const STEP_MS = 220;

/**
 * Brief loading sequence while fonts and the 3D scene initialise. Shows once
 * per session, skips instantly under reduced motion, and never blocks the
 * page indefinitely — it self-terminates even if nothing else calls back.
 */
export function LoadingScreen({ onDone }: { onDone: () => void }) {
  const reduced = usePrefersReducedMotion();
  const [step, setStep] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const seen = typeof window !== "undefined" && sessionStorage.getItem("genome-boot-seen");
    if (seen || reduced) {
      setVisible(false);
      onDone();
      return;
    }

    let i = 0;
    const interval = setInterval(() => {
      i += 1;
      setStep(i);
      if (i >= LINES.length) {
        clearInterval(interval);
        setTimeout(() => {
          sessionStorage.setItem("genome-boot-seen", "1");
          setVisible(false);
          onDone();
        }, 380);
      }
    }, STEP_MS);

    // Hard safety valve — never let the loader outlive the page.
    const failsafe = setTimeout(() => {
      clearInterval(interval);
      sessionStorage.setItem("genome-boot-seen", "1");
      setVisible(false);
      onDone();
    }, STEP_MS * LINES.length + 2500);

    return () => {
      clearInterval(interval);
      clearTimeout(failsafe);
    };
  }, [reduced, onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          exit={{ opacity: 0, filter: "blur(8px)" }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-void"
          role="status"
          aria-live="polite"
        >
          <div className="absolute inset-0 bg-grid-faint bg-[size:48px_48px] opacity-30" />
          <div className="relative w-full max-w-md px-8">
            <div className="mono mb-6 flex items-center justify-between text-xs text-muted">
              <span>DIGITAL_GENOME</span>
              <span>ARNAV_BHUSHAN</span>
            </div>
            <ul className="space-y-2.5">
              {LINES.map((line, i) => {
                const done = i < step;
                const current = i === step - 1;
                return (
                  <motion.li
                    key={line}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: i < step ? 1 : 0.25, x: 0 }}
                    className="mono flex items-center gap-3 text-sm"
                  >
                    <span
                      className={
                        done ? "text-neon-lime" : current ? "text-neon-cyan" : "text-muted"
                      }
                    >
                      {done ? "✓" : current ? "▸" : "·"}
                    </span>
                    <span className={done ? "text-ink" : "text-muted"}>{line}</span>
                  </motion.li>
                );
              })}
            </ul>
            <div className="mt-8 h-1 overflow-hidden rounded-full bg-white/[0.06]">
              <motion.div
                className="h-full bg-neon-gradient"
                initial={{ width: "0%" }}
                animate={{ width: `${(step / LINES.length) * 100}%` }}
                transition={{ ease: "easeOut" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
