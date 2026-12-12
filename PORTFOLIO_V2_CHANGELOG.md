# Portfolio V2 review notes

## Release scope · 12 December 2026

The redesign lives on `feature/portfolio-v2` in `arnav30000/my-website`. The baseline is `cf89d6781fc04a11f7e761c66857f5b6b223a9e4`. Both `backup/portfolio-v1` and `portfolio-v1-original` were pushed and their remote hashes checked. Vercel’s GitHub integration reports the feature build in the Preview environment. Team deployment protection directs anonymous requests to Vercel sign-in. The production alias continued serving V1 during verification. [Deployment history](https://github.com/arnav30000/my-website/deployments) · [All V2 commits](https://github.com/arnav30000/my-website/compare/portfolio-v1-original...feature/portfolio-v2) · [Recovery](RESTORE_V1.md)

## What shipped

- **Fold study / 001.** Eighty procedural paper sections form a chartreuse loop. The photograph-like cover and construction drawing use the same geometry. A fine pointer reveals the underlying drawing through a loupe; touch and keyboard visitors can open the full cut and move its boundary. The still is 76,418 bytes. The optional drawing loads on demand.
- **Four linked studies.** HARI, LastingWords, ELDTCertify and Duniya have real product captures, public links, contribution notes and selectable engineering steps. Opening HARI’s evidence drawer exposes two public exhibits. The remaining project archive includes Watch the Forest, Species Identifier, MarketPulse and the Star Wars Canvas game.
- **The Lab.** Fold press changes the curvature and spacing of the sculpture. Digital Genome projects V1’s twin helix, with controls for phase and radius. Both compute new geometry on input and load their instrument code when opened.
- **Professional and personal work.** The two internships, UCC degree, scholarship, CTF results and CV are accessible alongside nine photographs and four drone films. The contact sheet supports keyboard inspection. Services point to examples and an optional project brief.
- **Browsing.** Sticky navigation includes Services and CV. A searchable quick index supports Ctrl/Cmd+K, arrow keys and Escape. Native scrolling, direct URLs, reduced-motion endpoints and HTML-rendered project content provide the main reading path. A bespoke missing-page illustration in type leads back to the work.
- **Contact.** Direct email and a validated, copyable email draft need no server-side environment variables. The visitor sends the actual message from their mail app. The portfolio stores no leads and adds no analytics.

## Project evidence and limits

HARI’s public entry screen, keycard graphic and project documentation supported the briefing, progress, validation, feedback and certificate description. The review stayed within the public opening of the game for captures. Its source stays private.

Watch the Forest’s main branch contained the starter. Other branches contained gameplay and development playtests. A public Reddit release could not be confirmed, so the archive describes its development status. LastingWords is the product branding and `lastwords` the public repository slug. The former Species Identifier demo returned 404. The Duniya and ELDTCertify studies distinguish Arnav’s internship contributions from the teams’ broader products. No application usage metrics were supplied.

The current résumé and portfolio are the evidence for professional dates. Reconfirm the open-ended Duniya role when updating the CV. The identity uses the sculpture and Arnav’s original photography; no verified portrait was needed. The visual and accessible names of the photo and film controls were reviewed. All tested project, GitHub and film links returned HTTP 200. LinkedIn blocked automated access with HTTP 999, so its CV-sourced profile URL remains a manual check.

## Browser review and refinements

1. The first 1440px cover left an empty band ahead of selected work. Tightened the cover, revised name spacing and reduced the next section’s top padding. Mobile gets a separate two-row masthead at small widths. CV, destinations and quick search remain visible.
2. Added a sweep to explain the drawing reveal, then checked immediate dragging, keyboard endpoints, reduced motion and pointer capabilities. Returned focus after closing Lab instruments and tuned small-screen captions, dates and title sizes. Added native same-origin shared-element transitions with ordinary document navigation.
3. The supplied visual references led to HARI’s evidence desk and an explicit client invitation with a direct route into the brief. Contrast and label audits caught two low-contrast details and accessible names that omitted visible wording. Updated those controls and repeated the production-mode audit.

**Design review.** The cut-paper silhouette and its registered section drawing give the cover a recognizable form even without the name. The transition from finished product to inspection recurs in the exhibits and Lab. Ordinary vertical scrolling reaches the complete CV, services and contact path. The photography, films, CTF history and game work are specific to Arnav. Editable records, real routes and the separate recovery refs cover maintenance and preservation.

## Verification

| Check | Result |
| --- | --- |
| Next production build | Completed. Home and all four case studies are prerendered. Home first-load JS is 109 kB for the homepage and 101 kB for case routes. |
| ESLint and TypeScript | `npm run lint` reported no warnings or errors. `npm run typecheck` passed. |
| Vitest | 28 unit tests passed, including draft validation and encoding. |
| Playwright | 20 tests passed across desktop and touch phone profiles on the production build. |
| Automated accessibility | axe-core 4.14.1, WCAG 2.0–2.2 A/AA tags, 14 page/interaction states at two viewport sizes. Zero detected violations across the 28 final scans. Visual contrast over images and assistive-technology behavior still require human judgment. |
| Rendering | Inspected small phone through 1920px. Checked horizontal overflow at 320, 375, 768, 1024 and 1920px and captured 1440×900 and 390×844 screenshots. |
| Interactions | Case entry/exit, history, direct loads, evidence drawer, archive, CV download and PDF signature, Lab instruments, pointer loupe, keyboard focus, email draft/errors, photo viewer, Services deep link and quick index. |
| Fallbacks | Verified reduced motion, basic reading and navigation with JavaScript disabled, and fold controls with WebGL disabled. Desktop/phone capture runs recorded zero page errors, error-level console events or failed HTTP responses. |
| Metadata | Confirmed project-specific titles and social images, canonicals, five sitemap URLs, real 404 responses, preview noindex meta/header and disallow-all preview robots rules. Preview image URLs use the deployment origin when Vercel supplies it. |

### Performance measurements

Single Lighthouse 13.8.0 runs in headless Chrome using the standard mobile simulation and desktop preset. V1 was measured over its public Vercel URL, V2 on the optimized local preview build at `bcece45`. Hosting, cache state and network path differ. These are lab observations. Field Core Web Vitals and real-user INP require traffic data.

| Page / profile | Performance | Accessibility | LCP | Total blocking time | CLS | Transfer |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| V1 live / mobile | 52 | 93 | 3.99 s | 6,542 ms | 0 | 557 KiB |
| V2 local / mobile | 98 | 100 | 2.41 s | 26 ms | 0 | 351 KiB |
| V2 local / desktop | 100 | 100 | 0.53 s | 0 ms | 0.0007 | 351 KiB |

The V1 homepage mounted three canvases in a separate Chrome check. V2’s first frame uses HTML and a pre-rendered image. Geometry changes happen when a visitor opens the Lab and adjusts a control. The browser handles scrolling. V2 adds no production dependencies. The development dependency `@playwright/test` makes the regression suite reproducible. Blender and cwebp are only needed to regenerate the cover art.

## Review milestones

| Commits | Changes |
| --- | --- |
| `4a5824a`, `a395293` | Production baseline, recovery and art direction |
| `8b5fc90`, `004518d` | Editorial framework, masthead and cover refinement |
| `c0a9b14`, `2d296e2`, `dcc1012` | Exhibition, route transitions and evidence desk |
| `8e02c87`, `66ea601`, `d7e56fa` | Professional material, photography, services and inquiry |
| `13853a9`, `175d600` | Sculptural cover, two Lab instruments, navigation and fine-pointer loupe |
| `63b51b6`, `bcece45`, `c647309` | Browser regression coverage, accessibility and preview metadata |
| `568d43e` | Content authoring, locally hosted assets and contact documentation |

Use `git log --oneline portfolio-v1-original..feature/portfolio-v2` for the complete ancestry including review notes. [Content authoring and configuration](README.md) · [Creative exploration](DESIGN_DIRECTION.md)
