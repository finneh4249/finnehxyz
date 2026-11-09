# Verification record

Verified on 2026-11-09 against the `phase-2/human-systems` branch. **No production deployment was performed.**

## Site checks

| Check | Command | Result |
|---|---|---|
| Astro and TypeScript | `npm run check` | 91 files, 0 errors, 0 warnings, 0 hints |
| Static build | `npm run build` | 34 pages, 29 indexable, 5 noindex |
| Internal links and assets | `npm run check:links` | 40 unique internal URLs across 34 pages, no missing targets |
| SEO metadata | `npm run check:seo` | One H1 per page, canonical and description present, one JSON-LD graph per page, OG image exists |
| Redirects | `npm run check:redirects` | 64 rules, all targets built, 38 baseline routes accounted for |
| Case study visuals | `npm run check:visuals` | 8 case studies, 24 visual components, every page imports and renders a visual, every diagram has a caption/text alternative |
| Dependency audit | `npm audit --omit=dev` | 0 vulnerabilities |
| Accessibility | axe-core 4.10.2, WCAG 2.2 A/AA tags | 0 violations on 13 templates and all 8 case studies at 390px and 1440px |
| Browser runtime | Chrome 156 headless, 11 pages | 0 console errors, 0 failed network requests |
| Responsive layout | Chrome 390 × 844 and 1440 × 1000 | No horizontal page overflow on any case study; mobile menu opens, closes and returns focus to the trigger |
| Contact endpoint | `wrangler pages dev dist` | Validation, honeypot, time trap, 503 delivery-unconfigured, 204 event beacon and 303 no-JS redirect all behaved as intended |

## Lighthouse

Mobile, simulated throttling, compressed static server, production build:

| Template | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| Home | 99 | 100 | 100 | 100 |
| Transport case study | 91 | 100 | 100 | 100 |
| Pricing | 100 | 100 | 100 | 100 |
| About | 100 | 100 | 100 | 100 |
| Signal case study | 81 to 100 | 100 | 100 | 100 |
| Contact | 94 | 100 | 100 | 100 |
| Work | 73 to 91 | 100 | 100 | 100 |

The site-wide visual layer was added concurrently with the case study visuals. Home scored 99 on a clean run after that layer was present; Transport scored 91. Earlier runs for pricing, about, Signal, contact and work are retained as a range. Scores varied because the host load average was above 10 during several runs; a separate clean home run scored 99. The pages emit little client JavaScript; blocking time should be low in production. Re-measure on the release preview before launch.

The Lighthouse run against `wrangler pages dev` understated SEO because Lighthouse could not fetch `robots.txt` from that local server. The compressed static server returned `robots.txt` and scored SEO 100.

## Case study visual system

Every published case study now has project-specific visuals. The acceptance gate and page-by-page matrix are in [case-study-visuals.md](./case-study-visuals.md).

| Page | Figures | 390px overflow | 1440px overflow | axe 390 | axe 1440 |
|---|---|---|---|---|---|
| Transport Inequality Engine | 4 | None | None | 0 | 0 |
| Signal | 5 | None | None | 0 | 0 |
| Engage | 4 | None | None | 0 | 0 |
| Horizon | 3 | None | None | 0 | 0 |
| Zetto | 2 | None | None | 0 | 0 |
| PoliCRM | 2 | None | None | 0 | 0 |
| Underground CRM | 2 | None | None | 0 | 0 |
| Aometry | 2 | None | None | 0 | 0 |

Three mobile defects were found and fixed during this pass:

- The prose column could expand to its min-content width as a grid item. `min-width: 0` and `width: 100%` now keep it at the viewport width.
- Long inline code identifiers forced a 417px layout on Engage. Inline code now wraps anywhere; block code still scrolls.
- The Signal code excerpt was scrollable but not focusable. It now has a tab stop, and the shared prose script adds one to any overflowing `pre`.

## Source evidence checks

These are checks against the sibling repositories, not production metrics.

| Repository | Check | Result |
|---|---|---|
| Engage | `node --experimental-strip-types --test src/lib/*.test.ts` | 185 tests, 170 pass, 15 skipped (require live MongoDB), 0 fail |
| Horizon frontend | `npm test` after `npm ci` | 15 of 15 pass |
| Horizon frontend | `npm run check` | 0 errors, 0 warnings, 0 hints |
| Horizon Django | Source inspection | 100 test methods across 13 modules; implementation plan records 72 passing at the policy/preview checkpoint. A local run was not repeated because the checkout has no Python virtualenv. |
| Signal 1.x | `npm test` on the current 2.0 editorial branch | 820 passing test cases and 89 failing entries. The branch is not green; this is not evidence about the live 1.x release. |
| Signal 2.0 | Source and documentation inspection | 21 source test files; `docs/IMPLEMENTATION-STATUS.md` records 102 Vitest tests across 18 files and one Playwright workflow. Sandbox Coolify deployment verified 9 November 2026. |

## Endpoint behaviour

Tested against `wrangler pages dev dist` with no mail provider configured:

| Request | Result |
|---|---|
| `POST /api/e` with a valid event | 204; structured log written |
| `POST /api/enquiry` with valid fields and no provider | 503, `code: "delivery_unconfigured"`; no false success |
| `POST /api/enquiry` with honeypot filled | 400, spam rejection |
| `POST /api/enquiry` with invalid email | 400, validation error |
| `POST /api/enquiry` empty from the browser | Field errors visible; focus moved to the first invalid field |
| `POST /api/enquiry` with `Accept: text/html` and no provider | 303 to `/contact/?status=unconfigured` |
| Browser submission with a valid brief | Error panel explains delivery is not configured and gives the direct email address; success panel remains hidden |
| CTA click | First-party beacon logged `cta_click` with path, label and location |

## What was not verified

- Real email delivery. No Resend key or verified sender exists in this environment. The endpoint's unconfigured path was verified; the configured path was not.
- A production Cloudflare Pages preview or deployment.
- Safari, Firefox and Android manual passes. Chromium headless and axe were used.
- Field Core Web Vitals. No production traffic exists.
- Google Search Console verification and sitemap submission.
- Real analytics volume. The beacon was tested locally.
- Production Lighthouse. The scores above are local, compressed-static-server measurements.

## Rollback

- All work is on `phase-2/human-systems`. Production `main` is unchanged.
- The pre-migration `dist/` and lockfile are archived outside the repository.
- Cloudflare keeps prior deployments, so a rollback is a redeploy of the previous build.
- `_redirects` is versioned and ships with the routes it points to.
- No database migration is involved.
