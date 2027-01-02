# Phase 3: January 2027 Portfolio Refresh (`redesign-v6`)

Branch: `redesign-v6` (base commit `2ffa00a`).  
Issue: [`finneh4249/finnehxyz#32`](https://github.com/finneh4249/finnehxyz/issues/32).  
Status: Implemented locally on `redesign-v6`. **Production (`main`) unchanged.**

---

## 1. Key Positioning & Owner Guardrails

- **Identity:** Ethan Cornwill is a **Senior Software Engineer** and **Forward Deployed Engineer**, and **Founder of Axion Ventures** (`https://axionventures.com.au`).
- **Three clear outcomes:** draw teams to **Axion Ventures**, attract **direct consulting** enquiries, and convert **Staff / Senior / Forward Deployed Engineer** roles.
- **Commercial boundary:** Axion Ventures' products, service tiers, and commercial pricing stay on `axionventures.com.au` rather than being duplicated on `finneh.xyz`.
- **Consulting rate:** **A$150/hour excluding GST (A$165/hour including GST)** — Ethan is registered for GST. Fixed-scope engagements are quoted separately in writing.
- **Editorial discipline:** Factual and verifiable without ritual self-sabotaging disclaimers ("Not proven here...", feature-branch test-failure warnings, "partly a learning exercise"). Operations experience (ALDI and McDonald's) is retained and framed accurately as frontline commercial and operational grounding for Forward Deployed Engineering.
- **Voice:** Direct, human, Australian English, zero repeated cliché slogans, zero numbered eyebrow counters, zero contrived terminal widgets.

---

## 2. Information Architecture: Keep / Merge / Retire

| Route / Item | Decision | Notes |
|---|---|---|
| `/` | Keep & rewrite | Personal hero ("Ethan Cornwill"), role line, 4 featured case studies, crisp approach + 3-path cards (Axion, Consulting, Roles) |
| `/work/` | Keep & expand | Split into **Featured case studies** (4), **Selected case studies** (6), and **Project directory** (11 smaller/experimental projects) |
| `/work-with-me/` | **New (merged)** | Replaces `/services/` and `/pricing/`; covers Axion Ventures, independent consulting (A$150/hr ex GST / A$165/hr incl. GST), and Staff/Senior/FDE roles |
| `/services/`, `/pricing/` | **Retired** | Removed from `src/pages/`; no 301 redirects added because the redesign had never been publicly deployed |
| `/writing/` & `/writing/*` | Keep | Engineering essays and notes; `relatedBySlug` updated away from retired routes |
| `/about/` | Keep & rewrite | Leads with Axion Ventures, MagnetLab, and agent-assisted engineering; integrates McDonald's (~11 sites) and ALDI as FDE context |
| `/resume/` | Keep & refine | Engineering & studio leadership first, Operations & commercial leadership second; print-friendly |
| `/contact/` | Keep & expand | Form `type` selector now supports `project`, `axion`, and `career` (matched in `functions/api/enquiry.js`) |
| `/notes/`, `/architecture/` | Keep | Secondary links preserved in footer so existing routes and SEO equity remain intact |
| `Terminal.astro`, `ServiceList.astro`, `ProcessTimeline.astro` | **Retired** | Removed alongside `/services/` and `/pricing/` (no remaining imports) |
| `pnpm-lock.yaml`, `pnpm-workspace.yaml` | **Removed** | Repo standard is Node 24, npm, and `package-lock.json` |

### Header navigation

`Work` · `Work with me` · `Writing` · `About` · `Resume` + `Contact` button.

---

## 3. Evidence Ledger & Portfolio Curation

### A. Featured Case Studies (Homepage + Top of `/work/`)

| Project | Repo / Artifact | Role | Status | Verified Evidence | Privacy Risk | Decision |
|---|---|---|---|---|---|---|
| **SlopCheck** | `Axion-AU/slopcheck`, `Axion-AU/slopcheck-action`, `slopcheck.axionventures.com.au` | Founder, architecture, implementation | Live product | 4-area shared static engine, 250 GitHub / 500 local ZIP browser caps, 1,500–2,500 full-tree files, A$79 incl. GST PDF report with auto-refund on failed fulfilment, MIT GitHub Action | Low (public product & repos) | **Featured (#1)** — strongest commercial + technical proof |
| **Beyond Inference** | `Axion-AU/beyond-inference` (`docs/icm/*`, `docs/adr/0001–0005`, `docs/BENCHMARKS.md`) | Research lead & systems engineer | Active research (apparatus verified; hypothesis unproven) | Research initiative testing whether procedural knowledge, lossless memory, deterministic execution, verification, and cognitive subsystems can augment inexpensive models outside weights. Blood `v0.0.30` harness is the experimental apparatus (`622` est. token overhead, `84/84` deterministic tests, 2 `live_unscripted` zero-spend runs on `gemini-3.5-flash-lite`); Tier 3 ablations against `NullCognitive` remain pending | Low (public repo; no API keys or internal hostnames published) | **Featured (#2)** — core AI systems research positioning |
| **Axion Autonomous Operations** | `Axion-AU/operations` (`PROTOCOL.md`, `ORGANISATION.md`, `SPARC.md`) | Founder & protocol author | Internal operations | GitHub Issues async bus, `EXPECTS`/`DEPTH` headers, depth-3 escalation limit, claim-and-yield, reaction-only acks, SPARC outcome acceptance, human escalation boundary | Medium (private repo; **zero** hostnames, secrets, emails, or client data published) | **Featured (#3)** — differentiates Ethan as builder/operator of an autonomous software company |
| **Transport Inequality Engine** | `Axion-AU/TransportMap`, `transportscore.fusionparty.org.au` | Architecture, data pipeline, frontend, deployment | Live | v1.0.0 public methodology, 788 suburbs, PTV GTFS 2026-07-12, 250m grid cells, 800m walks, client-side Nominatim privacy boundary | Low (public live tool & repo) | **Featured (#4)** — strong Rust + data + privacy proof |

### B. Selected Case Studies (`/work/`)

| Project | Repo / Artifact | Role | Status | Portfolio Rationale |
|---|---|---|---|---|
| **Signal** | `Fusion-Party-Aus/social-media-meat-grinder`, `Fusion-Party-Aus/Signal` | Architecture, implementation, deployment | 1.x live · 2.0 sandbox | Retained (demoted from featured to make room for current Axion flagships); removed noisy feature-branch failing-test badge while keeping accurate 1.x/2.0 split |
| **Engage** | `Fusion-Party-Aus/Engage` | Architecture and implementation | Live | Retained; strong MongoDB uniqueness, immutable proposal revision, and branch-scoped auth story (170 passing tests locally) |
| **Agent Quality Gate** | `finneh4249/agent-quality` | Architecture and implementation | Open source (`v0.2`) | Retained; strong Lighthouse/CDP + Git worktree regression attribution proof (19/19 Vitest tests, 4 agent hook adapters) |
| **Horizon** | `Fusion-Party-Aus/Horizon` | Architecture and implementation | In development | Retained; now also absorbs the Underground CRM boundary context after retiring the standalone Underground CRM page |
| **PoliCRM** | `Axion-AU/PoliCRM` | Architecture, implementation, operations | Maintained | Retained; updated with public repo link (`Axion-AU/PoliCRM`) while member data remains private |
| **Aometry** | `Aometry/Aometry` | Creator and maintainer | Open source | Retained; 46 stars, 6 forks, external contributors; removed self-undermining phrasing |

### C. Project Directory (`/work/#directory`, `src/data/projects.ts`)

| Project | Kind | Year | Source | Visibility |
|---|---|---|---|---|
| QuarantineCheck | Open source | 2026 | `Axion-AU/quarantinecheck` | Public link |
| After the Cut | Open source | 2026 | `finneh4249/after-the-cut` | Public link |
| Bloodscape Navigator | Research | 2026 | `Axion-AU/Bloodscape` | Public link |
| Axion Sites & Previews | Internal tooling | 2026 | Private (`Axion-AU/axion-sites-previews`) | No link, no prospect/client data |
| Axion Artefact Review | Internal tooling | 2026 | Private (`Axion-AU/axion-artefact-review`) | No link |
| Life at Axion / Content Studio | Creative engineering | 2026 | `axionventures.com.au/life-at-axion` | Public Axion link |
| Encore | Prototype | 2026 | Private (`Axion-AU/Encore`) | No link |
| Forge | Prototype | 2026 | Private (`Axion-AU/Forge`) | No link |
| Zetto | Prototype | 2025–2026 | `Axion-AU/zetto` | Public link (demoted from standalone case study) |
| Nexus | Prototype | 2025–2026 | `axionventures.com.au/ventures/nexus` | Public Axion link |
| Greenery | Open source | 2027 | `finneh4249/greenery` | Public link |

### D. Retired Case Studies & Redirects

- **`src/content/work/zetto.mdx`:** Retired; moved into Project Directory. `/projects/zetto` now redirects `301` to `/work/`.
- **`src/content/work/underground-crm.mdx`:** Retired; boundary remains documented inside `horizon.mdx`. `/projects/underground-crm` now redirects `301` to `/work/horizon/`.

### E. Explicit Exclusions

- **Bundlebound (`Axion-AU/bundlebound`):** Deliberately excluded per owner decision pending clearer proof of practical utility.
- **Forked repositories** (not claimed as original authored work): `finneh4249/multica`, `finneh4249/lateralus-lang`, `finneh4249/stop-slop`, `finneh4249/TransportVic2`, `finneh4249/transportvalues`, `finneh4249/colourful_fusion_theme`, `finneh4249/awesome-ciandcd`, `Axion-AU/awesome-vibe-coding`, `Axion-AU/awesome-ai-coding-tools`, `Axion-AU/TUP-Transit`.
- **Superseded / temp repos:** `Axion-AU/content-studio` (superseded by `content-studio-universe`), `Axion-AU/slopcheck-action-e2e`, `Axion-AU/keepstride` (empty), `finneh4249/axion-video-staging-tmp`, `finneh4249/Bogo-Sort`.

---

## 4. Deferred Writing Pipeline & New Agent Skill

Per owner direction, the autonomous writing/SEO CI pipeline and pilot PR from Issue #32 are **deferred** pending a future CMS migration operated by Axion Editorial.

Instead, a reusable agent skill has been added at [`.agents/skills/finneh-writing/SKILL.md`](../../.agents/skills/finneh-writing/SKILL.md) covering:

- CMS-independent editorial standards (audience, Australian English voice, AntiSlop discipline, evidence traceability, privacy boundaries, SEO).
- Exact repository adapter matching `src/content.config.ts`, `src/pages/writing/[...slug].astro`, `src/pages/writing/index.astro`, `src/pages/rss.xml.ts`, and `npm run verify`.

---

## 5. Verification

Verified locally on `redesign-v6` on 2 January 2027. **No production deployment was run.**

| Check | Result |
|---|---|
| `npm run test` | 7/7 pass |
| `npm run check` (`astro check`) | 76 files, 0 errors, 0 warnings, 0 hints |
| `npm run build` | 35 pages built in 2.36s |
| `npm run check:links` | 41 unique internal URLs across 35 pages, 0 broken targets |
| `npm run check:seo` | 30 indexable pages, 5 noindex pages, one H1 and valid metadata on each |
| `npm run check:redirects` | 64 rules, 38 baseline routes accounted for |
| `npm run check:visuals` | 10 case studies validated against shared contracts |
| Dead link & copy/privacy grep audit | Clean (zero `/services`, `/pricing`, `/work/zetto`, `/work/underground-crm`, banned clichés, `Bundlebound`, internal hostnames, or secrets) |
| Headless Chrome CDP check (320px, 390px, 1440px) | 0 console/runtime errors, 0 horizontal overflow, 0 broken images, mobile menu opens & closes cleanly, `/resume/` print styles hide header/footer/breadcrumbs/print button |
