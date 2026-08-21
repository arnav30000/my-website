"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { ProjectItem } from "@/data/resume";
import { cn } from "@/lib/utils";

/**
 * Real product screenshots for a project, browsable one at a time with a
 * filmstrip of thumbnails. Mirrors ProjectArchitectureModal's a11y pattern:
 * focus trapped and returned on close, Escape and outside-click dismiss,
 * body scroll locked while open.
 *
 * Defaults to the site's dark chrome, but most real product screenshots are
 * light-themed UI — a light-chrome toggle removes the dark/bright contrast
 * jump so the captions and screenshot content both stay easy to read.
 */
export function ProjectScreenshotsModal({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightChrome, setLightChrome] = useState(false);

  useEffect(() => {
    if (!project) return;
    setActiveIndex(0);
  }, [project]);

  useEffect(() => {
    if (!project) return;

    previouslyFocused.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused.current?.focus();
    };
  }, [project, onClose]);

  const shots = project?.screenshots ?? [];
  const active = shots[activeIndex];

  return (
    <AnimatePresence>
      {project && active && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-void/80 px-4 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} screenshots`}
        >
          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            className={cn(
              "max-h-[85vh] w-full max-w-4xl overflow-y-auto rounded-2xl p-6 sm:p-8 transition-colors",
              lightChrome
                ? "border border-black/10 bg-[#fafaf8] text-neutral-900 shadow-2xl shadow-black/30"
                : "glass glow-border"
            )}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p
                  className={cn(
                    "mono text-[11px] uppercase tracking-[0.2em]",
                    lightChrome ? "text-teal-700" : "text-neon-cyan"
                  )}
                >
                  Screenshots
                </p>
                <h3 className={cn("mt-1 text-xl font-bold", lightChrome && "text-neutral-900")}>
                  {project.title}
                </h3>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  onClick={() => setLightChrome((v) => !v)}
                  className={cn(
                    "focus-ring rounded-lg border px-3 py-1 text-xs font-medium transition-colors",
                    lightChrome
                      ? "border-black/10 text-neutral-500 hover:text-neutral-900"
                      : "border-line text-muted hover:text-ink"
                  )}
                  aria-pressed={lightChrome}
                >
                  {lightChrome ? "Dark view" : "Light view"}
                </button>
                <button
                  ref={closeBtnRef}
                  onClick={onClose}
                  className={cn(
                    "focus-ring rounded-lg border px-3 py-1 text-sm transition-colors",
                    lightChrome
                      ? "border-black/10 text-neutral-500 hover:text-neutral-900"
                      : "border-line text-muted hover:text-ink"
                  )}
                  aria-label="Close screenshots"
                >
                  ✕
                </button>
              </div>
            </div>

            <motion.div
              key={active.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.25 }}
              className={cn(
                "relative aspect-[16/9] w-full overflow-hidden rounded-xl border",
                lightChrome ? "border-black/10 bg-neutral-100" : "border-line bg-white/[0.02]"
              )}
            >
              <Image
                src={active.src}
                alt={active.title}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                quality={70}
                className="object-contain"
              />
            </motion.div>
            <p className={cn("mono mt-3 text-xs", lightChrome ? "text-neutral-500" : "text-muted")}>
              {active.title}
            </p>

            {shots.length > 1 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {shots.map((shot, i) => (
                  <button
                    key={shot.id}
                    onClick={() => setActiveIndex(i)}
                    aria-current={i === activeIndex}
                    aria-label={shot.title}
                    className={cn(
                      "focus-ring relative h-14 w-24 shrink-0 overflow-hidden rounded-lg border transition-colors",
                      i === activeIndex
                        ? lightChrome
                          ? "border-teal-600"
                          : "border-neon-cyan/70"
                        : lightChrome
                          ? "border-black/10 hover:border-teal-600/50"
                          : "border-line hover:border-neon-cyan/40"
                    )}
                  >
                    <Image
                      src={shot.src}
                      alt=""
                      fill
                      sizes="96px"
                      quality={50}
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
