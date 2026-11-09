# 6. Technical debt and migration plan

The rule: **remove obsolete internals, protect user-facing contracts.** No compatibility layer for the previous design.

## 1. What counts as a contract

| Protect | Can be destroyed |
|---|---|
| Public URLs, or a 301 to the new URL | Class names |
| Content: posts, project write-ups, resume facts | Component wrappers |
| SEO equity: titles, descriptions, inbound links | CSS selectors |
| Accessibility behaviour | Design tokens |
| Working integrations: GitHub, LinkedIn, email, Cloudflare | Compatibility shims |
| Accurate metadata | Abandoned assets, duplicate images |
| Data integrity | Build-time downloads |

## 2. Delete

### Components (all 41 files removed or replaced; 29 unreachable, about 2,710 lines of dead code)

| Path | Reason |
|---|---|
| `src/components/SEO.astro` | Replaced by `Seo.astro`, a single source for canonical, OG and JSON-LD |
| `src/components/Navbar.astro` | Unreachable. Uses a dead `cyber-*` palette. Replaced by `SiteHeader` |
| `src/components/Footer.astro` | Unreachable. Homepage footer is inline. Replaced by `SiteFooter` |
| `src/components/ThemeSwitcher.astro` | Unreachable. Site is single-theme |
| `src/components/EasterEggs.astro`, `HiddenEasterEggs.astro` | Unreachable novelty |
| `src/components/SocialShareButtons.astro` | Unreachable share widget, no share intent |
| `src/components/cells/*` (11 files) | Old dashboard layout, unreachable |
| `src/components/sections/*` (4 files) | Old page sections, unreachable |
| `src/components/skills/*` (2 files) | Old skills grid, unreachable |
| `src/components/education/*` (1 file) | Unreachable |
| `src/components/professional-experience/*` (2 files) | Unreachable |
| `src/components/ui/SearchFilter.astro` | Unreachable; filtering only on the old projects page |
| `src/components/ui/ScrollReveal.astro` | Unreachable |
| `src/components/ui/EducationSection.astro` | Unreachable |
| `src/components/ui/BootSequence.astro` | Blocks first paint for about 2.6s. Removed from homepage |
| `src/components/ui/SplitFlap.astro` | Decorative, duplicates the H1 for screen readers, adds JS and layout shift |
| `src/components/ui/KernelLog.astro` | Fetches GitHub events client-side, adds a third-party dependency and a failure state for no commercial gain |
| `src/components/ui/CommandPalette.astro` | Unnecessary with five nav links. Adds JS and a focus-management burden |
| `src/components/ui/DiagnosticGrid.astro`, `ProjectCardHero.astro`, `ProjectCard.astro` | Replaced by `WorkGrid` and `WorkCard` |
| `src/components/ui/StackSection.astro`, `ExperienceSection.astro` | Homepage sections removed from the new IA |
| `src/components/ui/BackToTop.astro`, `ScrollProgressBar.astro` | Decoration |
| `src/data/heroData.ts` | Typing strings and "fun facts" for removed components |
| `src/styles/tokens.ts` | Second colour system, unused |
| `src/utils/colorMapping.js` and test | Only used by deleted components |
| `src/utils/githubActivity.js` and test | Only used by `KernelLog`. Keep the formatting helpers only if the activity feed survives, which it should not |

Keep `src/utils/seo.js` only if it is rewritten. It currently returns titles and descriptions for the old pages.

### CSS

| Target | Action |
|---|---|
| 414 `cyber-*` class references | Delete with their pages |
| 23 `brutal-*` references | Delete |
| 5 `badge-*` references in project data | Replace with `Tag` |
| `resume-*` classes | Replace with shared components |
| `.signal-btn`, `.signal-glow-*`, `.signal-grid-bg`, `.scan-line`, `.committed-*`, `.surface-*`, `.animate-reveal*`, `.hero-line`, `.scroll-reveal`, `.parallax-*` | Delete from `src/index.css` |
| 46 local classes in `src/index.css` | Keep only base resets, prose, and utilities that cannot be expressed in Tailwind |

Target: `src/index.css` under 120 lines, plus `components.css` under 150.

### Dependencies

| Package | Action | Reason |
|---|---|---|
| `react`, `react-dom` | Remove | Zero React islands |
| `@astrojs/react`, `@vitejs/plugin-react` | Remove | Builds a 144 KB client bundle that no page loads |
| `@types/react`, `@types/react-dom` | Remove | No React |
| `swiper` | Remove | Unused, and has a critical prototype-pollution advisory |
| `daisyui` | Remove | Not configured, not used |
| `@astrojs/tailwind` | Remove | Replaced by `@tailwindcss/vite` in Tailwind v4 |
| `postcss`, `autoprefixer`, `postcss.config.js` | Remove | Tailwind v4 handles this |
| `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh` | Remove | No React |
| `@nuasite/agent-summary` | Remove from the build | Rewrites tracked `AGENTS.md` on every build with unstable ordering. Run as a manual script if still wanted |
| `@astrojs/check`, `typescript` | Keep | Type checking |
| `astro` | Upgrade 5.15.7 to 7.4.7 | Critical XSS advisory fixed in 7.4.7 |
| `@astrojs/mdx` | Upgrade to 8.1.3 | Matches Astro 7 |
| `@astrojs/sitemap` | Add 3.7.4 | Missing sitemap |
| `astro-icon`, `@iconify-json/mdi` | Evaluate | Only a handful of icons are needed. Prefer inline SVG components and drop both |
| `sharp` | Upgrade via Astro 7 | High-severity libvips CVEs |
| `tailwindcss` | Upgrade to 4.3.5 | CSS-first tokens, one build step |

After removal: 3 runtime dependencies (Astro, MDX, sitemap) plus Tailwind. Current: 10 runtime and 15 dev.

### Assets

| Action | Detail |
|---|---|
| Delete `public/images/` | Three stray duplicates, all 404 for referenced names |
| Delete `public/assets/images/` | 18 duplicates of `src/assets/images/` |
| Delete `src/assets/images/axion.png`, `aldi.png`, `aometry.png`, `stjohns.jpg` | 1.7 MB of logos not needed on the new site. Keep only images used in About or resume |
| Remove `scripts/ensure-data-files.cjs` and the `predev`/`prebuild` hooks | Build-time download from a third-party site is a reproducibility and supply-chain risk |
| Move all content images into `src/assets/` | Enables Astro `<Image>` with AVIF/WebP and dimensions |
| Add missing images | Headshot, Transport Inequality Engine cover, PoliCRM cover, and one cover per case study |

### Page-level removals

- `/secret/` page and content.
- 10 low-relevance project entries from `src/data/projects.ts` / `projects.json`.
- AdSense script, meta tag and `ads.txt` if present.
- GA4 script.
- Google Fonts `@import`.

## 3. Replace

| Current | Replacement | Interface |
|---|---|---|
| `BaseLayout.astro` | `BaseLayout.astro` rebuilt | `title`, `description`, `image`, `canonical`, `noindex`, `schema` |
| `SEO.astro` | `Seo.astro` | Single source for title, description, canonical, OG, Twitter, JSON-LD |
| Three inline navs | `SiteHeader.astro` | `currentPath` |
| Inline footer | `SiteFooter.astro` | none |
| `signal-btn` | `Button.astro` | `href`, `variant`, `size`, `icon` |
| Inline tag spans | `Tag.astro` | `label` |
| `ProjectCard` | `WorkCard.astro` | `work` object, `featured` |
| `DiagnosticGrid` | `WorkGrid.astro` | `items`, `columns` |
| New | `SectionHeader.astro` | `eyebrow`, `title`, `href`, `linkLabel` |
| New | `CaseSummary.astro` | `role`, `timeline`, `stack`, `status`, `repo`, `live` |
| New | `Terminal.astro` | `title`, `lines` |
| New | `ContactForm.astro` | `endpoint` |
| New | `AvailabilityBadge.astro` | `state` |
| New | `Breadcrumbs.astro` | `items` |
| New | `JsonLd.astro` | `data` |
| `src/data/projects.ts` + GitHub loader | `src/content/work/*.mdx` collection | Typed frontmatter |
| `index.css` + tokens | `tokens.css` + `components.css` | CSS custom properties and `@theme` |

### Component boundaries

Fifteen components, each a deep module: small props surface, all markup and styling inside.

| Component | Props | Notes |
|---|---|---|
| `BaseLayout` | 6 optional props | Renders head, header, main slot, footer. No page-specific logic |
| `Seo` | `title`, `description`, `image`, `canonical`, `type`, `noindex`, `schema[]` | Emits canonical, OG, Twitter, one JSON-LD graph |
| `SiteHeader` | `currentPath` | Desktop links plus mobile dialog |
| `SiteFooter` | none | Static |
| `SectionHeader` | `eyebrow?`, `title`, `href?`, `linkLabel?` | No intro paragraph |
| `WorkCard` | `work`, `featured?` | Handles missing image with typographic cover |
| `WorkGrid` | `items`, `featuredFirst?` | |
| `CaseSummary` | 6 fields | Sticky wrapper is page-level |
| `Button` | `href?`, `variant`, `size`, `type?` | Renders `<a>` or `<button>` |
| `Tag` | `label` | |
| `Terminal` | `title`, `lines[]` | Text, not image |
| `AvailabilityBadge` | `state` | Text plus colour |
| `ContactForm` | `endpoint` | Progressive enhancement: works without JS |
| `Breadcrumbs` | `items[]` | Emits `BreadcrumbList` |
| `Prose` | none | Wraps MDX, applies typographic rules |

Anything that does not fit these boundaries is a page, not a component.

## 4. Retain

- Astro, static output, file-based routing.
- MDX content collections for writing and case studies.
- `src/content/architecture` and both ADRs, with ADR-001 corrected or marked superseded.
- `src/data/experience.json`, `education.json`, `skills.json` as data sources for About and Resume, after copy review.
- `src/pages/resume.astro` layout intent, rebuilt on new tokens.
- Error page concept.
- Blog content files.
- GitHub, LinkedIn and email links.
- Cloudflare hosting.

## 5. Component strategy evaluation

| Option | Pros | Cons | Verdict |
|---|---|---|---|
| **Astro components + Tailwind v4 tokens** | Zero runtime JS, smallest output, native to the framework, simple mental model | No prebuilt accessible primitives; interactive widgets need hand-written JS | **Adopt** |
| Tailwind with a clean token system only | Same as above | Insufficient on its own for repeated structures | Part of the adopted option |
| Selective React islands | Useful for genuinely stateful UI | Adds a runtime, hydration cost, a second mental model | **Not now.** No component currently needs it. Revisit only for an interactive case-study demo |
| shadcn/ui | Good accessible primitives, familiar API | Requires React, Radix, `class-variance-authority`, a component registry and a React island boundary for every use | **Reject.** It would migrate the app to React to adopt a design system for four interactive elements that native HTML handles |
| Web components | Framework-agnostic, scoped | Extra tooling, weaker SSR story in Astro | Reject |

Interactive elements and their implementation:

| Element | Implementation | Why |
|---|---|---|
| Mobile menu | `<dialog>` plus 30 lines of JS | Native focus trap, Escape, backdrop |
| Contact form | Standard HTML form, POST to endpoint, progressive enhancement | Works without JS |
| Filter (only if work exceeds 12 items) | Plain links with query params, server-rendered | No client state |
| Code copy button | `<button>` plus `navigator.clipboard` | 10 lines |

No framework is needed for any of these.

## 6. Content model

Replace the dynamic GitHub loader with a deterministic collection. The current loader calls the GitHub API during build, merges repos by name, injects Open Graph images from GitHub, and has a 15-minute cache. It makes builds non-reproducible and adds a failure mode for every project card.

```ts
// src/content.config.ts (sketch)
const work = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/work" }),
  schema: z.object({
    title: z.string(),
    summary: z.string().max(160),
    role: z.string(),
    timeline: z.string(),
    status: z.enum(["live", "development", "open-source", "maintained", "archived"]),
    stack: z.array(z.string()).min(1).max(6),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    repo: z.string().url().optional(),
    live: z.string().url().optional(),
    featured: z.boolean().default(false),
    order: z.number(),
    evidence: z.array(z.string()).default([]),
  }),
});
```

Rules:

- `summary` is the card line and the meta description. One sentence, under 160 characters.
- `cover` is optional. Missing cover renders the typographic card.
- `status` is displayed, not inferred.
- No `date` field used as a sort key. Use explicit `order`.
- `evidence` lists what can be shown: screenshot, code, diagram, methodology, none.

## 7. SEO plumbing

| Item | Implementation |
|---|---|
| Sitemap | `@astrojs/sitemap`, `site: "https://finneh.xyz"` |
| robots.txt | `public/robots.txt` with sitemap reference, allow all except `/thanks/` |
| Canonical | `Astro.url` based, trailing slash normalised, emitted once in `Seo.astro` |
| `og:url` | Same canonical value |
| JSON-LD | One `@graph` per page containing `Person`, `WebSite`, plus page type |
| Trailing slash | `trailingSlash: "always"`, all internal links end with `/` |
| Redirects | `public/_redirects`, one line per rule, tested |
| 404 | Static `404.html`, no canonical, `noindex` |
| Error pages | `noindex` on 403, 500, 503 |
| Titles | Unique, page-specific, under 60 characters where possible |

## 8. Build and dependency hygiene

1. Remove `package-lock.json` from `.gitignore` and commit it.
2. Pin Node version in `.nvmrc` and `engines`.
3. Remove the `predev` and `prebuild` scripts that download assets.
4. Remove `@nuasite/agent-summary` from integrations. If `AGENTS.md` is still wanted, generate it in a manual script.
5. Run `npm audit --omit=dev` in CI and fail on critical.
6. Add `npm run check` (Astro check) and `npm run build` to CI.
7. Add a link checker and a redirect test.

## 9. Verification plan

### Before deletion

- Capture the live route list and response codes.
- Capture current titles, descriptions and OG values for every URL.
- Export the current sitemap of URLs from the build output (there is no XML sitemap).
- Save a copy of the current `dist/` as the rollback artefact.

### After each phase

| Check | Tool | Pass condition |
|---|---|---|
| Build | `npm run build` | Zero errors, zero warnings |
| Types | `astro check` | Zero errors |
| Links | `lychee` or a link-check script | No 404, no internal redirect |
| Redirects | `curl -I` against preview | Every rule returns 301 to the correct target |
| Accessibility | axe DevTools plus keyboard pass | No serious or critical issues |
| Lighthouse | Mobile, throttled | Perf ≥ 95, A11y 100, Best practices ≥ 95, SEO 100 |
| CWV | Field data after 28 days | LCP < 2.5s, INP < 200ms, CLS < 0.1 |
| Weight | Build output | HTML < 60 KB, CSS < 25 KB gzip, JS < 20 KB gzip |
| Images | Build output | No 404, all have dimensions, AVIF/WebP |
| Structured data | Rich Results Test | Valid, no duplicate Person |
| Content | Manual | No claim marked `[EVIDENCE REQUIRED]` published |

### Rollback

- All work on a branch with a Cloudflare preview deployment.
- Production switch is a merge to `main`. Cloudflare keeps prior deployments, so rollback is a redeploy of the previous build.
- `_redirects` is versioned, so redirect changes revert with the code.
- No database migrations are involved.
- Keep the pre-migration `dist/` for 30 days.
- Redirects go live in the same deploy as the new routes. Never deploy a redirect before its target exists.

## 10. Risk register

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Losing inbound links from old project URLs | Medium | Medium | 301 every retired project to `/work/`, not 410 |
| Search traffic drops after URL change | Medium | Medium | Keep titles and content, submit new sitemap, monitor GSC daily for two weeks |
| New case studies lack evidence | High | High | Ship four strong cases first, add others only when evidence exists |
| Headshot is not supplied | Medium | High | Interim crop of the real photo. Do not use the mockup portrait |
| Pricing published before approval | Low | High | Copy deck flags it; gate release on written approval |
| Form spam | Medium | Low | Honeypot, time trap, Cloudflare Turnstile if volume appears |
| Astro 7 upgrade breaks MDX or content collections | Medium | Medium | Upgrade on a branch first, verify all 37 pages, then delete dead code |
| Tailwind 4 migration changes visual output | High | Low | The UI is being rebuilt, so migrate tokens and components together |

## 11. Migration order

1. Safety net: lockfile, route capture, rollback artefact.
2. Upgrade Astro and Tailwind, remove unused dependencies, verify a build with no UI change.
3. Delete dead components, CSS and assets. Verify build.
4. Replace the content model for work.
5. Build the new design system and templates.
6. Move content and publish the four case studies.
7. Add SEO plumbing and redirects.
8. Replace analytics, remove ads.
9. Launch and monitor.

Each step ends with a green build and a preview deployment. No step depends on a later step.
