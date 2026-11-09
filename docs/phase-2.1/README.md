# Phase 2.1: visual craft and motion

Status: implemented on `phase-2/human-systems`. **Not deployed to production.** Release approval remains a separate gate.

## Intent

Phase 2 had a sound structure and a visual language that read like documentation. Phase 2.1 keeps the information architecture, copy and stack, and gives the site a recognisable composition: an editorial hero built around the portrait, a signal-field motif, asymmetric work and service layouts, and a small motion system that runs on CSS.

The baseline and final screenshots are in [`screenshots/`](./screenshots). Every pair uses the same page and viewport.

| Page | Before | After |
|---|---|---|
| Home | [1440](./screenshots/before-home-1440.jpg) / [390](./screenshots/before-home-390.jpg) | [1440](./screenshots/after-home-1440.jpg) / [390](./screenshots/after-home-390.jpg) |
| Work | [1440](./screenshots/before-work-1440.jpg) / [390](./screenshots/before-work-390.jpg) | [1440](./screenshots/after-work-1440.jpg) / [390](./screenshots/after-work-390.jpg) |
| Signal | [1440](./screenshots/before-work-signal-1440.jpg) / [390](./screenshots/before-work-signal-390.jpg) | [1440](./screenshots/after-work-signal-1440.jpg) / [390](./screenshots/after-work-signal-390.jpg) |
| Services | [1440](./screenshots/before-services-1440.jpg) / [390](./screenshots/before-services-390.jpg) | [1440](./screenshots/after-services-1440.jpg) / [390](./screenshots/after-services-390.jpg) |
| Contact | [1440](./screenshots/before-contact-1440.jpg) / [390](./screenshots/before-contact-390.jpg) | [1440](./screenshots/after-contact-1440.jpg) / [390](./screenshots/after-contact-390.jpg) |

Pricing was refined in the same pass. Its final state is in [1440](./screenshots/after-pricing-1440.jpg) and [390](./screenshots/after-pricing-390.jpg).

## What changed

### Hero

- The approved 1312 × 1199 headshot (`src/assets/images/me.png`) replaces the old 1024px photo. It is cropped in CSS and blended into the page with a radial mask, a violet light field and a faint system topology behind it.
- The portrait is not in a bordered card. It shares the hero atmosphere and fades into the page at the edges.
- The headline is set as a deliberate two-line statement. `Forward Deployed Engineer` becomes a mono role line, so the page has one clear visual entry point and the full identity remains visible.
- The topology field is a reusable component (`TopologyField.astro`) with a hero, wide and card variant. It uses flowing dashed paths and pulsing nodes instead of particles, code rain or neon.
- On mobile the headline, description and primary action appear before the portrait. The portrait then takes the full width and keeps the same blend.

### Composition

- Selected work is the strongest section after the hero. One project becomes a large editorial feature with its real screenshot. Two supporting projects use different heights and content: one architecture cover, one real screenshot.
- Services are an editorial list with a sticky introduction, not a four-card grid. The same `ServiceList` component powers the compact home list and the detailed services page.
- Pricing keeps the terminal as a signature component and reuses it in the pricing header. The terminal is now a compact, readable figure with a real prompt/caret rather than a decorative panel.
- The final conversion band is a shared `CallToAction` component with a wide topology field that resolves toward the primary action. It is used on the home, work index and case study pages.
- Work cards with no screenshot use a typographic system cover with a static field, not an empty image region.
- Footer, breadcrumbs, tags, form fields and case-study sidebars were brought into the same hierarchy. Tiny uppercase labels were mostly replaced with sentence-case mono labels.

### Case studies

Every work page now has project-specific visual material. The shared case-study components cover:

| Need | Component |
|---|---|
| Architecture and flow diagrams | `CaseFigure`, `FlowDiagram`, `SignalArchitectureMap` |
| System evolution and comparison | `SignalGenerations`, `ComparisonGrid`, `StateTrack`, `LayerStack` |
| Technical decision summary | `DecisionIndex`, `ConstraintNote` |
| Verified evidence | `MetricsLedger` |
| Code and execution excerpts | `CodeExcerpt` |
| Boundary and responsibility models | the per-project boundary components |

`npm run check:visuals` now enforces that each case study imports, renders and captions its visuals.

The Signal page received a system map, a decisions index, a metrics ledger, a constraints note and an execution sketch. Its prose was not rewritten. The Transport, Engage, Horizon, Zetto, PoliCRM, Underground CRM and Aometry pages received project-specific diagrams in the same pass.

## Motion system

| Layer | Implementation |
|---|---|
| Tokens | `--ease-out-quart`, `--ease-out-quint`, `--ease-out-expo`, `--duration-fast`, `--duration-base`, `--duration-slow` |
| Ambient | Slow dashed topology flow, node pulse and atmosphere drift in the hero and conversion band |
| Interaction | Button lift, arrow travel, nav underline, work-card border and image response, service-row emphasis, field focus rings, terminal caret |
| Scroll | CSS scroll-driven entry for a small number of section blocks, using `animation-timeline: view()` and progressive enhancement |
| Pause | `Motion.astro` pauses topology fields when offscreen and when the document is hidden |

No animation library was added. The only new script is a small progressive-enhancement file for pausing ambient motion and setting the scrolled header state. Content and navigation do not depend on it.

`prefers-reduced-motion: reduce` disables ambient animations, the caret and hover transforms, and leaves all content visible. Scroll-driven reveals are only declared inside `prefers-reduced-motion: no-preference`.

Scroll reveals are applied to section headers and selected blocks, not every paragraph or card. The CSS is written so that unsupported browsers and reduced-motion users get the final visible state. A print stylesheet also forces reveals and topology to rest.

### Page transitions

Astro's `ClientRouter` was evaluated and deliberately not used. The site is static, the native cross-document transition already covers navigation, and a router would add client JavaScript plus new lifecycle work for the menu, analytics and form scripts.

The site uses native CSS cross-document view transitions:

```css
@view-transition { navigation: auto; }
```

The transition is a 120ms exit and 200ms entry fade, only under `prefers-reduced-motion: no-preference`. Browser history, scroll restoration and focus remain native. Navigation is not delayed by a JavaScript transition. Tested with Chrome 156: `/` to `/work/` navigated, history back restored the previous scroll position, and no console errors were produced.

## Verification

Run from a production build served over HTTP:

| Check | Result |
|---|---|
| `npm run check` | 91 files, 0 errors, 0 warnings, 0 hints |
| `npm run build` | 34 pages built |
| `npm run check:links` | 40 internal URLs, no missing targets |
| `npm run check:seo` | 29 indexable pages, one H1 and valid metadata on each |
| `npm run check:redirects` | 64 rules, 38 baseline routes accounted for |
| `npm run check:visuals` | 8 case studies, 24 figures, all imported and captioned |
| axe-core (WCAG 2.2 A/AA and best practice) | 0 violations on 13 templates at 390px; 0 violations on all 8 case studies at 390px and 1440px |
| Horizontal overflow | None on home, work, services, pricing, contact or any case study at 320px, 390px or 1440px |
| Mobile menu | Opens, closes, returns focus to the trigger and restores scroll |
| Reduced motion | Ambient animations stop; reveals remain visible |
| Browser runtime | No console errors during navigation or motion tests |

### Lighthouse

Mobile, simulated throttling, production build, local static server:

| Template | Performance | Accessibility | Best practices | SEO | LCP | TBT |
|---|---|---|---|---|---|---|
| Home | 96 | 100 | 100 | 100 | 2.6 s | 30 ms |
| Work | 98 | 100 | 100 | 100 | 2.3 s | 0 ms |
| Signal | 97 | 100 | 100 | 100 | 2.0 s | 120 ms |
| Services | 100 | 100 | 100 | 100 | 1.7 s | 0 ms |
| Pricing | 97 | 100 | 100 | 100 | 1.7 s | 190 ms |
| Contact | 100 | 100 | 100 | 100 | 1.7 s | 0 ms |

The host load average was between 12 and 19 during these runs, so performance numbers varied between passes. One earlier Work run scored 82 with a 680ms TBT, then scored 98 with 0ms after the same code was re-measured. Re-measure on an idle machine or the release preview before launch.

## Constraints kept

- No React or additional UI framework.
- No new runtime animation dependency.
- One OKLCH token set and shared Astro primitives.
- No production deployment.
- No rewrite of the Signal case study prose.
- No fabricated screenshots, testimonials or metrics.
- Green remains reserved for live, availability and verification states. Purple carries the accent and the field motif.

## Remaining limits

- Safari, Firefox and Android manual passes were not run. Chromium and axe were used.
- Field Core Web Vitals do not exist until the site has production traffic.
- The approved headshot is 1312px on its long edge. A larger studio original would help print and future crops, but is not a release blocker.
- Lighthouse results are local and host-load sensitive.
