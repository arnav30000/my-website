"use client";

import { AnimatePresence, motion } from "framer-motion";
import { social } from "@/data/resume";
import { useActiveSection, useScrollProgress } from "@/lib/hooks";
import { SECTIONS } from "@/lib/sections";

const IDS = SECTIONS.map((s) => s.id);

const ACTIONS = [
  {
    key: "resume",
    label: "Download résumé",
    href: social.resumePdf,
    download: true,
    icon: (
      <path
        d="M12 4v10m0 0-4-4m4 4 4-4M5 18h14"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    ),
  },
  {
    key: "email",
    label: "Email Arnav",
    href: `mailto:${social.email}`,
    icon: (
      <path
        d="M4 6h16v12H4V6Zm0 0 8 7 8-7"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    ),
  },
  {
    key: "linkedin",
    label: "Arnav on LinkedIn",
    href: social.linkedin,
    icon: (
      <text x="12" y="16.5" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">
        in
      </text>
    ),
  },
] as const;

/**
 * A minimal vertical action rail — replaces the old bottom-right dashboard
 * panel. Desktop only, appears once the user has scrolled past the hero,
 * hidden again once Contact (which has its own CTAs) is reached.
 */
export function ActionRail() {
  const active = useActiveSection(IDS);
  const progress = useScrollProgress();
  const show = progress > 0.06 && active !== "contact";

  return (
    <AnimatePresence>
      {show && (
        <motion.nav
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 12 }}
          aria-label="Quick actions"
          className="glass fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-1 rounded-full p-1.5 lg:flex"
        >
          {ACTIONS.map((action) => {
            const external = action.href.startsWith("http") || action.href.startsWith("mailto");
            return (
              <a
                key={action.key}
                href={action.href}
                download={"download" in action ? action.download : undefined}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                aria-label={action.label}
                title={action.label}
                className="focus-ring group relative flex h-10 w-10 items-center justify-center rounded-full text-muted transition-colors hover:text-neon-cyan"
              >
                <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]">
                  {action.icon}
                </svg>
              </a>
            );
          })}
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
