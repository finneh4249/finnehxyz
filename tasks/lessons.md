# Lessons Learned — finneh.xyz & Global Agent Tools

- Always keep quality gate reports and caches outside client/application repositories (`~/.agent-quality/` instead of `.lighthouseci/` inside audited projects).
- Distinguish non-web projects (`not_applicable`) from configuration failures (`not_configured`) and runtime execution errors (`execution_failure`).
- Always use precise mathematical comparison for thresholds without upward rounding (e.g., 94.9 fails a 95.0 threshold).
- Agent hooks must guard against recursion and avoid duplicate runs on unchanged git trees.
- Never wrap shared diagrams in single-use `.astro` files merely to carry static data; declare data in MDX and pass it directly to Level 2 reusable patterns (`FlowDiagram`, `ComparisonGrid`, `LayerStack`).
- All shared editorial and diagram components must perform fail-fast prop assertion checks so missing or malformed inputs fail with clear error messages rather than unhandled SSR `TypeError` crashes during production builds.
- Collection item ordering should be flexible and non-cascading (`order: z.number().default(999)` with year/title tie-breakers), so inserting a project requires modifying only that project's file.
- Derived counts (e.g. `formatWorkCount`) and dynamic service proof bindings eliminate manual synchronization debt across page headers, meta descriptions, and navigation cards.
- When documenting a research project, read its ADRs and purpose/hypothesis docs first and clearly separate the experimental apparatus from the central research hypothesis—never let implementation details turn a research case study into a product page.
