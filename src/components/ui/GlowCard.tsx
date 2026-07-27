"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";
import { useIsMobile, usePrefersReducedMotion } from "@/lib/hooks";

interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
  /** Enable cursor-following spotlight + 3D tilt. */
  interactive?: boolean;
  as?: "div" | "article" | "li";
}

/**
 * Glass card with a cursor-following spotlight and subtle 3D tilt.
 * Tilt/spotlight are disabled on mobile and under reduced-motion.
 */
export function GlowCard({
  children,
  className,
  interactive = true,
  as = "div",
}: GlowCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();
  const reduced = usePrefersReducedMotion();
  const active = interactive && !isMobile && !reduced;
  const Tag = as as any;

  const handleMove = (e: React.MouseEvent) => {
    if (!active || !ref.current) return;
    const el = ref.current;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
    el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * 6}deg) rotateY(${
      (px - 0.5) * 6
    }deg)`;
  };

  const reset = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <Tag
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className={cn(
        "glass relative overflow-hidden rounded-2xl transition-transform duration-200 will-change-transform",
        className
      )}
      style={{ transformStyle: "preserve-3d" }}
    >
      {active && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(360px circle at var(--mx,50%) var(--my,50%), rgba(91,140,255,0.16), transparent 60%)",
          }}
        />
      )}
      {children}
    </Tag>
  );
}
