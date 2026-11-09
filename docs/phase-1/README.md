# Phase 1: Audit, Strategy and Redesign Foundation

Status: draft for owner approval. No production changes have been made.
Audit date: 2026-11-09. Repository: `finneh4249/finnehxyz`. Live site: https://finneh.xyz.

## Documents

| # | Document | Purpose |
|---|---|---|
| 1 | [Current-state audit](./01-current-state-audit.md) | Routes, content, SEO, conversion, technical debt, with a page-by-page inventory |
| 2 | [Information architecture](./02-information-architecture.md) | Sitemap, navigation, page purposes, journeys, URL preservation, redirects |
| 3 | [Positioning and content strategy](./03-positioning-and-content-strategy.md) | Commercial proposition, services, evidence, organic acquisition |
| 4 | [Copy deck](./04-copy-deck.md) | Implementation-ready copy for core pages, with claims flagged |
| 5 | [Design system](./05-design-system.md) | Tokens, type, layout, components, states, accessibility, headshot treatment |
| 6 | [Technical debt and migration](./06-technical-debt-and-migration.md) | Delete, replace, retain, dependency and framework decisions, rollback |
| 7 | [Analytics plan](./07-analytics-plan.md) | Baseline, tooling, conversion events, measurement gaps |
| 8 | [Implementation roadmap](./08-implementation-roadmap.md) | Sequenced phases, acceptance criteria, release and rollback |

## Findings that change the plan

1. **Every project image and the headshot return 404 in production.** `/images/me.jpeg`, `/images/tie-map.png`, `/images/policrm.png` and the rest do not exist in the build. The favicon and Open Graph image point at the same missing file. Project cards hide the failure with `onerror`.
2. **There is no `robots.txt`, no sitemap, and no canonical tag anywhere.** `og:url` is always `https://finneh.xyz`, including on project and blog pages.
3. **The homepage has three `<h1>` elements**, four duplicate JSON-LD blocks, 16 script tags and 124 KB of HTML.
4. **The commercial offer is invisible.** No services page, no pricing, no contact link in navigation, no form. The only contact path is an obfuscated email link in the footer.
5. **The site presents three different identities**: "Technical Lead & AI Developer" (metadata), "Systems Architect" (hero), "Stealth Founder" (footer). The approved positioning is Senior Software Engineer / Forward Deployed Engineer.
6. **The repository carries a dead design system.** 29 of 41 components (66% of component code) are unreachable from any page, and the architecture and secret pages still use classes from two abandoned redesigns (`cyber-*`, `brutal-*`, `badge-*`).
7. **No lockfile is committed.** `package-lock.json` is in `.gitignore`. `npm audit` reports 8 vulnerabilities, including 2 critical (Astro XSS, swiper prototype pollution) and 1 high (sharp/libvips).
8. **The production headshot in the mockup is not the owner's photo.** `src/assets/images/ethan.jpg` is a different person from the portrait in the approved mockup. The mockup portrait reads as a synthetic studio headshot and cannot be used as the production headshot.

## Decisions recommended for approval

| Decision | Recommendation | Why |
|---|---|---|
| Framework | Keep Astro, upgrade to Astro 7 | Static output is correct for this site; Astro 5 has a critical advisory |
| Component base | Astro components plus Tailwind v4 tokens. No shadcn, no React | Zero React islands exist today; React adds a 46 KB gzip bundle nobody loads |
| Styling | Replace the current token and class layers with one OKLCH token set | Two competing token files and three abandoned palettes exist now |
| Project routes | `/projects/` to `/work/`, 301 redirects per project | "Work" matches the approved navigation and case-study framing |
| Blog routes | `/blog/` to `/writing/`, 301 redirects | Signals engineering notes, not a personal diary |
| Retire | `/secret/`, boot sequence, command palette, GitHub activity widget, AdSense, GA4 | No commercial value, measurable cost, or trust risk |
| Analytics | Cloudflare Web Analytics plus Google Search Console; no paid tool | A$0 budget; cookieless and sufficient for enquiry attribution |
| Contact | Real form endpoint plus email fallback | Email clicks are not enquiries and cannot be measured as such |
| Pricing | Publish A\$150/hour only after approval, with GST treatment decided | Not authorised to publish commercial terms |

## Skills applied and limitations

| Skill | How it was used | Limitation |
|---|---|---|
| `humanizer` | All copy in document 4, plus the prose in these documents. Removed contrast reveals, forced triads, one-line closers and em dashes from the copy | None |
| `i-have-adhd` | Applied as interface and content principles: one idea per band, next action first, progressive disclosure, numbered steps, concrete estimates, capped lists. Read from `~/.agents/skills/i-have-adhd` | Not exposed as a loadable harness skill. It is written as a response-style skill, so its rules were translated to page structure rather than applied literally |
| `product-marketing` | Produced `.agents/product-marketing.md` using the skill's structure | Sections that need customer interviews (verbatim customer language, testimonials) are marked pending |
| `copywriting` | Diagnosis, three-question gate, claim support, CTA patterns in document 4 | No A/B test data exists, so no copy is claimed as tested |
| `seo-audit` | Crawlability, indexation, on-page and structured-data findings in documents 1 and 3 | No Search Console, Screaming Frog or keyword-volume tool access. Volumes and rankings are explicitly unknown |
| `cro` | Journey and friction analysis in documents 1, 2 and 4 | No analytics baseline, so recommendations are structural, not measured |
| Matt Pocock engineering skills (`codebase-design`, `improve-codebase-architecture`, `frontend-ui-engineering`) | Deep-module vocabulary, deletion test, seam and adapter reasoning, component boundaries in document 6 | Read from `~/.agents/skills`, not exposed as loadable harness skills |
| `impeccable` | Design laws: OKLCH, tinted neutrals, colour commitment, register, anti-generic rules | Its craft gates require a confirmed shape brief and code changes, which Phase 1 does not authorise. Its scripts were not run |
| `antislop` / `humanizer` | Final copy pass | None |

Two required skills were not available as installable harness skills: `i-have-adhd` and the Matt Pocock engineering set. Both were read from the local `~/.agents/skills` directory, so their content was applied, but they cannot be invoked through the skill tool in this session.

## What Phase 1 does not do

It does not implement the redesign, deploy, publish pricing, or delete production code. Those are Phase 2 onward, gated on the approvals above.

## Open questions blocking final copy

1. Approve A\$150/hour. Approve or replace the proposed fixed-scope minimums (A\$2,500 to A\$8,000) and project ranges. Decide GST treatment (inclusive, exclusive, or not registered).
2. Supply a real, high-resolution headshot. Approve its use.
3. Approve or drop the Stewart testimonial.
4. Supply evidence for Signal, Engage, Horizon and Underground CRM: screenshots, repository links, architecture notes, dates, your role.
5. Decide whether `/secret/` is retired or kept as a noindex easter egg.
6. Confirm whether the Signal 2.0 and Engage integration is still planned and how it should be described.
