# Arnav Bhushan · Portfolio V2

An editorial portfolio built around an original chartreuse paper sculpture. The cover, project descriptions, professional history, CV, contact details and case studies are rendered as HTML. Interactive drawing controls, the quick index and photography viewer enhance those pages in the browser.

## Run locally

Use Node 22 LTS and npm with the committed lockfile.

```sh
npm ci
npm run dev
```

The default address is [localhost:3000](http://localhost:3000). To exercise a deployment build:

```sh
npm run lint
npm test
npm run build
npm run typecheck
npx playwright install chromium
npm run test:e2e
npm run start
```

The browser tests start the production build on port 3139. Set `E2E_BASE_URL` to exercise another running instance. Browser binaries are development tools and download separately. `@playwright/test` is the sole V2 package addition and is a dev dependency. The app uses the existing Next.js App Router, React, and TypeScript stack. Font files are self-hosted Latin subsets of DM Sans, Instrument Serif and IBM Plex Mono, with their SIL licenses in `public/type`.

## Add a project

1. Add a record in `src/data/work.ts`. Use `workProjects` for a featured case or `archiveProjects` for an expandable archive entry. The array order controls the exhibition and next-project sequence.
2. For a featured project, choose a stable, lowercase slug, write the product summary and your own contribution, then record one concrete engineering decision. Fill in the technology list, publicly shareable inspection nodes and verified links. Only use status or outcome claims you can substantiate.
3. Put a permitted, privacy-reviewed product capture in `public/work/`, with its dimensions and meaningful alt text. Include a public application URL or repository where available. Style a special exhibition cover in `src/components/v2/Work.tsx` and its CSS module when the subject calls for one.
4. Run the build. The project route, title, canonical URL, social image, sitemap entry and next-project link follow the record. Open `/work/your-slug`, check the real links and inspect the mobile crop.

## Update the portfolio

| Content | Location |
| --- | --- |
| Education, experience, CTF results, skills, contact details | `src/data/resume.ts` |
| CV | Replace `public/resume.pdf` with the approved public PDF |
| Personal photography and drone films | `src/data/interests.ts`, `public/photos/`, and the alt text and featured indices in `src/components/v2/ContactSheet.tsx` |
| Services and project inquiry | `src/components/v2/People.tsx`, `Inquiry.tsx`, `inquiryData.ts` |
| Home composition and type | `src/app/page.tsx`, `src/app/globals.css` and the section CSS modules in `src/components/v2/` |
| Sculptural cover, its geometry and Lab | `src/components/v2/FoldStudy.tsx`, `Lab.tsx`, `src/lib/v2/` |
| Share image | `public/portfolio-cover.jpg` (1200 × 630, taken from the rendered cover) |

The cover still and its technical drawing share the same mesh definition. The checked-in WebP serves immediately. The optional offline rebuild in `scripts/render-fold.py` uses Blender, Node and cwebp. Visitors and Vercel builds only need the compiled assets. The Lab’s Digital Genome uses V1’s helix sampler; the full V1 scene is available from the backup tag.

## Contact and configuration

Direct email, the optional project brief and the downloadable CV work without an account or server configuration. The brief validates the input and prepares an encoded email with a subject and body. The visitor reviews and sends it in their mail application. A copyable version and the destination address are available if a mail handler is unavailable. Form edits stay in component memory. No server receives the form, no email provider is configured and no submission is recorded by the website.

The canonical default is `https://arnavbhushan.vercel.app`. Set `NEXT_PUBLIC_SITE_URL` only if the actual production domain changes. Vercel sets `VERCEL_ENV=preview` on preview builds. This emits a noindex meta directive, disallow-all robots rules and an X-Robots-Tag header. Set `PORTFOLIO_PREVIEW=1` at **build time** to exercise this locally. No keys are required.

## Editing and recovery

Make V2 changes on `feature/portfolio-v2`. Use the separate preview for review. [Design decisions](DESIGN_DIRECTION.md), [release and verification notes](PORTFOLIO_V2_CHANGELOG.md) and [V1 recovery instructions](RESTORE_V1.md) accompany the implementation.
