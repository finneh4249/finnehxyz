# Phase 2: Human Systems implementation

Status: implementation complete on the `phase-2/human-systems` branch. **Not deployed to production.** Release approval is a separate gate.

## What changed

The site was rebuilt around one positioning, one offer and evidence-backed work:

- **Identity:** Senior Software Engineer / Forward Deployed Engineer.
- **Offer:** A$150/hour, or a fixed-scope quote based on scope and requirements.
- **Information architecture:** Home, Work, Services, Pricing, About, Writing, Contact. Resume, Architecture and Notes are secondary.
- **Visual direction:** Human Systems. Near-black and deep navy surfaces, purple primary accent, restrained green for live states, Geist and JetBrains Mono self-hosted.
- **Routes:** `/projects/` to `/work/`, `/blog/` to `/writing/`, personal posts to `/notes/`.
- **Retired:** `/secret/`, boot sequence, command palette, GitHub activity widget, AdSense, GA4, the old design systems.

## Stack

| Layer | Implementation |
|---|---|
| Framework | Astro 7.4.7, static output |
| Styling | Tailwind CSS 4.3.5 through `@tailwindcss/vite` |
| Components | Astro-native components derived from shadcn/ui patterns. No React. |
| Tokens | One OKLCH token set in `src/styles/global.css` |
| Content | MDX collections for work, writing and notes; Markdown ADRs |
| Hosting | Cloudflare Pages |
| Server endpoints | Cloudflare Pages Functions in `functions/` |
| Analytics | Cloudflare Web Analytics plus a first-party conversion beacon |
| Search | Google Search Console, sitemap and robots.txt |

Runtime dependencies: `astro`, `@astrojs/mdx`, `@astrojs/rss`, `@astrojs/sitemap`. No React, swiper, daisyUI, PostCSS, Google Fonts, GA4 or AdSense.

## Commands

```bash
npm ci
npm run dev
npm run check        # Astro and TypeScript checks
npm run build        # static build to dist/
npm run preview      # preview the static build
npm run preview:cf   # Cloudflare Pages Functions preview with wrangler
npm run check:links
npm run check:seo
npm run check:redirects
npm run check:visuals  # case study figure and text-alternative check
npm run verify         # check, build, links, SEO, redirects and visuals
npm run assets       # regenerate the OG image and icons
```

The package manager is npm. `package-lock.json` is committed. Node is pinned to 24 in `.nvmrc`, with `engines.node >= 22.23.4`.

## Repository map

```text
src/
  components/        Astro-native UI components
  content/
    work/            8 case studies (MDX)
    writing/         3 engineering notes (MDX)
    notes/           4 personal posts (MDX)
    architecture/    3 decision records (Markdown)
  data/              site constants, services, history
  layouts/           BaseLayout
  pages/             file-based routes
  scripts/           first-party analytics script
  styles/            OKLCH tokens, base styles, prose styles
functions/api/       enquiry endpoint and conversion beacon
public/              fonts, favicons, OG image, robots, redirects, headers
scripts/             asset generation and verification
docs/phase-1/        audit and plan (historical)
docs/phase-2/        implementation record (current)
```

## Architecture decisions

| Record | Decision |
|---|---|
| ADR-001 | Use Astro's image pipeline for local assets, with explicit dimensions and no `onerror` fallbacks. |
| ADR-002 | Static Astro 7, Tailwind 4, no React runtime, one token set, Cloudflare Pages. |
| ADR-003 | Rebuild around one positioning, one offer and evidence-backed case studies. |

The shadcn/ui recommendation was evaluated. The React implementation is not appropriate for a site with no React islands. Component anatomy, variant conventions and accessible states were translated into Astro-native components. Interactive behaviour uses native `<dialog>`, form controls and small progressive-enhancement scripts. Accessibility was verified with axe rather than assumed from the pattern.

## Content and evidence

- 8 work pages: Transport Inequality Engine, Signal, Engage, Horizon, Zetto, PoliCRM, Underground CRM, Aometry.
- 3 engineering notes and 4 personal notes.
- 3 architecture decision records.
- No testimonial is published.
- No synthetic portrait is used. The genuine owner-supplied 1312 × 1199 photograph is used for the hero, About page and social card.
- Integration status is explicit: Signal 2.0 to Engage is planned; Horizon to Signal and Engage is in development; Underground CRM operational integrations are not claimed as complete.

The Signal, Engage and Horizon case studies were written after inspecting their sibling source repositories, not from public homepages. The audit distinguishes Meat Grinder, Signal 1.x and Signal 2.0; records Engage's revision binding, ballot uniqueness and branch eligibility; and records Horizon's Wagtail contract, Astro frontend and draft preview boundary. See [evidence-audit.md](./evidence-audit.md) for file paths, commits, test runs and limits.

Every case study has project-specific visual explanation, not a copy of Signal's diagrams. The shared components are `CaseFigure`, `FlowDiagram`, `ComparisonGrid`, `LayerStack` and `StateTrack`; Signal keeps its editorial visual layer. The page-by-page audit and acceptance gate are in [case-study-visuals.md](./case-study-visuals.md).

## Supporting documents

| Document | Purpose |
|---|---|
| [evidence-audit.md](./evidence-audit.md) | Source-backed project evidence, test runs and claim limits |
| [case-study-visuals.md](./case-study-visuals.md) | Visual system audit, shared components and acceptance gate |
| [verification.md](./verification.md) | Build, accessibility, Lighthouse, endpoint and source-test results |
| [configuration.md](./configuration.md) | Deployment, secrets, analytics and Search Console setup |
| [approvals.md](./approvals.md) | GST, headshot, testimonial and release gates |

## Removed and replaced

| Removed | Replacement |
|---|---|
| 41 old components, including 29 unreachable | 21 Astro-native components |
| `cyber-*`, `brutal-*`, `badge-*`, `resume-*`, `signal-*` classes | Tailwind utilities and one token set |
| `tailwind.config.js`, `postcss.config.js`, `@astrojs/tailwind` | `@tailwindcss/vite` and CSS-first tokens |
| React, React DOM, Astro React, Vite React plugin, React types | No React runtime |
| swiper, daisyUI, astro-icon, iconify, ESLint React plugins | Removed |
| `@nuasite/agent-summary` | Removed; `AGENTS.md` is maintained manually |
| GitHub API project loader | Local MDX work collection |
| `scripts/ensure-data-files.cjs` | No build-time network download |
| Duplicate image trees and logos | Only the headshot and two real public screenshots |
| GA4, AdSense, Google Fonts import | Cloudflare Web Analytics and self-hosted fonts |
| Boot sequence, command palette, kernel log, split flap, parallax, scan line | Removed |
| `/secret/` | 301 to `/about/` |

## Redirects

`public/_redirects` contains 64 rules. Specific rules precede splats. The checker verifies every rule target exists in the build and every baseline route is either present or redirected. See [verification.md](./verification.md).

Key mappings:

| Old | New |
|---|---|
| `/projects/` and retained project pages | `/work/` and `/work/<slug>/` |
| `/blog/` and engineering posts | `/writing/` and `/writing/<slug>/` |
| Personal posts | `/notes/<slug>/` |
| SPARC project pages | `/writing/i-wrote-3000-lines-of-prompts/` |
| `/projects/finnehxyz-portfolio/` | `/about/` |
| `/secret/` | `/about/` |
| Retired projects | `/work/` |

## Configuration

The contact form reports success only after a configured mail provider accepts the message. See [configuration.md](./configuration.md) for the required secrets, Cloudflare Web Analytics, Search Console and optional Turnstile setup.

## Known limitations

- **GST claim:** A$150/hour is published without an inclusive or exclusive GST statement. GST treatment is confirmed in the written quote. This remains gated on owner verification.
- **Headshot:** the owner-supplied `me.png` is genuine, 1312 × 1199 and matches the palette. A larger studio original is optional, not a release blocker.
- **Engage, Horizon and Underground CRM:** repositories are private. The pages describe architecture and boundaries rather than republishing code or member data.
- **No public repository for PoliCRM:** the page describes the system without member data or quantified funding outcomes.
- **No measured performance or uptime metrics** are claimed for Signal, Horizon, Engage or Underground CRM.
- **Signal 1.x test status is not uniform across branches.** The 1.x repository has 147 test files. A run on the current Signal 2.0 editorial branch produced 820 passing test cases and 89 failing entries. This is recorded in the evidence audit and is not a claim that the live 1.x release is broken.
- **No testimonial** is published.
- **Contact delivery** is not configured in this repository. Without `RESEND_API_KEY`, `ENQUIRY_TO` and `ENQUIRY_FROM`, the endpoint returns 503 and the form shows the direct email fallback.
- **Production deployment** has not happened. A preview build is available from the branch.

## Approval gates still open

| Item | Status |
|---|---|
| GST registration and invoicing verification | Pending; GST-inclusive wording unpublished |
| Headshot | Resolved; genuine owner-supplied `me.png` used |
| Stewart testimonial | Pending; not published |
| Engage, Horizon and Underground evidence detail | Private repositories; claims limited to what was inspected |
| Production deployment | Not approved; separate release authorisation required |
