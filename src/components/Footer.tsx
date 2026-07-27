"use client";

import { profile, social } from "@/data/resume";
import { scrollToSection } from "@/lib/SmoothScroll";
import { NAV_SECTIONS } from "@/lib/sections";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <p className="text-lg font-bold">{profile.name}</p>
          <p className="mt-1 text-sm text-muted">{profile.title} · {profile.location}</p>
          <p className="mono mt-4 text-xs text-muted">
            The Digital Genome · built with Next.js, Three.js &amp; GSAP
          </p>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 gap-y-2 sm:grid-cols-3">
          {NAV_SECTIONS.map((s) => (
            <button
              key={s.id}
              onClick={() => scrollToSection(s.id)}
              className="focus-ring text-left text-sm text-muted hover:text-ink"
            >
              {s.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-line px-5 py-6 text-xs text-muted sm:flex-row sm:px-8">
        <span>© {year} {profile.name}. All rights reserved.</span>
        <div className="flex gap-4">
          <a href={`mailto:${social.email}`} className="focus-ring hover:text-ink">
            Email
          </a>
          <a href={social.linkedin} target="_blank" rel="noopener noreferrer" className="focus-ring hover:text-ink">
            LinkedIn
          </a>
          {social.github && (
            <a href={social.github} target="_blank" rel="noopener noreferrer" className="focus-ring hover:text-ink">
              GitHub
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
