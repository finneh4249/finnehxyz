# 1. Current-state audit

Evidence gathered on 2026-11-09 from the repository at `c6d392d`, a clean local build (`npm run build`, 37 pages), and the live site over HTTPS. No traffic, conversion or ranking figures are included because none were available. Those are listed as unknowns in [Analytics](./07-analytics-plan.md).

## Executive summary

The site looks like a systems terminal and behaves like a personal archive. It has strong visual craft in places, but it does not sell engineering work.

The commercial failure is structural, not cosmetic:

- No services page, no pricing, no contact form, no contact link in navigation.
- The only enquiry path is a Cloudflare-obfuscated email link in the footer.
- The homepage shows 12 projects, a GitHub activity log, a skills grid and a full career timeline. A buyer has to assemble the offer themselves.
- Every project image is broken in production, so the strongest evidence renders as empty boxes.
- Search fundamentals are absent: no sitemap, no robots file, no canonical tags, duplicate structured data, three H1s.

The technical debt is substantial but concentrated. 29 of 41 Astro components (66% of component lines) are unreachable from any page. Two abandoned design systems are still referenced by live pages. The framework choice (Astro) is still correct.

## 1. Route inventory

37 HTML pages are built: 1 home, 18 project pages, 8 writing pages, 3 architecture pages, 1 resume, 1 secret page and 4 error pages.

Legend for recommendation: **Keep** (retain intent, rebuild), **Improve**, **Merge**, **Move**, **Retire**.

### Core routes

| URL | Purpose today | Audience | Quality | SEO notes | Recommendation | Destination |
|---|---|---|---|---|---|---|
| `/` | Identity montage: name, 3-line slogan, 12 projects, career timeline, skills, GitHub feed | Everyone | Visual impact high; commercial clarity low. No offer, no contact CTA. 3 H1s, 124 KB HTML | Title and description say "Technical Lead & AI Developer", unrelated to the visible hero. Duplicate JSON-LD. No canonical | Improve | `/` rebuilt |
| `/projects/` | Grid of 18 projects with search and tag filters | Peers, recruiters | Broad but flat. Mixes 2026 production tools with 2012 Visual Basic experiments at equal weight | Client-side filter markup, no indexable categories. 4-column grid at 1400px+ | Move and improve | `/work/` |
| `/projects/<slug>/` (18) | Project detail: hero image, description, tech tags, prev/next | Peers, recruiters | Uneven. Some are strong technical write-ups (Transport Inequality Engine), others are two paragraphs with superlatives | Several images 404. `og:url` always points to the homepage. No canonical. Descriptions are reused as meta | Merge and move | `/work/<slug>/` for 4 retained; 4 new case studies |
| `/resume/` | Full career history, skills, education, 6 projects | Hiring managers | Dense, print-friendly, honest on operations roles. Uses another dead palette (`resume-*`) | No canonical. Title "Resume — Ethan Cornwill". Not linked from the homepage except the top nav | Keep and improve | `/resume/` |
| `/blog/` | 7 posts under the heading "Dispatch" | Engineering peers | 2 of 7 posts are commercial engineering content. Rest are personal, political or health writing | No canonical, no Article schema, no author page, `tags: ""` on every post | Move and split | `/writing/` plus `/notes/` |
| `/blog/<slug>/` (7) | Long-form posts | Peers | One strong technical post (3,000 lines of prompts, 3,972 words). Two political/transport advocacy posts, one weight-loss post | No canonical, no Article schema, no updated date shown, no related links | Move | `/writing/<slug>/` for engineering; `/notes/<slug>/` for personal |
| `/architecture/` | ADR index | Engineers, hiring managers | Strong idea, weak execution. Emoji H1, neo-brutalist classes from a dead design system (`bg-cyber-blue`, `shadow-brutal-xl`, `dark:` variants) | Orphaned: not linked from any page. 3 pages indexed but unreachable | Improve | `/writing/architecture/` or `/architecture/` rebuilt and linked from About |
| `/architecture/adr-001-image-optimization/` | Claims Astro `<Image>` migration | Engineers | Decision is not implemented in production. References `src/components/sections/Hero.astro`, which does not exist. All live images are raw `<img>` with 404 paths | Published inaccuracy undermines the credibility it is meant to build | Improve or mark superseded | Rebuild |
| `/architecture/adr-002-tech-stack-evolution/` | HTML to React to Astro history | Engineers | Useful evidence of judgement. Reads as a genuine decision record | Same styling problem | Keep | Portfolio of ADRs, rebuilt |
| `/secret/` | Easter egg and sales pitch hybrid ("Why You Should Hire Me") | Curious visitors | Uses a third dead palette (`bg-base-100`, `brutal-card`, `text-cyber-yellow`). Duplicates the hiring argument in a less controlled voice | Indexable, orphaned, no canonical | Retire (or noindex) | 301 to `/` |
| `/403/`, `/503/` | Styled error pages | All | Consistent with current visual system | Return 200 because they are static routes | Keep | Keep |
| `/404` | Not-found page | All | Good visual treatment. Returns 404 correctly | No canonical (acceptable) | Keep | Keep |
| `/500` | Error page | All | Same | Static 200 route, not wired to a real 500 handler | Keep as static | Keep |

### Project page assessment (18 existing, plus 4 required by the brief)

| Project | Built | Assessment | Recommendation |
|---|---|---|---|
| Transport Inequality Engine | 2026 | Strongest asset. Real methodology, live public tool, Rust pipeline, privacy architecture, reproducibility. Two long case-study fields already written | Case study: `/work/transport-inequality-engine/` |
| Zetto | 2025 | Strong AI systems evidence: WebSocket audio, latency budget, KV mastery tracking, weekly calibration. Claims need verification | Case study: `/work/zetto/` |
| PoliCRM | 2024 | Strong delivery-under-deadline story. Political context needs careful framing; no member data | Case study: `/work/policrm/` |
| FinnehSpoof | 2025 | Vivid story but credibility risk: "zero lines written manually", "120+ iterations in 6 hours", "55 AI personas". Reads as marketing, not engineering | Case study only if rewritten with verifiable detail; otherwise secondary card |
| Signal | Not in repo | Required by the brief. No content exists | New case study, evidence required |
| Engage | Not in repo | Required by the brief. No content exists | New case study, evidence required |
| Horizon | Not in repo | Required by the brief. No content exists | New case study, evidence required |
| Underground CRM | Not in repo | Required by the brief, minor maintainer framing. No content exists | New case study, evidence required |
| Aometry | 2021 to 2024 | Real open-source traction (46 stars, contributors). Brief says the TypeScript rebuild was mainly for learning; current copy implies architecture leadership | Case study or secondary card, reframed honestly |
| SPARC Framework | 2024 | Interesting but unverifiable performance claims ("2 days to 4 hours", "zero manual boilerplate"). Currently a featured project | Merge with SPARC-Engine into one AI workflow note |
| SPARC-Engine | 2024 | Thin. Duplicates SPARC | Merge |
| Nexus | 2024 | Commercial-ish product, but incomplete evidence | Secondary card or retire |
| MunchRun | 2020 | Old. "Three-way real-time sync" claim unverified | Retire or archive |
| Merry Berry Acai | 2025 | Real client-shaped work, no client testimonial | Secondary card if screenshots exist |
| F1 Results Tracker | 2024 | Small CLI. Not commercially relevant | Retire |
| WeatherWise | 2024 | Hackathon app | Retire |
| OpenNewPOS6 | 2024 | Educational recreation of McDonald's POS. Interesting to insiders, confusing to buyers | Retire or move to `/notes/` |
| PokerBo | 2024 | Browser game. Shows vanilla JS, not senior systems work | Retire |
| City Loopers | 2024 | Minecraft server. Community project | Retire |
| EdgeBrowser | 2012 | Visual Basic experiment. Actively harms the seniority signal when listed beside production systems | Retire |
| stop-slop | 2024 | Small skill. Low commercial relevance | Retire |
| finneh.xyz (Portfolio) | 2025 | Meta project. Not evidence of client work | Retire from work; mention in colophon |

## 2. Information architecture and navigation

Current navigation exists in three incompatible forms:

1. **Homepage:** custom top bar with Resume, Blog, Terminal.
2. **`Navbar.astro`:** a floating dock with Home, Projects, About, Experience, Skills, Blog, Contact. Unreachable from any page and styled with a dead palette.
3. **Inner pages:** a duplicated top bar per page (projects, blog, resume), each with different links.

Consequences:

- No single source of truth for navigation.
- Services, pricing and contact are unreachable from navigation.
- `/architecture/` and `/secret/` are orphaned.
- The homepage's "About" and "Contact" anchors exist only as section ids, not as pages.
- Anchor-based navigation breaks on inner pages because the anchors do not exist there.

Internal linking is thin. Project pages link only to the previous and next project. Blog posts do not link to services, case studies or contact. Nothing links to pricing because it does not exist.

## 3. Commercial journey

### Prospective client

| Stage | Current experience | Gap |
|---|---|---|
| Discover | Lands on a terminal slogan: "BUILDING HARDENED INFRASTRUCTURE" | No statement of what is sold or who it is for |
| Understand services | Scrolls past 12 projects and a skills grid | No services section, no engagement models |
| Inspect work | Opens a project; sees a broken hero image and tech tags | Evidence is visual and technical, not outcome-shaped |
| Understand pricing | Nothing | No rate, no quoting model, no minimum |
| Enquire | Footer email link, Cloudflare-obfuscated | No form, no response expectation, no qualification |

### Hiring manager

| Stage | Current experience | Gap |
|---|---|---|
| Discover | "Systems Architect" and "Stealth Founder" | Titles do not map to open roles |
| Understand seniority | Career timeline mixes retail operations with engineering | No separation of engineering evidence from operations history |
| Inspect evidence | Project pages, blog, resume | Strong material buried; no Architecture Decision Record linked |
| Contact | Same footer link | No "open to roles" page or clear availability |

The same page tries to serve both audiences and ends up serving neither. The fix is one positioning with two explicit next steps, not two websites.

## 4. Content and messaging

**Three identities.** Metadata: "Technical Lead & AI Developer". Hero: "Systems Architect // Lead AI Operations". Footer: "Systems Architect · Stealth Founder". Resume: "Technical Lead · AI Systems · Operations". Approved positioning: "Senior Software Engineer / Forward Deployed Engineer".

**Titles overstate formal roles.** `experience.json` lists "Founder & Principal Engineer" at Axion Ventures (the owner's own studio) and "Systems Architect (Open Source)" at Aometry. The brief prohibits claiming a Principal Engineer position that has not been held. Recommend "Founder, Axion Ventures" and "Maintainer, Aometry".

**Claims without evidence.** Examples in current copy:

- "99.9% uptime across 100+ McDonald's POS sites" (operations role, not engineering ownership; no measurement shown).
- "120+ iterations in 6 hours", "zero lines written manually".
- "Cuts scaffolding from 2 days to 4 hours" with no method or sample.
- "46 GitHub stars, zero promotion" (verifiable, keep).
- "13 years managing systems where downtime isn't an error code, it's a riot" (rhetoric, not a claim).

**Duplication.** The hiring argument appears on the homepage, the footer, `/secret/` and `/resume/` in four different voices.

**Tone.** Aggressive and jokey ("shipping systems that don't crack under load", "the tools ship faster than your senior team"). It narrows the audience to people who enjoy the bit. Founders and hiring managers usually do not.

## 5. SEO findings

| Severity | Finding | Evidence |
|---|---|---|
| Critical | No `robots.txt` | `https://finneh.xyz/robots.txt` returns 404 |
| Critical | No XML sitemap | `/sitemap.xml` and `/sitemap-index.xml` return 404; no sitemap integration installed |
| Critical | No canonical tags on any page | `SEO.astro` has no `<link rel="canonical">` |
| Critical | `og:url` is hardcoded to the homepage on every page | Verified on `/projects/zetto/` |
| High | Duplicate structured data | 2 × Person and 2 × WebSite JSON-LD per page, emitted by both `BaseLayout` and `SEO` |
| High | Three H1s on the homepage | "BUILDING", "HARDENED", "INFRASTRUCTURE." are three separate `<h1>` elements |
| High | Every internal project link omits the trailing slash, causing a 308 on each click | `/projects/aometry` redirects to `/projects/aometry/`; 18 project links plus blog and nav links |
| High | Missing images | `/images/me.jpeg` (favicon and OG image), `/images/tie-map.png`, `/images/policrm.png` all 404 |
| Medium | Titles are inconsistent and mostly name-first | "Projects \| Ethan Cornwill", "Blog \| AI Engineering & Prompt Architecture \| Ethan Cornwill", "Resume — Ethan Cornwill" |
| Medium | Meta description is generic marketing on most pages | "Bridging operational leadership and software engineering to build scalable, intelligent systems" |
| Medium | `meta keywords` still present | Legacy signal, ignored by Google |
| Medium | Orphaned pages | `/architecture/`, `/secret/` not linked; ADRs have no internal links |
| Medium | Blog posts have no Article schema, author, tags or canonical | `tags: []` in every post |
| Low | Error routes `/403/` and `/503/` return 200 | Static routes, not wired to edge behaviour |
| Low | No `lang` region. `lang="en"` is acceptable for a Melbourne business but `en-AU` is more precise | `BaseLayout` |

Search visibility is unmeasured. No Search Console verification file exists in the repository, and no ranking or impression data was available. Do not assume the site ranks for anything.

## 6. Technical audit

### Build and dependencies

| Finding | Detail |
|---|---|
| Build passes | `npm run build` completes in 3.66 s, 37 pages |
| One build warning | `[astro-icon] Failed to load icons from "src/icons"` |
| Build mutates a tracked file | `@nuasite/agent-summary` rewrites `AGENTS.md` on every build, with unstable ordering, producing dirty diffs |
| No lockfile | `package-lock.json` is listed in `.gitignore`. Builds are not reproducible |
| 8 vulnerabilities | 2 critical (Astro XSS advisory; swiper prototype pollution), 3 high (sharp/libvips CVEs, zod memory exhaustion), 3 low |
| Unused runtime dependencies | `react`, `react-dom`, `@astrojs/react`, `@vitejs/plugin-react`, `@types/react`, `@types/react-dom`, `swiper`, `daisyui` |
| Unused config | `daisyUI` is a devDependency but not in `tailwind.config.js` plugins |
| Astro version | 5.15.7 pinned by range; current is 7.4.7. The critical advisory is fixed in 7.4.7 |
| Tailwind version | 3.3.5 with `@astrojs/tailwind`. Current is 4.3.5, which uses `@tailwindcss/vite` |
| Build-time network dependency | `scripts/ensure-data-files.cjs` downloads `axionventures.com.au/images/axion-logo.png` on every dev/build if missing, then copies it into `src/` and `public/` |
| Output weight | Homepage HTML 124 KB (24 KB gzip), CSS 56 KB (9.5 KB gzip), unused React client bundle 144 KB (46 KB gzip) |

### Styling architecture

Three generations of design tokens coexist:

1. `tailwind.config.js`: "signal" industrial orange palette (current pages).
2. `src/styles/tokens.ts`: an unused pink/blue "daisyUI" palette.
3. `src/index.css`: a second copy of the same signal palette as CSS custom properties, plus 46 local classes.

Live pages also reference classes that no longer exist in the build:

- `cyber-*` (414 occurrences across pages and components)
- `badge-*` (5 occurrences in project data, rendered by `ProjectCard`)
- `brutal-*` / `shadow-brutal-*` (23 occurrences)
- `resume-*` (resume page)
- `bg-base-100`, `text-cyber-yellow`, `text-signal-green`

These render as unstyled markup. `/architecture/`, `/secret/` and `Navbar.astro` are visibly broken.

### Component architecture

| Metric | Value |
|---|---|
| Astro components | 41 |
| Reachable from a page or layout | 12 |
| Unreachable | 29 |
| Component lines | 4,078 total, 1,368 reachable (34%) |
| React islands | 0 |

Unreachable components include `Navbar`, `Footer`, `ThemeSwitcher`, `EasterEggs`, `HiddenEasterEggs`, `SocialShareButtons`, all 11 `cells/*`, all `sections/*`, `skills/*`, `education/*`, `professional-experience/*`, `SearchFilter`, `ScrollReveal`, `EducationSection`. Four of them still import `astro:assets`.

`Footer.astro` is unreachable, yet the homepage footer is hand-written inline. `Navbar.astro` is unreachable, yet each page hand-writes its own nav. This is the direct cost of the compatibility approach: three copies of the same UI, none shared.

### Assets

| Finding | Detail |
|---|---|
| Duplicated images | The same 18 images exist in `src/assets/images/` and `public/assets/images/`; 3 more in `public/images/`. Total 3.6 MB public, 2.2 MB source |
| Largest asset | `axion.png` at 1.0 MB, present three times (3.0 MB total) |
| Missing assets | Every `/images/*.png` referenced by `projects.ts` is absent from `public/` and returns 404 |
| Headshot | `ethan.jpg` (109 KB) exists but is not referenced by any live page. It is also a different person from the mockup portrait |
| Formats | Raw `<img>` with no `srcset`, no dimensions, no AVIF/WebP conversion in production |
| `alt` text | Present on all 13 homepage images, but generic (project title) |
| Layout shift | No `width`/`height` on images, so CLS is unconstrained |

### Performance

No trustworthy production Core Web Vitals data was available. Local Lighthouse runs in `.lighthouseci/` cover only error pages from November 2025 and are not a baseline for the homepage. They do show the pattern: performance 39 to 72, CLS up to 1.053, console 404 errors, unused CSS and JS, and third-party cost.

Structural causes visible in the source:

- First-visit full-screen boot overlay for about 2.6 seconds, which blocks the page.
- Google Fonts loaded via CSS `@import` with 12 weights across 3 families.
- GA4 plus AdSense loaded on every page.
- 16 script tags on the homepage.
- Continuous animations: scan line, glows, parallax on mouse move, split-flap.
- 124 KB HTML, no streaming benefit.

### Accessibility

| Finding | Detail |
|---|---|
| Heading structure | Three H1s on the homepage. H4 used for project titles in places |
| Motion | `prefers-reduced-motion` is handled for reveals, but the boot overlay, scan line and parallax still run |
| Focus | Mixed. Some links use `focus-visible:ring`, most have no visible focus style |
| Contrast | Not measured. Several surfaces use `text-signal-black/60` on saturated orange, which is likely below 4.5:1 |
| Keyboard | Command palette and mobile menu have no focus trap or escape handling evidence |
| Images | Alt text exists; decorative glows are correctly `aria-hidden` |
| Landmarks | Homepage nav is a `<nav>`; inner pages duplicate nav without consistent labels |
| Forms | None exist, so no form accessibility to assess |
| Split-flap nameplate | Emits `aria-label` on each letter container, which screen readers may read as three separate labels |

### Analytics and tracking

| Present | Detail |
|---|---|
| GA4 | `G-54MHDEV8X7` on every page via `BaseLayout` |
| Google AdSense | `ca-pub-1380962808933314` on every page, plus account meta tag |
| Cloudflare | Web analytics may be enabled at the zone level, but no beacon script was found in the HTML. Cloudflare serves the site |
| Search Console | No verification file in the repository. Status unknown |
| Conversion events | None. No form, no event tracking, no CTA instrumentation |
| Privacy | GA4 and AdSense set cookies; no consent mechanism was found |

An ad network on a site selling A\$150/hour engineering work is a trust and performance liability with no offsetting revenue.

## 7. What to preserve

These are genuine contracts and assets:

- Domain and HTTPS.
- `/resume/` as a printable artefact and employer entry point.
- Blog content, especially the 3,000-line prompt architecture post and the temperature post.
- Project data for Transport Inequality Engine, Zetto, PoliCRM, Aometry and FinnehSpoof.
- ADR-002 as a real decision record.
- External links: GitHub, LinkedIn, transportscore.fusionparty.org.au.
- Error page concept.
- Astro static rendering, content collections, MDX.
- The dark, technical visual language. It is distinctive and worth keeping. The palette and typography need replacing, not the register.

## 8. Highest-impact problems, ranked

1. **Broken images in production.** The strongest evidence is invisible and the favicon and social preview are 404.
2. **No offer and no conversion path.** No services, no pricing, no form, no contact link.
3. **Split identity.** Four different role descriptions across the site.
4. **No search foundation.** No sitemap, robots, canonicals; redirect hop on every internal link.
5. **Dead UI systems.** Three palettes, 29 unreachable components, broken classes on live pages.
6. **Excessive surface area.** 18 project pages of uneven relevance dilute the eight that matter.
7. **Heavy first impression.** Boot overlay, 16 scripts, ads, 12 font weights.
8. **Unverifiable claims.** Marketing superlatives in technical write-ups reduce trust with the exact audience being targeted.
9. **No measurement.** Nothing distinguishes an email click from an enquiry.
10. **No lockfile and 2 critical advisories.** Reproducibility and supply-chain risk.

Fix order follows that list. The roadmap in document 8 does the same.
