"use client";

import { usePrefersReducedMotion } from "@/lib/hooks";

/** Small "focus lock" icon + label, used to head each Beyond Code sub-block. */
export function FocusLockHeader({ label }: { label: string }) {
  const reduced = usePrefersReducedMotion();

  return (
    <div className="mb-6 flex items-center gap-4">
      <div className="relative h-10 w-10 shrink-0">
        <span className="absolute inset-0 rounded-full border border-neon-cyan/50" />
        <span
          className="absolute inset-1 rounded-full border border-dashed border-neon-cyan/30"
          style={{ animation: reduced ? undefined : "spin-slow 14s linear infinite" }}
        />
        <span className="absolute inset-[34%] rounded-full bg-neon-cyan/70" />
      </div>
      <div>
        <h3 className="text-lg font-bold">{label}</h3>
        <p className="mono text-xs text-neon-cyan">FOCUS LOCKED</p>
      </div>
    </div>
  );
}
