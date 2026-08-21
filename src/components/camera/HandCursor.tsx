"use client";

import { forwardRef } from "react";

/**
 * The on-screen stand-in for the mouse while Camera Mode is active. Position
 * and the fist/open visual state are both driven imperatively by
 * useHandTracking via direct style/class mutation on this element, not
 * props — see the hook for why (60fps updates would otherwise re-render
 * the whole tree).
 */
export const HandCursor = forwardRef<HTMLDivElement>(function HandCursor(_props, ref) {
  return (
    <div ref={ref} className="hand-cursor" aria-hidden>
      <span className="hand-cursor__ring" />
      <span className="hand-cursor__dot" />
    </div>
  );
});
