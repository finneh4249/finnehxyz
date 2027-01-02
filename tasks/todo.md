# Agent Quality Gate v0.2 + finneh.xyz Portfolio Integration — Tasks

## Workstream A: Horizon SEO Diagnosis & Attribution
- [x] Inspect Horizon Git history, authors, and commit boundaries to identify Owen's baseline <!-- id: a1 -->
- [x] Create isolated checkout / worktree of Owen's baseline <!-- id: a2 -->
- [x] Run controlled audit on Owen's baseline with identical Chrome/Lighthouse settings <!-- id: a3 -->
- [x] Run controlled audit on current implementation and inspect exact failed audit IDs (`document-title`, `meta-description`, `robots-txt`, etc.) <!-- id: a4 -->
- [x] Produce comparative findings table (SEO score, failed audits, environment differences, attribution) <!-- id: a5 -->

## Workstream B: Actionable Lighthouse Findings (AQG)
- [x] Extend observation and finding schemas in `src/types.ts` (auditId, title, explanation, element/url, weighting, diagnostics, severity) <!-- id: b1 -->
- [x] Update `LighthouseProvider` in `src/providers/lighthouse.ts` to retain and normalize structured findings <!-- id: b2 -->
- [x] Update terminal and Markdown reporters to display rich actionable findings with element/URL snippets <!-- id: b3 -->
- [x] Preserve full raw Lighthouse JSON artifact alongside summary reports <!-- id: b4 -->
- [x] Add unit tests for normalized finding extraction <!-- id: b5 -->

## Workstream C: Baseline Comparison & Regression Attribution (AQG)
- [x] Implement Git revision resolver (working tree vs revision, or revision vs revision) in AQG <!-- id: c1 -->
- [x] Implement fine-grained regression classifier: New, Existing, Resolved, Worsened, Improved, Inconclusive <!-- id: c2 -->
- [x] Implement tolerances for noisy performance metrics and deterministic individual audit comparisons for SEO/A11y <!-- id: c3 -->
- [x] Enhance CLI with `agent-quality compare [rev1] [rev2]` and `--compare-with <rev>` <!-- id: c4 -->
- [x] Add unit and integration tests for comparison and regression classification <!-- id: c5 -->

## Workstream D: Agent Hook End-to-End Verification
- [x] Verify Claude Code hook (`Stop` in `~/.claude/settings.json`) <!-- id: d1 -->
- [x] Verify Gemini CLI hook (`AfterAgent` in `~/.gemini/settings.json`) <!-- id: d2 -->
- [x] Verify Codex hook (`Stop` in `~/.codex/hooks.json`) <!-- id: d3 -->
- [x] Verify OpenCode hook (`session.idle` plugin in `~/.config/opencode/plugins/`) <!-- id: d4 -->
- [x] Test recursion protection, dirty tree handling, and deduplication <!-- id: d5 -->
- [x] Document verified hook compatibility matrix in `docs/AGENT-INTEGRATION.md` <!-- id: d6 -->

## Workstream E: Provider Architecture Validation
- [x] Implement a lightweight test-only second provider (e.g. `SyntheticA11yProvider` or `BundleBudgetProvider`) <!-- id: e1 -->
- [x] Test multi-provider execution, observation aggregation, and policy evaluation <!-- id: e2 -->
- [x] Verify architectural seam: second provider runs with zero changes to `LighthouseProvider` <!-- id: e3 -->

## Workstream F: finneh.xyz Portfolio Case Study & Integration
- [x] Add case study MDX: `src/content/work/agent-quality-gate.mdx` with personal framing, architecture decisions, and real-world evidence <!-- id: f1 -->
- [x] Create visual assets/diagrams in `src/components/case/` (`AqgReportVisual`, `AqgHorizonAttribution`) <!-- id: f4 -->
- [x] Implement architecture correction to stop portfolio maintenance debt: <!-- id: arch1 -->
  - [x] 1. Centralize work collection helpers in `src/utils/work.ts` (stable sorting, derived counts, service relations) <!-- id: arch2 -->
  - [x] 2. Update schema in `src/content.config.ts` for flexible/optional `order` and `service` relation <!-- id: arch3 -->
  - [x] 3. Harden `DecisionIndex.astro`, `MetricsLedger.astro`, `FlowDiagram.astro`, etc., with runtime prop validation and resilient fallbacks <!-- id: arch4 -->
  - [x] 4. Remove hardcoded project proofs from `src/data/site.ts` and derive from `work` collection <!-- id: arch5 -->
  - [x] 5. Derive case study counts dynamically in `src/pages/work/index.astro` <!-- id: arch6 -->
  - [x] 6. Enhance `scripts/check-case-visuals.mjs` to validate all MDX case-component props statically <!-- id: arch7 -->
  - [x] 7. Add automated regression tests for project insertion, sorting, and contract validation (`scripts/test-work-system.mjs`) <!-- id: arch8 -->
- [x] Coordinate with hero/motion work (preserve `LivingTopology` and `index.astro` hero changes without overwriting) <!-- id: f5 -->

## Workstream G: Full Verification & Release Discipline
- [x] AQG: Run `tsc`, unit tests, integration tests, CLI audits <!-- id: g1 -->
- [x] finnehxyz: Run `npm run verify` (`npm test`, `npm run check`, `npm run build`, `npm run check:links`, `npm run check:seo`, `npm run check:redirects`, `npm run check:visuals`) and `agent-quality audit` <!-- id: g2 -->
- [x] Verify atomic conventional commits in both repositories <!-- id: g3 -->
- [x] Complete final review documentation and document technical debt <!-- id: g4 -->
