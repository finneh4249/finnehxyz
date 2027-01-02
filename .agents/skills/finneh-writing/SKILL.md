---
name: finneh-writing
description: Write publication-ready technical articles and engineering essays for finneh.xyz in Ethan Cornwill's voice, conforming to the site's Astro MDX content collection, Australian English conventions, SEO rules, factual accuracy standards, and privacy boundaries. Use when drafting, editing, or reviewing writing for finneh.xyz.
---

# Writing for finneh.xyz

This skill produces publication-ready technical articles for **finneh.xyz**, Ethan Cornwill's personal portfolio and engineering site.

Part 1 holds CMS-independent editorial standards that transfer directly when the site later moves to a CMS. Part 2 specifies the current Astro repository adapter derived directly from `src/content.config.ts`, `src/pages/writing/[...slug].astro`, `src/pages/writing/index.astro`, `src/pages/rss.xml.ts`, and `scripts/check-*.mjs`.

---

## Part 1 — Editorial Standards (CMS-Independent)

### 1. Audience and purpose

Every piece on finneh.xyz serves three overlapping readers who may never have heard of Ethan before:

- **Hiring managers and engineering leaders** evaluating Ethan for Staff Software Engineer, Senior Software Engineer, or Forward Deployed Engineer roles.
- **Technical founders and buyers** deciding whether to hire Ethan directly for consulting or rescue work.
- **Teams and organisations** discovering Axion Ventures (`https://axionventures.com.au`), SlopCheck, or Ethan's open-source engineering.

Apply one test before finishing any draft: **Would a stranger trust Ethan to own a hard production problem after reading this?**

### 2. Voice and language

- **Australian English** throughout: `organisations`, `prioritise`, `behaviour`, `normalise`, `programme`, `catalogue`, `licence` (noun) / `license` (verb), `colour`, `analyse`, `optimise`.
- **First person, direct, grounded, occasionally dry.** Write like an engineer explaining real trade-offs to a peer, not a press release or a LinkedIn carousel.
- **Show judgement.** State why an alternative was rejected, what broke under real constraints, and what you would do differently next time.
- **Avoid AI writing tells and repeated site clichés:**
  - Never use: `delve`, `game-changer`, `revolutionary`, `unlock potential`, `leverage` (as a verb), `it's worth noting`, `moreover`, `furthermore`, `today's digital landscape`, `cutting-edge`, `pivotal moment`, `tapestry`, `intricacies`, `showcase` (as a verb), `vibrant`, `interplay`, `garner`, `align with`.
  - Avoid repeating stock positioning slogans across articles (`systems that have to work`, `end-to-end delivery`, `architecture to production`, `not just tickets`, `not an agency`, `AI that knows when to stop`).
  - Limit em-dashes and avoid staged "Here's the thing" or "At the end of the day" transitions.
- **Cut defensive caveat dumping.** Be factually accurate without appending ritual disclaimers ("Not proven here...", "I am only...", "partly a learning exercise") that undercut real engineering work. What you leave out matters as much as what you put in.

### 3. Factual accuracy and evidence

- Every technical claim, benchmark, date, test count, or architecture statement must come from inspectable source code, documentation, or Ethan's confirmed notes.
- Distinguish clearly between:
  - **Live production systems** (e.g. SlopCheck, Signal 1.x, Engage, Transport Inequality Engine).
  - **Open-source tools** (e.g. Slopcheck Action, Agent Quality Gate, QuarantineCheck, Aometry).
  - **Working prototypes** (e.g. Forge, Encore, Zetto, Nexus).
  - **Research experiments** (e.g. Beyond Inference, Bloodscape Navigator).
  - **Internal tooling and operations** (e.g. Axion Autonomous Operations, Axion Sites & Previews, Axion Artefact Review).
- Label benchmark provenance explicitly when quoting numbers (deterministic/unit vs live unscripted model run).
- Never invent personal anecdotes, customer stories, metrics, uptime claims, revenue figures, or publication dates.
- Never claim forked repositories (`multica`, `lateralus-lang`, `stop-slop`, `TransportVic2`, `transportvalues`, `colourful_fusion_theme`) as Ethan's original authored work.
- Do not repeat deprecated or unsupported claims (`100+ POS sites`, `99.9% uptime`, `$640k`, `75% cheaper`, `zero lines written manually`, `Stealth Founder`, `Principal Engineer`).
- Do not duplicate Axion Ventures' commercial product pricing tables; link out to `https://axionventures.com.au` when relevant.

### 4. Privacy and confidentiality

Fail closed if a draft touches any of the following. Never publish:

- Secrets, API keys, tokens, `.env` contents, or private webhook URLs.
- Internal hostnames, server IPs, private infrastructure topology, or credentials.
- Member records, voter/campaign PII, private correspondence, or sensitive emails.
- Prospect, buyer, or client names without explicit authorisation.
- Private screenshots, unreleased voice samples, or unapproved testimonials.

### 5. Structure, SEO, and internal linking

- **Search intent first:** Solve one specific engineering problem thoroughly rather than chasing keyword volume or thin programmatic posts.
- **Title:** Clear, specific, roughly 45–60 characters where practical. No clickbait.
- **Meta description:** Plain-English summary of what the reader learns (130–160 characters).
- **Heading hierarchy:** Start article body headings at `##` (H2) and `###` (H3). Never write a `#` (H1) inside the MDX body because the page layout already renders the sole H1 from frontmatter `title`.
- **Internal links:** Naturally link to relevant case studies (`/work/<slug>/`), `/work-with-me/`, `/about/`, or `/resume/` when they genuinely add context. Do not link to retired routes (`/services/`, `/pricing/`, `/work/zetto/`, `/work/underground-crm/`).
- **External links:** Prefer primary sources, public repositories, official documentation, and `https://axionventures.com.au` for Axion products.
- **Editorial review:** Every generated article starts as `draft: true` until Ethan approves publication. Do not auto-publish or invent a `pubDate` in the past or future—use the intended review/publication date (`YYYY-MM-DD`).

---

## Part 2 — Astro Repository Adapter (`finneh.xyz`)

These rules match the current repository implementation exactly.

### 1. Placement and naming

- **Directory:** `src/content/writing/`
- **File format:** `.mdx`
- **Slug / filename:** lowercase `kebab-case.mdx` matching the intended URL `/writing/<slug>/` (e.g. `src/content/writing/beyond-inference-lcm.mdx` builds to `/writing/beyond-inference-lcm/`).
- **Note:** Personal essays belong in `src/content/notes/`. Case studies belong in `src/content/work/`. ADRs belong in `src/content/architecture/*.md`.

### 2. Frontmatter schema (`src/content.config.ts`)

```yaml
---
title: "Specific, human article title"
description: "130-160 character plain-English summary for search and social previews."
pubDate: 2027-01-15
updatedDate: 2027-01-20 # optional; omit if never updated
tags: ["AI Systems", "TypeScript", "Architecture"]
featured: false # boolean, defaults to false
draft: true # boolean, defaults to false; keep true until owner approves
---
```

Schema types enforced by Astro/Zod:

| Field | Type | Required | Notes |
|---|---|---|---|
| `title` | `string` | Yes | Rendered as `<h1 class="text-h1">`, `<title>`, OG title, and JSON-LD `headline` |
| `description` | `string` | Yes | Rendered as `<meta name="description">`, OG description, RSS description, and JSON-LD |
| `pubDate` | `Date` (`z.coerce.date()`) | Yes | ISO date `YYYY-MM-DD`; drives sorting in `/writing/` and `/rss.xml` |
| `updatedDate` | `Date` (`z.coerce.date()`) | No | Shown as `Updated YYYY-MM-DD` and JSON-LD `dateModified` |
| `tags` | `string[]` | No (default `[]`) | First tag shown on `/writing/`; up to 3 shown on the article header |
| `featured` | `boolean` | No (default `false`) | Available for future highlighting |
| `draft` | `boolean` | No (default `false`) | Excluded from `/writing/` and `/rss.xml` when `true` |

> **Important:** `src/pages/writing/[...slug].astro` currently builds static routes from `getCollection("writing")` without filtering out `draft: true` inside `getStaticPaths()`. Leave `draft: true` only during local/PR review before publishing, or ensure unpublished drafts do not ship to production unreviewed.

### 3. Optional related-links mapping

`src/pages/writing/[...slug].astro` supports an optional `relatedBySlug` map linking the bottom of an article to one case study and one consulting path:

```ts
"your-article-slug": {
  work: "/work/beyond-inference/",
  workLabel: "Beyond Inference",
  service: "/work-with-me/#consulting",
  serviceLabel: "AI systems and agent harnesses",
},
```

Add an entry only when editing the site alongside a new article; otherwise omit cleanly.

### 4. Images and MDX assets

- Store local images under `src/assets/images/` and import them statically for `<Image />` from `astro:assets`.
- Never use raw `<img src="...">` pointing to missing `public/` paths, remote hotlinks, or `onerror` fallbacks.
- Provide descriptive `alt` text (or `alt=""` for purely decorative visuals).
- Keep code blocks tagged with accurate language identifiers for readability and avoid overly wide lines where possible.

### 5. Verification before committing

Run the full site verification suite from the repository root:

```bash
npm run verify
```

This runs:

1. `npm run test` — work sorting/mapping helper tests
2. `npm run check` — `astro check` (TypeScript and MDX diagnostics)
3. `npm run build` — static production build to `dist/`
4. `npm run check:links` — verifies every internal `href`/`src` resolves in `dist/`
5. `npm run check:seo` — enforces exactly one `<h1>` per page, canonical URL, meta description, valid JSON-LD `Person`/`WebSite` graph, and existing `og:image`
6. `npm run check:redirects` — confirms redirect integrity and baseline route coverage
7. `npm run check:visuals` — verifies case study visual contracts

Confirm `npm run verify` exits `0` with zero errors before handing the draft off for Ethan's editorial review.
