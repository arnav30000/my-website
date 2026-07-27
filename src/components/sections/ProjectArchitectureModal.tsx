"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { ProjectItem } from "@/data/resume";

/**
 * Animated architecture diagram modal: Frontend → Backend → Database/API →
 * Deployment. Nodes are drawn from each project's `architecture` array in
 * resume.ts. Fully accessible: focus is trapped and returned on close,
 * Escape and outside-click both dismiss, and body scroll is locked while open.
 */
export function ProjectArchitectureModal({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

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

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-void/80 px-4 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} architecture`}
        >
          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            className="glass glow-border max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-2xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="mono text-[11px] uppercase tracking-[0.2em] text-neon-cyan">
                  Architecture View
                </p>
                <h3 className="mt-1 text-xl font-bold">{project.title}</h3>
              </div>
              <button
                ref={closeBtnRef}
                onClick={onClose}
                className="focus-ring rounded-lg border border-line px-3 py-1 text-sm text-muted hover:text-ink"
                aria-label="Close architecture view"
              >
                ✕
              </button>
            </div>

            <div className="flex flex-col gap-3 lg:flex-row lg:items-stretch">
              {project.architecture.map((node, i) => (
                <div key={node.label} className="flex flex-1 items-stretch gap-3">
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.12 }}
                    className="glass flex w-full flex-col rounded-xl p-4"
                  >
                    <span className="mono mb-2 text-[10px] uppercase tracking-[0.18em] text-neon-violet">
                      {node.label}
                    </span>
                    <span className="text-sm text-ink">{node.detail}</span>
                  </motion.div>
                  {i < project.architecture.length - 1 && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.12 + 0.08 }}
                      className="hidden items-center text-neon-cyan lg:flex"
                      aria-hidden
                    >
                      →
                    </motion.div>
                  )}
                </div>
              ))}
            </div>

            <p className="mono mt-6 text-[11px] text-muted">
              Diagram reflects the project&apos;s documented stack from{" "}
              <span className="text-ink">src/data/resume.ts</span>.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
