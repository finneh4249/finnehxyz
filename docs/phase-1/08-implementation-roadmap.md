# 8. Implementation roadmap

Estimates assume one engineer working in focused blocks. They include verification, not review cycles.

## Phase 0: Inputs and approvals (1 to 2 days, blocked on owner)

| # | Task | Depends on | Done when |
|---|---|---|---|
| 0.1 | Approve rate A\$150/hour and GST treatment | Owner | Written approval recorded in this document |
| 0.2 | Supply and approve a real headshot | Owner | 2000px original, written approval |
| 0.3 | Approve or drop the Stewart testimonial | Owner | Decision recorded |
| 0.4 | Supply Signal, Engage, Horizon and Underground evidence | Owner | Repo links, screenshots, dates, role, integration status |
| 0.5 | Confirm retired project list and `/secret/` decision | Owner | Signed-off list |
| 0.6 | Export GA4 and Search Console baseline | Owner, or engineer if access | CSV files stored outside the repo |

**Gate:** do not start Phase 3 copy or Phase 5 case studies until 0.1 to 0.5 are answered. Everything else can proceed.

## Phase 1: Safety net and upgrades (2 to 3 days)

| # | Task | Depends on | Estimate | Done when |
|---|---|---|---|---|
| 1.1 | Capture the live route list, titles, descriptions, OG values and status codes | none | 2h | `docs/migration/baseline.csv` |
| 1.2 | Archive the current `dist/` and live HTML | none | 30m | Archive stored outside the repo |
| 1.3 | Commit a lockfile, add `.nvmrc` and `engines` | none | 1h | `npm ci` works from a clean clone |
| 1.4 | Upgrade Astro 5 to 7, MDX to 8, add sitemap | 1.3 | 4h | Build and `astro check` pass, all 37 pages render |
| 1.5 | Replace `@astrojs/tailwind` with `@tailwindcss/vite`, Tailwind 4 | 1.4 | 3h | Build passes, visual output unchanged at this stage |
| 1.6 | Remove unused dependencies | 1.5 | 1h | `npm ls` clean, build passes |
| 1.7 | Remove `@nuasite/agent-summary` and the asset download script | 1.4 | 1h | Build does not modify tracked files or touch the network |

**Verify:** `git status` is clean after a build. `npm audit --omit=dev` shows no critical or high vulnerabilities.

**Rollback:** revert the branch. No user-facing change in this phase.

## Phase 2: Deletion and content model (2 to 3 days)

| # | Task | Depends on | Estimate | Done when |
|---|---|---|---|---|
| 2.1 | Delete the 29 unreachable components and their utilities | 1.6 | 2h | Build passes, no imports broken |
| 2.2 | Delete dead CSS (`cyber-*`, `brutal-*`, `signal-*`, `resume-*`, animations) | 2.1 | 3h | `index.css` under 120 lines |
| 2.3 | Delete duplicate and unused images, and `scripts/ensure-data-files.cjs` | 2.1 | 1h | Public assets under 1.5 MB |
| 2.4 | Define the `work` collection schema and migrate 8 project entries to MDX | 0.5 | 6h | 8 case studies render from MDX, no GitHub API call |
| 2.5 | Split writing and notes collections | 2.4 | 2h | 3 engineering posts and 4 personal posts route correctly |
| 2.6 | Remove AdSense, GA4 and the Google Fonts import | 2.1 | 1h | No third-party scripts in the built HTML |

**Verify:** build output drops below 60 KB HTML per page and no client JS is emitted for pages without a form.

**Rollback:** revert the branch.

## Phase 3: Design system foundation (2 to 3 days)

| # | Task | Depends on | Estimate | Done when |
|---|---|---|---|---|
| 3.1 | Implement tokens in `@theme` and base styles | 1.5 | 3h | Colour, type and spacing tokens available as utilities |
| 3.2 | Self-host Geist Sans and JetBrains Mono | 3.1 | 2h | Two woff2 files, preloaded, no Google Fonts request |
| 3.3 | Build Button, Tag, Card, SectionHeader, Prose, Terminal | 3.1 | 6h | Components render in a `/styleguide/` preview page (noindex, dev only) |
| 3.4 | Build SiteHeader, MobileMenu, SiteFooter | 3.3 | 4h | Keyboard and screen reader pass |
| 3.5 | Build BaseLayout and Seo with canonical and JSON-LD | 3.3 | 4h | One H1, one canonical, one JSON-LD graph per page |
| 3.6 | Accessibility sweep of the system | 3.5 | 3h | Contrast, focus, targets, reduced motion all pass |

**Verify:** styleguide page, axe clean, Lighthouse accessibility 100 on the styleguide.

## Phase 4: Core templates and pages (4 to 6 days)

| # | Task | Depends on | Estimate | Done when |
|---|---|---|---|---|
| 4.1 | Home | 3.5, 4.3 | 6h | Copy deck implemented, LCP image specified, CTAs instrumented |
| 4.2 | Work index and WorkCard | 3.3, 4.5 | 4h | 8 cards, real or typographic covers, no fake screenshots |
| 4.3 | Case study template | 3.3 | 5h | Summary card, 7 sections, breadcrumbs, previous/next |
| 4.4 | Services and Pricing | 3.3 | 5h | Approved rates only, `[APPROVAL REQUIRED]` items resolved |
| 4.5 | About and Resume rebuild | 3.3 | 6h | Honest role labels, photo, open-to-roles block |
| 4.6 | Contact and form endpoint | 3.5, 0.1 | 5h | Form posts, email arrives, log record written, success and error states |
| 4.7 | Writing index, post, notes | 3.3 | 4h | Article schema, author, updated date |
| 4.8 | Architecture index and ADR template | 3.3 | 2h | Linked from About, ADR-001 corrected |
| 4.9 | 404 and error pages | 3.3 | 1h | Correct status codes, noindex, useful links |

**Verify:** every page in the sitemap exists, one H1, no placeholder text, no unresolved `[EVIDENCE REQUIRED]` in production copy.

## Phase 5: Case studies and content (4 to 6 days, evidence-dependent)

| # | Task | Depends on | Estimate | Done when |
|---|---|---|---|---|
| 5.1 | Transport Inequality Engine case study | 0.4, 4.3 | 6h | Problem, constraints, architecture, methodology link, screenshots |
| 5.2 | Signal 2.0 case study | 0.4 | 8h | Evolution from Meat Grinder, state model, planned vs shipped integration |
| 5.3 | Engage case study | 0.4 | 6h | Scope expansion, modular boundaries, Signal lessons |
| 5.4 | Horizon case study | 0.4 | 5h | Interchangeable CMS, integration boundaries, development status |
| 5.5 | Zetto and PoliCRM refresh | 0.4 | 6h | Claims verified, sensitive detail removed |
| 5.6 | Underground CRM and Aometry | 0.4 | 4h | Role stated exactly, no overclaiming |
| 5.7 | Deletion pass on all copy | 5.1 to 5.6 | 3h | Every sentence adds information, no AI tells |

**Verify:** every factual claim has a screenshot, repo link, measurement or explicit "not yet proven" note.

## Phase 6: SEO, analytics and redirects (2 days)

| # | Task | Depends on | Estimate | Done when |
|---|---|---|---|---|
| 6.1 | Sitemap, robots.txt, canonicals, OG, JSON-LD | 4.9 | 3h | Rich Results Test valid, no duplicates |
| 6.2 | `_redirects` for every old URL | 1.1 | 2h | Every rule tested against preview |
| 6.3 | Trailing slash normalisation and internal link sweep | 6.2 | 2h | No internal link redirects |
| 6.4 | Cloudflare Web Analytics and GSC verification | 6.1 | 1h | Beacon present, GSC verified by DNS |
| 6.5 | Five click events and form logging | 4.6 | 3h | Each event fires once, form log has source data |
| 6.6 | Privacy note | 6.4 | 1h | Accurate and visible |

**Verify:** run the redirect test script against the preview. Zero 404s from old URLs.

## Phase 7: QA and launch (2 days)

| # | Task | Done when |
|---|---|---|
| 7.1 | Cross-browser and device pass: Safari, Chrome, Firefox, iOS, Android | No layout breaks at 320, 375, 768, 1024, 1440 |
| 7.2 | Keyboard and VoiceOver pass on Home, Work, Contact | All actions reachable, labels sane |
| 7.3 | Lighthouse mobile on 5 templates | Perf ≥ 95, A11y 100, BP ≥ 95, SEO 100 |
| 7.4 | Link check | Zero broken internal or external links |
| 7.5 | Content review against the copy deck | No unresolved flags, no invented claims |
| 7.6 | Redirect and canonical verification on preview | All pass |
| 7.7 | Merge to `main` and deploy | Production serves the new build |
| 7.8 | Submit sitemap and request indexing | GSC shows the sitemap as processed |

**Launch strategy:** single release. The URL changes make a partial release more complex than a tested full cutover. Use a Cloudflare preview deployment for 7.1 to 7.6, then merge. Redirects ship in the same deploy as their targets.

## Phase 8: After launch (ongoing)

| When | Task |
|---|---|
| Day 1 | Check every route, the form, and the 404. Confirm analytics fires |
| Day 2 to 7 | Search Console coverage daily. Fix any 404 or redirect chain |
| Week 2 | First weekly report. Review enquiry sources |
| Week 4 | Core Web Vitals field data. Fix anything over budget |
| Day 30 | Decide whether service pages split based on GSC queries |
| Day 60 | Publish the next two case studies and two writing pieces |
| Day 90 | Review positioning against actual enquiries. Adjust services and pricing copy |

## Timeline summary

| Phase | Duration | Can start |
|---|---|---|
| 0 Inputs | 1 to 2 days | Now |
| 1 Safety and upgrades | 2 to 3 days | Now, in parallel with 0 |
| 2 Deletion and content model | 2 to 3 days | After 1 |
| 3 Design foundation | 2 to 3 days | After 1 |
| 4 Core pages | 4 to 6 days | After 3, copy inputs from 0 |
| 5 Case studies | 4 to 6 days | After 4.3 and 0.4 |
| 6 SEO and analytics | 2 days | After 4.9 |
| 7 QA and launch | 2 days | After 5 and 6 |
| **Total** | **19 to 27 working days** | About 4 to 6 calendar weeks |

## Definition of done

- 27 indexable pages, each with one H1, one canonical, one purpose and one next step.
- Eight work pages with evidence and honest status.
- Services and pricing live, with approved commercial terms.
- A working contact form with email delivery and a conversion log.
- No 404 images, no orphan pages, no internal redirects.
- Sitemap, robots, structured data and Search Console verified.
- Lighthouse: performance 95+, accessibility 100, SEO 100 on the five main templates.
- Zero critical or high dependency advisories.
- 29 dead components, three design systems and five unused dependencies removed.
- No fabricated claims, testimonials, metrics or portraits.
- Enquiries and their sources measurable from two screens.

## The first five actions

1. Answer the six questions in [README.md](./README.md#open-questions-blocking-final-copy).
2. Export GA4 and Search Console data.
3. Book a headshot.
4. Approve the rate and GST wording.
5. Share Signal, Engage, Horizon and Underground repositories and screenshots.
