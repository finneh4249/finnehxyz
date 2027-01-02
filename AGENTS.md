# AGENTS.md

Project instructions for finneh.xyz, a static Astro site for Ethan Cornwill.

## Read first

- `docs/phase-3/jan-2027-refresh.md` for the January 2027 positioning refresh, evidence ledger, and portfolio curation rationale.
- `docs/phase-2/README.md` for the underlying Astro architecture and historical implementation record.
- `docs/phase-2.1/README.md` for the visual craft, motion system and before/after evidence.
- `docs/phase-2/evidence-audit.md` before changing claims about older projects.
- `docs/phase-2/verification.md` before declaring work verified.
- `docs/phase-2/approvals.md` before publishing unapproved testimonials or release changes.
- `.agents/skills/finneh-writing/SKILL.md` before drafting or editing articles in `src/content/writing/`.

Phase 1 in `docs/phase-1/` is the historical audit and plan. It explains why the site looks the way it does. Do not treat its superseded recommendations (for example, excluding shadcn) as current instructions.

## Stack

- Astro 7, static output.
- Tailwind CSS 4 through `@tailwindcss/vite`.
- Astro-native components. No React runtime on the public site.
- One OKLCH token set in `src/styles/global.css`.
- MDX collections for work, writing and notes.
- Cloudflare Pages, with Pages Functions in `functions/api/`.

## Commands

```bash
npm ci
npm run dev
npm run build
npm run check
npm run check:links
npm run check:seo
npm run check:redirects
npm run check:visuals
npm run verify
npm run preview:cf
npm run assets
```

Node 24, npm, committed `package-lock.json`. Do not introduce pnpm or yarn lockfiles.

## Content rules

- Work case studies: `src/content/work/*.mdx`. Frontmatter schema in `src/content.config.ts`.
- Project directory (open source, prototypes, research, internal tools): `src/data/projects.ts`.
- Work With Me (`/work-with-me/`): consolidates Axion Ventures, independent consulting (**A$150/hour ex GST**, **A$165/hour incl. GST**, GST-registered), and Staff/Senior/FDE roles. Do not duplicate Axion commercial pricing tables on `finneh.xyz`.
- Writing: `src/content/writing/*.mdx` (follow `.agents/skills/finneh-writing/SKILL.md`). Personal posts: `src/content/notes/*.mdx`.
- ADRs: `src/content/architecture/*.md`.
- Use local images through `astro:assets`. Never use `onerror` to hide a broken image.
- If a project has no real screenshot, use the typographic cover. Do not fabricate UI or screenshots.
- Do not publish unapproved testimonials, client logos, metrics, GST claims or synthetic portraits.

## Claim discipline

- Private source can substantiate a case study, but do not publish code, secrets, member data, internal hostnames or infrastructure details.
- Distinguish verified from private source, publicly verifiable, and unverified.
- Planned integrations stay planned. In-development integrations stay in development.
- Do not reintroduce removed claims such as "99.9% uptime", "$640k", "75% cheaper", "zero lines written manually", "Stealth Founder" or "Principal Engineer".

## Design rules

- One H1 per page, one canonical URL per indexable page.
- Use the token classes (`bg-bg`, `bg-surface`, `text-text`, `text-muted`, `text-accent`, `border-line`, `text-terminal`, `text-warn`, `text-danger`).
- Body text uses `text`, not `subtle`. `subtle` is for metadata on dark surfaces, not small text on `surface-2`.
- Minimum 44px targets for primary controls. Visible focus states. No colour-only status.
- Motion is optional. Respect `prefers-reduced-motion`.
- Keep decorative effects minimal: one hero glow, typographic covers, borders and surface steps.

## Verification

Before calling a change done:

1. `npm run check`
2. `npm run build`
3. `npm run check:links`
4. `npm run check:seo`
5. `npm run check:redirects`
6. `npm run check:visuals`

If the change affects interaction or layout, run axe and a browser check. Do not hide failing checks. Do not report an unverified result as verified.

## Deployment

Production deployment is not authorised without separate owner approval. Work on a branch, use a Cloudflare preview, and keep redirects in the same release as the routes they point to.

The contact form reports success only after the mail provider accepts the message. If `RESEND_API_KEY`, `ENQUIRY_TO` or `ENQUIRY_FROM` is missing, keep the direct email fallback and do not fake delivery.
