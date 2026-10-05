"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { scrollToSection } from "@/lib/SmoothScroll";
import { social } from "@/data/resume";

interface Line {
  text: string;
  tone: "in" | "out" | "err";
}

const HELP = [
  "Available commands:",
  "  help       show this list",
  "  about      jump to about",
  "  projects   jump to projects",
  "  hackathons jump to hackathons & CTFs",
  "  skills     jump to skills",
  "  resume     download resume",
  "  beyond     jump to beyond code",
  "  contact    jump to contact",
  "  clear      clear the screen",
];

/**
 * Tasteful interactive mini-terminal. Commands navigate/reveal sections so it's
 * useful, not a gimmick. Fully keyboard-driven.
 */
export function MiniTerminal() {
  const [history, setHistory] = useState<Line[]>([
    { text: "Type 'help' to begin.", tone: "out" },
  ]);
  const [value, setValue] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  const print = (lines: Line[]) =>
    setHistory((h) => {
      const next = [...h, ...lines];
      requestAnimationFrame(() => endRef.current?.scrollIntoView({ block: "end" }));
      return next;
    });

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    const echo: Line = { text: `$ ${raw}`, tone: "in" };

    const navigate = (id: string, label: string) => {
      print([echo, { text: `→ opening ${label}…`, tone: "out" }]);
      scrollToSection(id);
    };

    switch (cmd) {
      case "help":
        print([echo, ...HELP.map((t) => ({ text: t, tone: "out" as const }))]);
        break;
      case "clear":
        setHistory([]);
        break;
      case "about":
      case "open about":
        navigate("about", "about");
        break;
      case "projects":
      case "open projects":
        navigate("projects", "projects");
        break;
      case "skills":
      case "open skills":
        navigate("skills", "skills");
        break;
      case "hackathons":
      case "ctf":
      case "open hackathons":
        navigate("hackathons", "hackathons & CTFs");
        break;
      case "resume":
      case "open resume":
        print([echo, { text: "→ downloading resume.pdf…", tone: "out" }]);
        window.open(social.resumePdf, "_blank", "noopener");
        break;
      case "beyond":
      case "open beyond":
      case "open beyond-code":
        navigate("beyond", "beyond code");
        break;
      case "contact":
      case "open contact":
        navigate("contact", "contact");
        break;
      default:
        print([echo, { text: `command not found: ${cmd}. try 'help'.`, tone: "err" }]);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass glow-border mx-auto w-full max-w-2xl rounded-2xl p-4"
    >
      <div className="mb-3 flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-neon-magenta/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-neon-cyan/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-neon-lime/70" />
        <span className="mono ml-2 text-[11px] text-muted">arnav@universe · interactive</span>
      </div>

      <div className="mono max-h-44 space-y-1 overflow-y-auto text-xs">
        {history.map((line, i) => (
          <div
            key={i}
            className={
              line.tone === "in"
                ? "text-ink"
                : line.tone === "err"
                ? "text-neon-magenta"
                : "text-neon-lime/90"
            }
          >
            {line.text}
          </div>
        ))}
        <div ref={endRef} />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          run(value);
          setValue("");
        }}
        className="mono mt-2 flex items-center gap-2 border-t border-line pt-2 text-xs"
      >
        <span className="text-neon-cyan">$</span>
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="type a command…"
          aria-label="Terminal command input"
          className="w-full bg-transparent text-ink outline-none placeholder:text-muted"
          autoComplete="off"
          spellCheck={false}
        />
      </form>
    </motion.div>
  );
}
