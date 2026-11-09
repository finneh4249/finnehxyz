---
title: "ADR-002: Tech stack evolution (static HTML to Astro 7)"
description: "Why the site moved from static HTML and React to Astro, and why it stays static."
status: "ACCEPTED"
date: 2025-11-27
updatedDate: 2026-11-09
author: "Ethan Cornwill"
tags: ["Architecture", "Tech Stack", "Astro", "Migration"]
---

## Context

The site has changed shape four times.

### Phase 1: Static HTML, CSS and JavaScript (2024)

The first version was a set of hand-written pages. It loaded fast and had no build step. It also duplicated navigation, metadata and project markup on every page.

### Phase 2: React (early 2025)

React made reusable components possible. It also added a framework runtime and a build pipeline to a site with no stateful islands. The bundle was shipped whether a page needed it or not.

### Phase 3: Astro 5 (late 2025)

Astro moved rendering to build time and kept client JavaScript for genuinely interactive components. The site adopted MDX for writing, content collections and a static output. Three design systems accumulated during this period, and only one of them was still reachable.

### Phase 4: Astro 7 and Tailwind 4 (2026)

Astro 5 carried a critical XSS advisory. Tailwind 3 needed a PostCSS pipeline and a second token file. The presentation layer had 29 unreachable components and classes from abandoned palettes still referenced by live pages.

## Decision

The site is a static Astro 7 build, styled with Tailwind 4 through `@tailwindcss/vite`.

- No React runtime. There are no React islands.
- One OKLCH token set in `src/styles/global.css`.
- Astro-native components derived from shadcn/ui patterns where those patterns fit, without installing React.
- MDX content collections for work, writing and notes.
- Cloudflare Pages for hosting, with Pages Functions for the enquiry endpoint and the first-party event beacon.
- Self-hosted Geist and JetBrains Mono. No Google Fonts request.
- No client JavaScript except the mobile menu, the form, analytics and a print action.

The shadcn recommendation was evaluated and adapted. shadcn's React implementation is not appropriate for a site with no React islands. Its component anatomy, variant conventions and accessible interaction states are useful, so the components in `src/components/` follow those patterns in Astro.

## Consequences

### Positive

- The build is smaller and has fewer moving parts.
- One token system and one component layer replace three palettes.
- The content model is deterministic; no GitHub API call during the build.
- Dependency upgrades are reviewable and the lockfile is committed.
- The site can be hosted for free on Cloudflare Pages.

### Negative

- Some interactive primitives are hand-written rather than imported. They need accessibility testing.
- MDX content authors are tied to the frontmatter schema.
- A future interactive case-study demo may justify a small client island, but not a React application.

## Status

Accepted. Phase 2 implemented the migration on a branch. Production deployment requires a separate release approval.
