"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_SECTIONS, SECTIONS } from "@/lib/sections";
import { useActiveSection, useScrollProgress } from "@/lib/hooks";
import { scrollToSection } from "@/lib/SmoothScroll";
import { cn } from "@/lib/utils";
import { profile, social } from "@/data/resume";
import type { CameraModeState } from "@/hooks/useCameraMode";
import { CameraModeMenu } from "./camera/CameraModeMenu";

const NAV_IDS = SECTIONS.map((s) => s.id);

interface NavbarProps {
  onOpenPalette: () => void;
  cameraMode: CameraModeState;
}

export function Navbar({ onOpenPalette, cameraMode }: NavbarProps) {
  const active = useActiveSection(NAV_IDS);
  const progress = useScrollProgress();
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = progress > 0.02;

  const go = (id: string) => {
    scrollToSection(id);
    setMenuOpen(false);
  };

  return (
    <>
      {/* top progress bar */}
      <div className="fixed inset-x-0 top-0 z-50 h-0.5 bg-transparent">
        <div
          className="h-full bg-neon-gradient transition-[width] duration-150"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      <header className="fixed inset-x-0 top-0 z-40 flex justify-center px-4 pt-3">
        <nav
          className={cn(
            "flex w-full max-w-6xl items-center justify-between rounded-full border backdrop-blur-2xl transition-[padding,background-color,border-color] duration-300",
            scrolled
              ? "border-white/[0.08] bg-void/70 px-4 py-2"
              : "border-white/[0.05] bg-white/[0.015] px-5 py-2.5"
          )}
        >
          <button
            onClick={() => go("hero")}
            className="focus-ring group flex items-center gap-2 rounded-lg px-1"
            aria-label="Back to top"
          >
            <span className="relative flex h-7 w-7 items-center justify-center rounded-lg bg-neon-gradient bg-[length:200%_auto] text-void animate-border-flow">
              <span className="mono text-xs font-bold">AB</span>
            </span>
            <span className="hidden text-sm font-semibold sm:block lg:hidden xl:block">{profile.name}</span>
          </button>

          {/* desktop links */}
          <ul className="hidden items-center gap-0.5 lg:flex">
            {NAV_SECTIONS.map((s) => (
              <li key={s.id}>
                <button
                  onClick={() => go(s.id)}
                  className={cn(
                    "focus-ring relative flex flex-col items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm transition-colors",
                    active === s.id ? "text-ink" : "text-muted hover:text-ink"
                  )}
                >
                  {s.label}
                  <span className="relative h-1 w-1">
                    {active === s.id && (
                      <motion.span
                        layoutId="nav-active-dot"
                        className="absolute inset-0 rounded-full bg-neon-cyan shadow-[0_0_8px_1px_rgba(47,216,240,0.8)]"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      />
                    )}
                  </span>
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1.5">
            <button
              onClick={onOpenPalette}
              className="focus-ring mono hidden h-8 w-8 items-center justify-center rounded-full text-muted hover:text-ink sm:flex"
              aria-label="Open command palette (Cmd+K)"
              title="Search (Cmd+K)"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4">
                <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.6" fill="none" />
                <path d="M20 20l-4.3-4.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>

            {cameraMode.supported && (
              <CameraModeMenu
                enabled={cameraMode.enabled}
                loading={cameraMode.loading}
                status={cameraMode.status}
                error={cameraMode.error}
                onToggle={cameraMode.toggle}
              />
            )}

            <a
              href={social.resumePdf}
              download
              className="focus-ring hidden items-center rounded-full bg-neon-gradient bg-[length:200%_auto] px-3.5 py-1.5 text-xs font-semibold text-void hover:bg-[position:100%] md:flex"
            >
              Resume
            </a>

            {/* mobile menu toggle */}
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="focus-ring flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] lg:hidden"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              <div className="space-y-1.5">
                <span
                  className={cn(
                    "block h-0.5 w-5 bg-ink transition-transform",
                    menuOpen && "translate-y-2 rotate-45"
                  )}
                />
                <span className={cn("block h-0.5 w-5 bg-ink transition-opacity", menuOpen && "opacity-0")} />
                <span
                  className={cn(
                    "block h-0.5 w-5 bg-ink transition-transform",
                    menuOpen && "-translate-y-2 -rotate-45"
                  )}
                />
              </div>
            </button>
          </div>
        </nav>
      </header>

      {/* mobile menu sheet */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 bg-void/80 backdrop-blur-sm lg:hidden"
            onClick={() => setMenuOpen(false)}
          >
            <motion.ul
              initial={{ y: -16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
              className="glass mx-4 mt-20 grid gap-1 rounded-2xl p-3"
              onClick={(e) => e.stopPropagation()}
            >
              {NAV_SECTIONS.map((s) => (
                <li key={s.id}>
                  <button
                    onClick={() => go(s.id)}
                    className={cn(
                      "focus-ring w-full rounded-xl px-4 py-3 text-left text-base",
                      active === s.id ? "bg-white/[0.07] text-ink" : "text-muted"
                    )}
                  >
                    {s.label}
                  </button>
                </li>
              ))}
              <li className="pt-1">
                <a
                  href={social.resumePdf}
                  download
                  className="focus-ring block rounded-xl bg-neon-gradient bg-[length:200%_auto] px-4 py-3 text-center text-base font-semibold text-void"
                >
                  Resume
                </a>
              </li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
