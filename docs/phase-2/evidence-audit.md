# Project evidence audit

Audit date: 2026-11-09. Corrected after inspecting the sibling source repositories for Signal, Engage and Horizon.

The rule: publish only what can be inspected, and label the source. Private source can substantiate a case study without becoming public. A 404 from the public GitHub API is not evidence that source is unavailable locally.

## Repositories inspected

| Project | Local source | Commit inspected | Remote | How it is verified |
|---|---|---|---|---|
| Signal 1.x | `../Signal` | `635d754` on `signal2/editorial-baseline-carryover-conflict` | `Fusion-Party-Aus/social-media-meat-grinder` | Private source plus live service |
| Signal 2.0 | `../Signal/signal-2` (submodule) | `3f31627` on `main` | `Fusion-Party-Aus/Signal` | Private source plus documented sandbox deployment |
| Engage | `../Engage` | `99a9ea0` on `feat/proposal-participation-ux` | `Fusion-Party-Aus/Engage` | Private source plus live service |
| Horizon | `../Horizon` | `c622a50` on `feat/headless-poc` | `Fusion-Party-Aus/Horizon` | Private source plus test runs |
| Transport Inequality Engine | public web, methodology and repository | live methodology v1.0.0; `Axion-AU/TransportMap` at `44308f2` | `Axion-AU/TransportMap` | Publicly independently verifiable |
| Zetto | public repository | `Axion-AU/zetto` at `9ba38e7` | `Axion-AU/zetto` | Publicly verifiable and source-inspected |
| Aometry | public repository | `4fe2422` | `Aometry/Aometry` | Publicly verifiable and source-inspected |
| Agent Quality Gate | public repository | `a8d5502` on `main` | `finneh4249/agent-quality` | Publicly verifiable, 19 passing Vitest tests, end-to-end verified across Astro, Vite and backend targets |
| PoliCRM | existing notes only | n/a | private, not present locally | Owner-provided project history, not independently verifiable |
| Underground CRM | sibling referenced by Horizon, not present in the workspace | n/a | private | Horizon compatibility tests and documentation only |

The second Horizon checkout (`Horizon-expansion-rebuild`) is at the same commit and was not treated as a separate project.

## Signal: three generations

| Generation | Runtime | State | Publishing path | Source evidence | Limit |
|---|---|---|---|---|---|
| Meat Grinder | Single Node process (`server.js`), one dependency (`@anthropic-ai/sdk`) | Local process state | Generate take, render quote card | Initial commit `16d2a9b`; `src/engine.js`, `public/app.js` | No queue, database or recovery |
| Signal 1.x | Cloudflare Worker with Hono (`src/worker-entry.js`, `src/worker-router.js`, `wrangler.toml`, added in `20c9d97`) | D1 for posts, approvals, accounts and outcomes; KV for cursors, seen state and progress; 43 migrations | Mastodon, Bluesky and Facebook Pages adapters; account-scoped scheduler | `docs/ARCHITECTURE.md`, `docs/DATABASE.md`, `docs/PUBLICATION_INTEGRITY.md`, 147 test files, `package.json` version 0.9.0 | Repository state does not establish which revision is deployed |
| Signal 2.0 | Bun monorepo: Hono API, BullMQ worker, React/Vite web | PostgreSQL 17 with Drizzle; SQL migrations 0001 to 0010; BullMQ PostgreSQL backend; transactional outbox | Sandbox adapter verified end to end; live publishing fails closed behind `PUBLISHING_MODE=live` | `signal-2/docs/ARCHITECTURE.md`, `docs/IMPLEMENTATION-STATUS.md`, `compose.coolify.yaml`, 21 source test files | Deployed to Coolify in sandbox mode, not a live cutover |

### Signal findings

- **Meat Grinder was real but small.** The first commit is a Node server and a vanilla frontend with one SDK dependency. It established the generation idea, not the operational system.
- **Signal 1.x is the live system.** It is a Cloudflare Worker with D1 and KV, an account-scoped scheduler and platform adapters. The Publication Integrity Gate blocks assistant responses, prompt leakage, placeholders, malformed copy and invalid threads before publication.
- **Signal 2.0 is a separate service, not a refactor.** It uses Bun, PostgreSQL, Drizzle and BullMQ's PostgreSQL backend. Redis is deliberately absent. The transactional outbox and recovery sweep keep the queue from becoming the source of truth.
- **Signal 2.0 implements the full editorial workflow.** Opportunity, source capture, research with citations, take, Post revision, deterministic Horizon graphic, preview, revision-bound approval, durable intent, outbox, sandbox publication and receipt.
- **Test status must be stated precisely.** Signal 1.x has 147 test files. A run on the current 2.0 editorial branch (`npm test`) produced 820 passing test cases and 89 failing entries, concentrated in watcher and Worker-router tests. That is a feature-branch result, not evidence that the live 1.x release is broken. Signal 2.0's `docs/IMPLEMENTATION-STATUS.md` records 102 Vitest tests across 18 files and one Playwright workflow; 21 source test files exist in the checkout.
- **The deployment is sandbox, not live.** The Signal 2.0 Coolify deployment was verified with `PUBLISHING_MODE=sandbox` on 9 November 2026. No live platform credentials were used.
- **No Engage integration exists.** No Signal-to-Engage integration code was found in either Signal repository. The brief says it is planned once Signal 2.0 is ready; the page says that.

## Engage: governance and ballot integrity

Engage is an Astro Node standalone SSR application with MongoDB and Better Auth. The source inspection covered 198 files, 46 API routes and 26 test files.

### Engage findings

- **Server rendering is required.** `astro.config.mjs` uses `output: "server"`, the Node standalone adapter and `security.checkOrigin`. Sessions, ballots and administration cannot be a static site.
- **MongoDB is authoritative.** `src/lib/db.ts` requires `MONGODB_URI` in production and refuses the in-memory fallback there. Development, test and preview modes may use an in-memory database seeded with 76 baseline policies. Unknown or missing `APP_MODE` fails closed.
- **Authentication uses Better Auth.** `src/lib/auth.ts` configures passwordless email through Resend, Google OAuth and passkeys, with database-backed rate limiting, trusted origins, secure cookies in production and disabled-account checks. A legal acceptance gate sits in front of participation.
- **Proposal wording is immutable.** `src/lib/proposal-revision.ts` creates SHA-256 hashed revisions with a parent revision. Opening the Decide stage binds the proposal to `ballotRevisionId`; votes store that revision ID. `src/lib/store.ts` locks substantive text once voting begins.
- **Ballot binding is reviewable.** `src/lib/ballot-binding.ts` requires a proposal, exact revision, external decision-event reference and review reason. The operation is idempotent, writes a `ballot_binding_events` audit row and never reassigns votes that name a conflicting revision.
- **Vote uniqueness is enforced in MongoDB.** `src/lib/vote-storage.ts` defines the unique index `one_current_proposal_vote_per_member_ballot` on `(ballotId, memberId)`. The legacy migration is read-only by default, refuses to guess between duplicate or conflicting records and fails startup if uniqueness cannot be installed.
- **Eligibility is branch-scoped.** `getProposalEligibility` requires active membership in the exact branch a ballot is scoped to. Following a branch does not qualify. Authenticated but unverified members can save a pending preference, which is not counted until an administrator verifies them.
- **Public reads are separate from authoring.** The `/api/v1` API returns published registry entries only, with ETags, keyset cursors and immutable version reads. Identifiable ballot records are limited to national administrators; other member reads redact identities, reasons and choices.
- **The software records the decision; it does not invent the threshold.** A ballot result is recorded with an external decision-event reference. Ratification requires a successful result for the exact revision and an authority branch. Engage explicitly does not infer constitutional thresholds.
- **Branch administration is delegated at the service boundary.** A branch administrator can manage only proposals and ballots whose governance authority and jurisdiction match the assigned branch. National administrators retain ratification and publication authority until branch ratification is explicitly decided.
- **Tests:** 26 source test files, 185 tests. A local run produced 170 passing, 15 skipped (they require a live MongoDB) and 0 failures. The passing set covers ballot binding, revision locking, branch eligibility, pending preferences, public redaction, migration safety, analytics boundaries, legal acceptance and site configuration.
- **No Signal or Horizon integration code exists in this checkout.** The brief describes those integrations as planned or in development. The page does not claim completion.

## Horizon: Wagtail, Astro and the content contract

Horizon is a Django and Wagtail theme on top of Underground CRM, with an Astro frontend using the Cloudflare adapter. The inspection covered 19 Django migrations, 13 Django test modules and 15 Astro frontend tests.

### Horizon findings

- **The CRM stays upstream.** `fusion/test/test_crm_compatibility.py` verifies the admin login paths and the person/tag relationship, and asserts that `/content-api/v2/people/` returns 404. The public content API does not expose people.
- **The frontend consumes a contract, not Wagtail.** `HORIZON_CONTENT_CONTRACT.md` and `fusion/horizon_contract.py` define `/horizon-api/v1/pages/`, `policies/`, `sitemap/`, `policy-feed/` and `policy-changes/`. The Astro `frontend/src/lib/horizon-content.ts` client uses those endpoints. It does not use Wagtail page IDs, StreamField values or image IDs.
- **Site scoping is enforced.** Page resolution requires a live and public Wagtail Site root, and nested Site roots are isolated. `HorizonSiteSettings` supplies navigation, join and donate actions, and the footer tagline.
- **Draft preview is a security boundary.** `fusion/preview.py` stores a selected unpublished revision behind a 120-second one-time token. Astro renders `/draft-preview/<token>/` with `no-store`, `noindex` and `no-referrer` headers. The token is consumed once, including under concurrent requests; HEAD does not consume it.
- **Indexability is opt-in.** Pages are indexable only when `HORIZON_INDEXABLE=true` and the request hostname matches `HORIZON_CANONICAL_HOSTNAME`. Otherwise pages are `noindex`, `robots.txt` disallows crawling and the sitemap is empty.
- **Policy is structured.** `fusion/models.py` defines policy domains, categories, typed T1 to T4 fields, status and version. The Astro frontend renders the catalogue and detail pages, adopted-only feeds, recorded-change feeds, a site sitemap and `llms.txt`.
- **The frontend runs on Cloudflare.** `frontend/astro.config.mjs` uses the Cloudflare adapter with `output: "server"`, a catch-all page route and policy, preview, sitemap, robots and `llms.txt` endpoints. Worker bindings are read through `cloudflare:workers`.
- **Tests:** 100 Django test methods across 13 modules, including contract, policy API, redirects, preview, Site settings, legacy blocks, splash pages, R2 uploads and CRM compatibility. The Astro frontend passes 15 of 15 tests with `astro check` at 0 errors, 0 warnings and 0 hints. The implementation plan records 72 passing Django tests at the policy and preview checkpoint. A local Django run was not repeated because this checkout has no Python virtualenv.
- **The Signal and Engage integrations are not in this checkout.** The brief describes them as in development. They are not described as complete.

## Transport, Zetto and Aometry corrections

### Transport Inequality Engine

The public methodology page (v1.0.0) confirms the published model:

- Frequency and coverage are weighted 50/50 at the stop level.
- An address looks at every scored stop within an 800m walk. The score is the best nearby service (70%) plus a diversity bonus (30%).
- A suburb's real Vicmap boundary is divided into 250m grid cells, scored like an address, and averaged by real population.
- Route scores weight frequency 45%, catchment population 25%, connectivity 20% and directness 10%.
- The published run covers 788 suburbs from the PTV GTFS feed processed 2026-07-12.

The public `TransportMap` repository is the Rust scoring toolkit. The branded live deployment is separate. The case study now uses the published methodology wording rather than the older "dasymetric" shorthand.

### Zetto

The public repository is an **Expo and React Native** app, not a Next.js app. The inspected source contains:

- Expo Router and NativeWind.
- Supabase authentication and session storage.
- A Gemini Live WebSocket connection. The code currently names `gemini-2.0-flash-exp`.
- Web audio capture and playback through `AudioContext`.
- A latency display in `useSession` using `Date.now()`.
- A single-sentence transcript and a weekly audit screen.

The README and specification describe per-word mastery, struggle-count persistence, furigana decay, JIT translation, a Cloudflare KV or Supabase skill map and a full weekly calibration algorithm. The source inspection found the design and transcript model, but not the completed persistence or calibration loop. The case study separates implemented from designed work. It does not claim Gemini 2.5 Flash is running, an AudioWorklet is used, or per-word mastery is stored.

### Aometry

The source inspection confirms the manifest, git install, `installedModules.json`, six-hour heartbeat, local-change skip and Express API with `X-API-KEY` and a CORS allowlist.

The runtime reload is coarser than the earlier copy claimed. `RuntimeModuleManager.reloadRuntime()` re-runs the event and command loaders. It does not create a per-module sandbox, explicitly unregister every previous listener or guarantee that one broken module cannot affect the process. The case study now states that limitation.

### Horizon and Sanity

The Horizon Astro frontend consumes a Wagtail-backed contract. A separate Sanity-based public site was audited in `HORIZON_RECLAIM_AUDIT.md` as a reference for the same CMS-neutral presentation boundary. It is not a second backend in the inspected Horizon checkout. The case study labels it as a separate reference source, not as a completed Horizon integration.

### Agent Quality Gate

The public repository `finneh4249/agent-quality` at commit `a8d5502` is an open-source TypeScript quality gate runner for coding agents:

- 19 passing Vitest unit and integration tests across 3 suites (`comparator`, `reporter`, `second-provider`).
- Headless Chrome and Lighthouse automation via Chrome DevTools Protocol.
- Dual-stack socket probing (IPv4 / IPv6) on local preview servers without host rewriting.
- Multi-run median scoring without upward rounding against category thresholds (Accessibility 95, SEO 95, Best Practices 95, Performance 90).
- Baseline regression comparator using isolated Git worktrees (`agent-quality compare [rev1] [rev2]`).
- Controlled investigation of Horizon repository history: proved that the 66/100 SEO score was caused by an intentional staging safeguard (`<meta name="robots" content="noindex" />`), scoring 100/100 when indexable.
- Hook compatibility matrix verified across Claude Code, Gemini CLI, OpenCode and Codex.

## Verified from private source vs publicly verifiable

| Claim | Classification |
|---|---|
| Agent Quality Gate is an open-source CLI with 19 passing tests and Git baseline comparison | Publicly verifiable |
| Agent Quality Gate was verified across Astro, React/Vite and backend/CLI targets | Publicly verifiable from repository tests and documentation |
| Signal 1.x is a Cloudflare Worker with Hono, D1 and KV, 43 migrations and 147 test files | Verified from private source |
| Signal 1.x is live at `signal.fusionparty.org.au` | Publicly verifiable |
| Signal 2.0 uses Bun, PostgreSQL, Drizzle and BullMQ's PostgreSQL backend | Verified from private source |
| Signal 2.0 has a verified sandbox deployment | Verified from private deployment documentation |
| Signal 2.0 is not a live cutover | Verified from private deployment documentation |
| Engage is Astro SSR with MongoDB and Better Auth | Verified from private source |
| Engage binds votes to immutable revisions and enforces one vote per member per ballot | Verified from private source and tests |
| Engage has 170 passing, 15 skipped and 0 failing tests locally | Verified from a local test run |
| Engage is live at `engage.fusionparty.org.au` | Publicly verifiable |
| Horizon is a Wagtail theme on Underground CRM with an Astro frontend | Verified from private source |
| Horizon has a versioned content contract, one-time draft preview and opt-in indexability | Verified from private source and tests |
| Horizon frontend passes 15 of 15 tests and `astro check` clean | Verified from a local run |
| Transport Score is live and has a public methodology and repository | Publicly verifiable |
| Zetto and Aometry repositories are public; Aometry has 46 stars and 6 forks | Publicly verifiable |
| Zetto is an Expo/React Native client with a Gemini Live WebSocket and web audio path | Verified from public source |
| Transport's methodology is v1.0.0 with 788 suburbs, 800m catchments and 250m population-weighted cells | Publicly verifiable on the methodology page |
| Aometry's runtime reload is a coarse loader re-run, not per-module isolation | Verified from public source |
| No usage, uptime, revenue or turnout metrics are claimed | Deliberate limitation |

## Claims removed or corrected

| Old claim or label | Treatment |
|---|---|
| "Technical Lead & AI Developer" metadata | Replaced with Senior Software Engineer / Forward Deployed Engineer |
| "Systems Architect" as primary identity | Removed |
| "Stealth Founder" | Removed |
| "Founder & Principal Engineer" at Axion Ventures | Changed to "Founder" |
| "Systems Architect (Open Source)" at Aometry | Changed to "Maintainer" |
| "Senior AI Evaluation Engineer & Systems Benchmarker" at DataAnnotation | Consolidated to "AI Code Analyst and Evaluator" |
| "99.9% uptime across 100+ McDonald's POS sites" | Rewritten as operations work without the uptime figure |
| "$640k in public funding" for PoliCRM | Removed; the page says the work supported campaign compliance without a quantified outcome |
| "75% cheaper than Gemini Live" | Removed; described as an architectural estimate, not a measured benchmark |
| "Zero lines written manually", "120+ iterations in 6 hours", "55 AI personas" | Removed with FinnehSpoof from the work index |
| "Cuts scaffolding from 2 days to 4 hours" | Removed from site copy |
| "Signal 2.0 is in development" with no distinction from 1.x | Corrected: 1.x is live, 2.0 is a separate sandbox-verified service |
| "Engage has TypeScript, Astro and MongoDB" with no governance detail | Corrected with ballot binding, revision locking, branch eligibility and vote uniqueness |
| "Horizon is a Wagtail content system" with no frontend detail | Corrected with the Astro contract, preview token and indexability controls |
| Zetto "Next.js 15", "AudioWorklet" and "Gemini 2.5 Flash" in the implementation | Corrected to Expo/React Native, `Date.now()` latency, and Gemini Live WebSocket naming `gemini-2.0-flash-exp` |
| Zetto "per-word mastery stored in Cloudflare KV" | Corrected to a designed/partial mastery system; Supabase authentication is implemented |
| Aometry "isolated module registry" and "hot reload without dropping listeners" | Corrected to a coarse runtime reload with no per-module sandbox |
| Transport "frequency, coverage and reliability" and "dasymetric weighting" | Corrected to the published methodology: frequency/coverage 50/50, 800m catchments, 250m population-weighted cells, route weights |
| Horizon "Wagtail and Sanity content sources" as one backend | Corrected: Wagtail is the inspected Horizon backend; Sanity is a separate reference site |

## Integration wording

| Relationship | Wording used |
|---|---|
| Signal 2.0 to Engage | Planned once Signal 2.0 is ready. No integration code exists in either repository. |
| Horizon to Signal and Engage | In development. No integration code exists in the inspected Horizon checkout. |
| Underground CRM to Horizon | Horizon is a theme on top of the CRM. Specific operational integrations must be verified individually. |
| Signal 1.x to Signal 2.0 | Separate systems with separate state and deployment. Signal 1.x remains live. |

## Assets

| Asset | Treatment |
|---|---|
| Headshot | Genuine owner-supplied `src/assets/images/me.png`, 1312 × 1199, with a dark purple background. Used with a 4:5 crop and on the Open Graph card. Not synthetic. |
| Transport cover | Real screenshot of the public Transport Score homepage, 1440 × 900. |
| Engage cover | Real screenshot of the public Engage homepage, 1440 × 900. |
| Other work covers | Deliberate typographic covers. No fabricated screenshots or fake UI. |
| Favicon and Open Graph image | Generated from the genuine headshot and the current role. |

## What remains unverified

- Signal 1.x production deployment revision, uptime, posting volume and cost.
- Signal 2.0 live cutover and live platform behaviour.
- Engage member counts, turnout, pass rates and adoption.
- Horizon production traffic and editorial adoption.
- Underground CRM operational integrations beyond the tested compatibility boundary.
- PoliCRM funding outcome and record volume.
- Zetto latency and cost benchmarks.
- Any ranking, traffic or conversion baseline. No analytics baseline was available.
