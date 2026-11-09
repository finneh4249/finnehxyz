# Case study visual system

Status: implemented and verified on the `phase-2/human-systems` branch. No production deployment.

Signal is the reference implementation, not the scope. Every published case study now has project-specific visual explanation, and the acceptance gate is automated where it can be.

## Shared components

| Component | Purpose |
|---|---|
| `CaseFigure` | Figure frame with an eyebrow, title, description, caption and a single text alternative. |
| `FlowDiagram` | Numbered actor-to-actor sequence for pipelines, lifecycles and failure paths. |
| `ComparisonGrid` | Two- or three-column decision and trade-off comparison. |
| `LayerStack` | Layered architecture and integration boundaries. |
| `StateTrack` | Ordered stages for participation, progression or lifecycle. |

Signal also keeps its editorial visual layer: `SignalArchitectureMap`, `MetricsLedger`, `ConstraintNote`, `DecisionIndex` and `CodeExcerpt`. Those were authored concurrently and are preserved. They share the same tokens, typography and spacing as the shared components.

## Audit matrix

| Case study | Strongest technical story | Visuals | Composition | Source basis |
|---|---|---|---|---|
| Transport Inequality Engine | GTFS corpus to stop, cell and suburb scores, with browser-only geocoding. | Data pipeline; access model; privacy boundary. | Flow plus two comparisons. | Public methodology v1.0.0, live tool, public scoring toolkit. |
| Signal | Three architectures and a durable publication path with visible failure. | Generation comparison; publication sequence; approval comparison; system map; evidence ledger; constraints; decision index; code excerpt. | Editorial figure series plus SVG map. | Private source and documentation; Signal 1.x live; 2.0 sandbox. |
| Engage | Ballot integrity and branch-scoped governance. | Participation journey; ballot lifecycle; authority boundary. | Stage track, flow and three-column comparison. | Private source, commit `99a9ea0`; 185 tests. |
| Horizon | CMS-neutral presentation contract and permission-checked preview. | Content-source boundary; preview sequence; policy registry. | Layer stack, flow and comparison. | Private source, commit `c622a50`; Wagtail implementation, Sanity reference audited separately. |
| Zetto | Real-time voice client with a clearly partial learning system. | Implemented-versus-designed comparison; voice loop. | Comparison plus flow. | Public source, commit `9ba38e7`; Expo, Gemini Live WebSocket, web audio. |
| PoliCRM | Local-first electoral verification with encrypted PII. | Verification flow; security model. | Flow plus three-column comparison. | Documented architecture; source and member data private. |
| Underground CRM | Library, theme and independent-app boundaries; contribution scope. | Organisational boundary; contribution boundary. | Three-column and two-column comparisons. | Horizon integration docs and compatibility tests; CRM source not in workspace. |
| Aometry | Manifest-driven extensions with a deliberate coarse reload boundary. | Module pipeline; core/module/dashboard boundary. | Flow plus comparison. | Public source, commit `4fe2422`. |

## Acceptance gate

A case study visual is accepted only when all of these are true:

1. The work page renders at least one figure with a `<figcaption>`.
2. `npm run check:visuals` passes. It checks that every work page imports and renders a visual, that diagram components use `CaseFigure` with a caption, and that other figures have a `<figcaption>` or are documented editorial furniture.
3. At 390px and 1440px the page has no horizontal overflow.
4. axe-core reports no WCAG 2.2 A/AA violations at either width.
5. Diagrams are HTML text, or SVG with `<title>` and `<desc>`. No meaningful diagram is text baked into a raster image.
6. The visual explains a real decision, flow, boundary, trade-off or outcome. It is not decoration.
7. Genuine screenshots are used only where they exist. Missing screenshots use a deliberate typographic cover, never a fabricated UI.
8. Implemented, partial, planned and private-source claims are visibly distinct.
9. Motion is optional. The Signal topology map pauses when offscreen or when the document is hidden, and the global reduced-motion rule disables non-essential animation.
10. The evidence audit records the source basis and the limits.

## Verification

Run on 2026-11-09 against the final build:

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

`npm run check:visuals` reports 8 case studies and 24 visual components. `npm run check:links`, `check:seo` and `check:redirects` remain green.

Two layout defects were found and fixed during verification:

- The prose column could expand to its min-content width on mobile because it was a grid item. `min-width: 0` and `width: 100%` now keep the column at the viewport width.
- Long inline code identifiers forced a 417px layout viewport on the Engage page. Inline code now wraps anywhere; block code still scrolls.
- The Signal code excerpt was horizontally scrollable but not keyboard-focusable. It now has a tab stop, and the shared prose script adds a tab stop to any overflowing `pre`.

## Corrections made with the visuals

| Project | Correction |
|---|---|
| Zetto | The current implementation is Expo/React Native, not Next.js. The code uses `Date.now()` latency and a Gemini Live WebSocket naming `gemini-2.0-flash-exp`. Per-word mastery, furigana decay, JIT translation and the KV/Supabase skill map are designed or partial, not shipped. |
| Aometry | The runtime reload re-runs the event and command loaders. It is not a per-module sandbox and does not guarantee listener cleanup or process isolation. |
| Transport | The case study now uses the published methodology: frequency/coverage 50/50, 800m catchments, 250m population-weighted cells, route weights, 788 suburbs, GTFS 2026-07-12. |
| Horizon | Wagtail is the inspected Horizon backend. The Sanity site is a separate reference for the same CMS-neutral boundary, not a second Horizon backend. |

## Remaining limits

- PoliCRM and Underground CRM source is private or absent from the workspace. Their diagrams describe documented architecture and tested boundaries, not public code.
- Zetto has no genuine application screenshot in the repository. The page uses diagrams and a typographic cover rather than a fabricated UI.
- No usage, latency, uptime or adoption metric is claimed.
