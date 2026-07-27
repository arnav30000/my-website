"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SECTIONS } from "@/lib/sections";
import { scrollToSection } from "@/lib/SmoothScroll";
import { social } from "@/data/resume";
import { cn } from "@/lib/utils";

interface Command {
  id: string;
  label: string;
  hint: string;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Cmd/Ctrl+K command palette. Fully keyboard-accessible: arrow keys to move,
 * Enter to run, Esc to close. Focus is trapped to the input.
 */
export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const commands = useMemo<Command[]>(() => {
    const nav: Command[] = SECTIONS.map((s) => ({
      id: `nav-${s.id}`,
      label: s.label,
      hint: "Jump to section",
      run: () => scrollToSection(s.id),
    }));
    const external: Command[] = [
      {
        id: "ext-linkedin",
        label: "LinkedIn",
        hint: "Open profile",
        run: () => window.open(social.linkedin, "_blank", "noopener"),
      },
      {
        id: "ext-resume",
        label: "Download Resume",
        hint: "PDF",
        run: () => window.open(social.resumePdf, "_blank", "noopener"),
      },
      {
        id: "ext-email",
        label: "Email Arnav",
        hint: social.email,
        run: () => (window.location.href = `mailto:${social.email}`),
      },
    ];
    return [...nav, ...external];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => setIndex(0), [query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      // focus after the open animation begins
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  const runAt = (i: number) => {
    const cmd = filtered[i];
    if (!cmd) return;
    cmd.run();
    onClose();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      runAt(index);
    } else if (e.key === "Escape") {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-start justify-center bg-void/70 px-4 pt-[12vh] backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ y: -16, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -16, opacity: 0, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 32 }}
            className="glass glow-border w-full max-w-xl overflow-hidden rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-line px-4 py-3">
              <span className="mono text-xs text-neon-cyan">⌘</span>
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Type a command or search…"
                className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted"
                aria-label="Search commands"
                aria-controls="cmd-list"
                aria-activedescendant={filtered[index]?.id}
              />
              <kbd className="mono rounded border border-line px-1.5 py-0.5 text-[10px] text-muted">
                ESC
              </kbd>
            </div>
            <ul id="cmd-list" ref={listRef} role="listbox" className="max-h-72 overflow-y-auto p-2">
              {filtered.length === 0 && (
                <li className="px-3 py-6 text-center text-sm text-muted">No matches.</li>
              )}
              {filtered.map((c, i) => (
                <li key={c.id} id={c.id} role="option" aria-selected={i === index}>
                  <button
                    onMouseEnter={() => setIndex(i)}
                    onClick={() => runAt(i)}
                    className={cn(
                      "flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors",
                      i === index ? "bg-white/[0.08] text-ink" : "text-muted hover:text-ink"
                    )}
                  >
                    <span className="font-medium">{c.label}</span>
                    <span className="mono text-[11px] text-muted">{c.hint}</span>
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
