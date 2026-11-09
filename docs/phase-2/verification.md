# Verification record

Verified on 2026-11-09 against the `phase-2/human-systems` branch. **No production deployment was performed.**

## Site checks

| Check | Command | Result |
|---|---|---|
| Astro and TypeScript | `npm run check` | 58 files, 0 errors, 0 warnings, 0 hints |
| Static build | `npm run build` | 34 pages, 29 indexable, 5 noindex |
| Internal links and assets | `npm run check:links` | 39 unique internal URLs across 34 pages, no missing targets |
| SEO metadata | `npm run check:seo` | One H1 per page, canonical and description present, one JSON-LD graph per page, OG image exists |
| Redirects | `npm run check:redirects` | 64 rules, all targets built, 38 baseline routes accounted for |
| Dependency audit | `npm audit --omit=dev` | 0 vulnerabilities |
| Accessibility | axe-core 4.10.2, WCAG 2.2 A/AA tags | 0 violations on 13 templates: home, work, case study, services, pricing, about, contact, resume, writing index, writing post, notes, architecture, privacy |
| Browser runtime | Chrome 156 headless, 11 pages | 0 console errors, 0 failed network requests |
| Responsive layout | Chrome 390 × 844 | No horizontal page overflow; mobile menu opens, closes and returns focus to the trigger |
| Contact endpoint | `wrangler pages dev dist` | Validation, honeypot, time trap, 503 delivery-unconfigured, 204 event beacon and 303 no-JS redirect all behaved as intended |

## Lighthouse

Mobile, simulated throttling, compressed static server, production build:

| Template | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| Home | 95 | 100 | 100 | 100 |
| Pricing | 100 | 100 | 100 | 100 |
| About | 100 | 100 | 100 | 100 |
| Signal case study | 81 to 100 | 100 | 100 | 100 |
| Contact | 94 | 100 | 100 | 100 |
| Work | 73 to 91 | 100 | 100 | 100 |

The work, contact and Signal scores varied between runs because the host load average was above 20 during the later runs. Signal scored 100 before the three architecture visuals were added; a later run with the visuals scored 81 performance while accessibility, best practices and SEO stayed at 100. The page emits no client JavaScript beyond the analytics listener, the mobile menu and the form, so real-user blocking time should be low. The lower values are reported rather than hidden. Home, pricing and about meet the 95 performance target; work, contact and Signal are the first candidates for re-measurement on an idle machine or against the production preview.

The Lighthouse run against `wrangler pages dev` understated SEO because Lighthouse could not fetch `robots.txt` from that local server. The compressed static server returned `robots.txt` and scored SEO 100.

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
