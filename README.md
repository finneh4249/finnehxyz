# finneh.xyz

Personal site for Ethan Cornwill: case studies, services, pricing and writing. Built with Astro and deployed as a static site on Cloudflare Pages, with two small Pages Functions for enquiries and conversion events.

Status: Phase 2 implementation and the Phase 2.1 visual refinement are complete on `phase-2/human-systems`. Production is not deployed. See [`docs/phase-2/README.md`](./docs/phase-2/README.md) and [`docs/phase-2.1/README.md`](./docs/phase-2.1/README.md).

## Stack

- Astro 7, static output
- Tailwind CSS 4 through `@tailwindcss/vite`
- Astro-native components derived from shadcn/ui patterns. No React runtime.
- One OKLCH token set in `src/styles/global.css`
- MDX content collections for work, writing and notes
- Self-hosted Geist and JetBrains Mono
- Cloudflare Pages and Pages Functions
- Cloudflare Web Analytics plus a first-party conversion beacon

## Quick start

```bash
npm ci
npm run dev
```

Open `http://localhost:4321`.

## Commands

```bash
npm run dev              # local development
npm run build            # static build to dist/
npm run preview          # preview the static build
npm run preview:cf       # Pages Functions preview with wrangler
npm run check            # Astro and TypeScript checks
npm run check:links      # internal link and asset check
npm run check:seo        # H1, canonical, metadata and JSON-LD check
npm run check:redirects  # redirect targets and baseline route check
npm run check:visuals    # case study figure and text-alternative check
npm run verify           # all of the above
npm run assets           # regenerate OG image and icons
```

Node is pinned to 24 in `.nvmrc`, with `engines.node >= 22.23.4`. The package manager is npm and `package-lock.json` is committed.

## Structure

```text
src/
  components/       Astro-native UI components
  content/
    work/           8 case studies
    writing/        3 engineering notes
    notes/          4 personal posts
    architecture/   3 decision records
  data/             site constants, services, history
  layouts/          BaseLayout
  pages/            file-based routes
  scripts/          first-party analytics
  styles/           OKLCH tokens, base styles, prose
functions/api/      enquiry endpoint and conversion beacon
public/             fonts, icons, OG image, robots, redirects, headers
scripts/            asset generation and verification
```

## Content

- Case studies live in `src/content/work/*.mdx`. The frontmatter schema is in `src/content.config.ts`.
- Engineering notes live in `src/content/writing/`. Personal notes live in `src/content/notes/`.
- Architecture decision records live in `src/content/architecture/` and are rendered at `/architecture/`.
- Project images are local assets imported through Astro's image pipeline. Missing images render a deliberate typographic cover, never a fabricated screenshot.

## Configuration

The contact form needs `RESEND_API_KEY`, `ENQUIRY_TO` and `ENQUIRY_FROM`. Without them it returns 503 and the site shows the direct email fallback. Turnstile, Cloudflare Web Analytics and Search Console are documented in [`docs/phase-2/configuration.md`](./docs/phase-2/configuration.md).

## Documentation

| Document | Purpose |
|---|---|
| [`docs/phase-1/`](./docs/phase-1/README.md) | Audit, information architecture, positioning, copy, design system and migration plan |
| [`docs/phase-2/README.md`](./docs/phase-2/README.md) | Implementation summary and architecture decisions |
| [`docs/phase-2/evidence-audit.md`](./docs/phase-2/evidence-audit.md) | Source-backed project evidence and claim limits |
| [`docs/phase-2/case-study-visuals.md`](./docs/phase-2/case-study-visuals.md) | Visual system audit and acceptance gate |
| [`docs/phase-2/verification.md`](./docs/phase-2/verification.md) | Build, accessibility, Lighthouse, endpoint and source-test results |
| [`docs/phase-2/configuration.md`](./docs/phase-2/configuration.md) | Deployment, secrets and analytics setup |
| [`docs/phase-2/approvals.md`](./docs/phase-2/approvals.md) | GST, headshot, testimonial and release gates |

## License

See [LICENSE](./LICENSE).
