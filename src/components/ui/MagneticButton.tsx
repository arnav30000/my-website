"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useIsMobile, usePrefersReducedMotion } from "@/lib/hooks";

type Variant = "primary" | "ghost" | "outline";

interface MagneticButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  download?: boolean;
  variant?: Variant;
  className?: string;
  ariaLabel?: string;
}

const VARIANTS: Record<Variant, string> = {
  primary:
    "text-void bg-neon-gradient bg-[length:200%_auto] hover:bg-[position:100%] shadow-glow",
  ghost: "text-ink bg-white/[0.04] hover:bg-white/[0.08] border border-line",
  outline: "text-ink border border-neon-blue/40 hover:border-neon-cyan/70 bg-transparent",
};

/**
 * Magnetic button — content is gently pulled toward the cursor on desktop.
 * Disabled on mobile and under reduced-motion. Renders as <a> when href is set.
 */
export function MagneticButton({
  children,
  onClick,
  href,
  download,
  variant = "primary",
  className,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const isMobile = useIsMobile();
  const reduced = usePrefersReducedMotion();
  const magnetic = !isMobile && !reduced;

  const handleMove = (e: React.MouseEvent) => {
    if (!magnetic || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    setPos({ x: x * 0.3, y: y * 0.3 });
  };

  const reset = () => setPos({ x: 0, y: 0 });

  const classes = cn(
    "group relative inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors focus-ring",
    VARIANTS[variant],
    className
  );

  const inner = (
    <motion.span
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 200, damping: 15, mass: 0.4 }}
      className="inline-flex items-center gap-2"
    >
      {children}
    </motion.span>
  );

  if (href) {
    const external = href.startsWith("http") || href.startsWith("mailto") || href.startsWith("tel");
    return (
      <a
        href={href}
        download={download}
        aria-label={ariaLabel}
        target={external && !download ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={classes}
        onClick={onClick}
      >
        {inner}
      </a>
    );
  }

  return (
    <button type="button" aria-label={ariaLabel} className={classes} onClick={onClick}>
      {inner}
    </button>
  );
}
