# Developer Universe — Arnav Bhushan

A premium, futuristic personal portfolio built as a "mission-control" dashboard
for SWE internship applications. Dark, glassmorphic, neon, with smooth scroll,
3D-feel particle field, command palette, mode toggle, interactive terminal, and
a creative "Beyond Code" layer.

**Stack:** Next.js 14 (App Router) · React 18 · TypeScript · Tailwind CSS ·
Framer Motion · Lenis smooth scroll · custom Canvas particle field
(no heavy 3D dependency, so it stays fast).

---

## 1. Run it locally

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

Other scripts:

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # eslint
```

> Requires Node 18.18+ (Node 20+ recommended).

---

## 2. Replace the resume PDF

The download buttons serve **`public/resume.pdf`**.

- Replace `public/resume.pdf` with your latest resume (keep the same filename),
  **or**
- change the `resumePdf` path in `src/data/resume.ts` if you use a different name.

> NOTE: the current `public/resume.pdf` was seeded from your existing
> `Arnav_Bhushan_UCC_SWE_Intern.pdf`. Swap it for whichever version you want
> recruiters to download. **TODO: confirm / replace `public/resume.pdf`.**

---

## 3. Edit professional content (resume)

Everything professional lives in **`src/data/resume.ts`** — the single source of
truth. Nothing is hardcoded in components. Edit there to update:

- `profile` — name, title, tagline, summary
- `social` — email, phone, LinkedIn, **GitHub (TODO: add link)**, resume path
- `education`, `experience`, `projects`, `skillCategories`
- `resumeIntelligence` — the parsed "Resume Intelligence" panel
- project `links.demo` / `links.repo` — **TODO: add demo/repo links**

Search the file for `TODO:` to find every placeholder.

---

## 4. Edit personal / creative content (interests)

All personal content lives in **`src/data/interests.ts`**.

> No `interests.md` was provided at build time, so the creative copy is neutral
> and marked with `TODO:`. The interest **areas** (photography, basketball,
> drone/travel, creative identity) come from your brief. Replace the `TODO:`
> strings with real details so nothing reads as invented.

- `photography.photos` — titles + camera metadata; add real images to
  `public/photos/` and set each `src` (e.g. `/photos/01.jpg`)
- `basketball.traits` — the court-vision traits
- `flightPath.stops` — drone/travel map pins (place + note + map position)
- `creativeIdentity` — interest → SWE-quality cards

---

## 5. Deploy on Vercel

1. Push this folder to a GitHub repo.
2. Go to <https://vercel.com/new> and import the repo.
3. Framework preset auto-detects **Next.js** — no config needed.
4. Click **Deploy**. Done.

Or via CLI:

```bash
npm i -g vercel
vercel          # preview deploy
vercel --prod   # production deploy
```

---

## Project structure

```
src/
  app/                      # Next.js App Router (layout, page, globals.css)
  components/
    sections/               # one file per page section
    ui/                     # MagneticButton, GlowCard, AnimatedSection, …
    3d/                     # ParticleField (canvas), OrbitalCore
    Navbar, BootSequence, CommandPalette, ModeToggle, MiniTerminal,
    FloatingResumeCard, Footer, UniverseApp (orchestrator)
  data/
    resume.ts               # ← professional source of truth
    interests.ts            # ← personal source of truth
  lib/                      # hooks, smooth scroll, mode context, sections registry
public/
  resume.pdf                # downloadable resume
  photos/                   # your photography (placeholder)
```

## Performance & accessibility

- Particle field + custom cursor are **disabled on mobile** and under
  `prefers-reduced-motion`.
- Heavy canvas component is **lazy-loaded** (`next/dynamic`, client-only).
- Boot sequence shows **once per session** and is skipped under reduced motion.
- Full keyboard support: command palette (⌘K / Ctrl+K), mode toggle, nav, terminal.
- Semantic HTML, focus-visible rings, ARIA labels, good contrast.

## Where to find TODOs

```bash
grep -rn "TODO" src public
```
