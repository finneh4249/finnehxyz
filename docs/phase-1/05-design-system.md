# 5. Design system specification

Direction: **Human Systems**. Terminal confidence, product clarity, notebook detail, a real person. The mockup sets the register, not the pixel values. This document replaces the mockup where accessibility, responsive behaviour or real content requires it.

Register: **brand**. The site is the product, so the design carries identity. It is not a SaaS dashboard.

## 1. Design principles

1. **One idea per band.** A section makes one point and offers one next step.
2. **Evidence over decoration.** Screenshots, code and numbers beat abstract gradients.
3. **Density with air.** Compact type and tight labels, then generous space between sections.
4. **One accent.** Purple marks action and emphasis. Green means live or verified. Nothing else competes.
5. **Motion is optional.** Every animation has a still equivalent.
6. **Nothing fake.** No invented UI, no synthetic portrait, no decorative dashboards.

## 2. Colour

All colours are OKLCH. Neutrals are tinted toward the brand hue (285) so the dark surfaces read as deep navy-violet rather than grey.

### Tokens

| Token | OKLCH | Hex reference | Use |
|---|---|---|---|
| `--color-bg` | `oklch(0.135 0.02 285)` | `#070710` | Page background |
| `--color-surface` | `oklch(0.175 0.024 285)` | `#0F0F1B` | Cards, header, footer |
| `--color-surface-2` | `oklch(0.215 0.028 285)` | `#181826` | Inputs, terminal blocks, code |
| `--color-line` | `oklch(0.32 0.03 285)` | `#313142` | 1px borders, dividers |
| `--color-text` | `oklch(0.965 0.006 285)` | `#F3F3F7` | Primary text |
| `--color-muted` | `oklch(0.74 0.02 285)` | `#A9A9B7` | Secondary text, labels |
| `--color-subtle` | `oklch(0.60 0.02 285)` | `#7F7F8C` | Meta text, large only on `surface-2` |
| `--color-accent` | `oklch(0.65 0.23 300)` | `#A761FF` | Primary action, links, emphasis |
| `--color-accent-hover` | `oklch(0.70 0.21 300)` | `#B478FF` | Hover and active |
| `--color-accent-ink` | `oklch(0.17 0.02 300)` | `#110D17` | Text on accent fills |
| `--color-terminal` | `oklch(0.80 0.17 155)` | `#4ADD8C` | Live status, verified, terminal prompts |
| `--color-warn` | `oklch(0.80 0.15 80)` | `#F0B135` | Planned, pending, caution |
| `--color-danger` | `oklch(0.65 0.22 27)` | `#F9423D` | Errors only |

### Measured contrast

Ratios computed from the token values, not estimated.

| Foreground | on `bg` | on `surface` | on `surface-2` | Verdict |
|---|---|---|---|---|
| `text` | 18.12 | 17.18 | 15.85 | AAA everywhere |
| `muted` | 8.64 | 8.19 | 7.55 | AAA everywhere |
| `subtle` | 5.08 | 4.81 | 4.44 | AA normal on bg and surface; large text only on surface-2 |
| `accent` | 5.54 | 5.25 | 4.84 | AA normal everywhere |
| `terminal` | 11.47 | 10.88 | 10.03 | AAA everywhere |
| `warn` | 10.55 | 10.00 | 9.22 | AAA everywhere |
| `accent-ink` on `accent` | 5.30 | | | AA normal |

Rules:

- Body text uses `text`. Never use `subtle` below 18.66px bold or 24px regular on `surface-2`.
- `accent` is for links, primary buttons and one emphasised word per heading. Not for body copy.
- `terminal` and `warn` never carry meaning alone. Pair with text or an icon.
- No pure black or pure white.
- Gradients are limited to one radial glow behind the hero portrait at 18% opacity and a 40% bottom scrim on project images for text contrast.

### Surfaces

| Level | Background | Border | Radius |
|---|---|---|---|
| Page | `bg` | none | n/a |
| Card | `surface` | 1px `line` | 14px |
| Inset | `surface-2` | 1px `line` | 12px |
| Overlay | `surface` at 96% + 12px backdrop blur | 1px `line` | 16px |

No drop shadows except the mobile menu and dialogs. Depth comes from surface steps and borders.

## 3. Typography

### Families

| Role | Family | Weights | Loading |
|---|---|---|---|
| Sans | Geist Sans (OFL) | 400, 500, 600 | Self-hosted variable woff2, subset latin, `font-display: swap`, preload 1 file |
| Mono | JetBrains Mono (OFL) | 400, 500 | Self-hosted woff2, subset latin, preload 1 file |

Two files, two families, three weights. The current site loads three Google families and twelve weights through a render-blocking `@import`.

If Geist is rejected, use Inter Variable. Do not mix a third family.

### Scale

| Token | Size | Line height | Tracking | Weight | Use |
|---|---|---|---|---|---|
| `display` | `clamp(2.5rem, 1.8rem + 3.6vw, 4.25rem)` | 0.98 | -0.03em | 600 | Hero H1 only |
| `h1` | `clamp(2rem, 1.5rem + 2.4vw, 3.25rem)` | 1.02 | -0.025em | 600 | Page titles |
| `h2` | `clamp(1.5rem, 1.2rem + 1.2vw, 2.125rem)` | 1.1 | -0.02em | 600 | Section headings |
| `h3` | `clamp(1.125rem, 1.05rem + 0.4vw, 1.375rem)` | 1.25 | -0.01em | 600 | Card titles, subsections |
| `body-lg` | `1.0625rem` | 1.7 | 0 | 400 | Hero subhead, lead paragraphs |
| `body` | `1rem` | 1.65 | 0 | 400 | Default |
| `small` | `0.875rem` | 1.55 | 0 | 400 | Meta, captions |
| `label` | `0.75rem` | 1.4 | 0.08em | 500 | Monospace labels, uppercase |
| `code` | `0.8125rem` | 1.6 | 0 | 400 | Code, terminal, tables |

Rules:

- Maximum measure: 68 characters for prose, 52 for case-study summaries.
- H1 and H2 do not end with a full stop unless the sentence needs one.
- No italic display headings. Italics are reserved for titles of works and code comments.
- No uppercase body text. Uppercase is for mono labels only.
- Tabular numerals for metrics and tables.

## 4. Spacing and layout

### Spacing scale

4px base: `4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128`. Tailwind's default 4px scale already matches. Do not add arbitrary values except fluid clamps.

| Context | Value |
|---|---|
| Section padding (vertical) | `clamp(4rem, 7vw, 7rem)` |
| Section heading to content | 32px |
| Card padding | 20px mobile, 24px desktop |
| Grid gap | 16px mobile, 24px desktop |
| Prose paragraph gap | 1.25em |

### Grid and container

| Breakpoint | Width | Columns | Gutter |
|---|---|---|---|
| Base | 320px+ | 4 | 20px |
| `sm` | 640px | 6 | 24px |
| `md` | 768px | 8 | 32px |
| `lg` | 1024px | 12 | 40px |
| `xl` | 1280px | 12 | 48px |

Container: `max-width: 1200px`, centred. Full-bleed sections keep the background; content stays in the container. The current 1800px container produces very long lines and oversized headings.

Hero split at `lg`: text 7 columns, portrait 5 columns, 48px gap. Portrait bleeds to the right edge only on `xl` and above.

## 5. Components

### Button

| Variant | Background | Text | Border | Hover | Active |
|---|---|---|---|---|---|
| Primary | `accent` | `accent-ink` | none | `accent-hover` | translateY(1px) |
| Secondary | transparent | `text` | 1px `line` | `surface-2`, border `accent` | translateY(1px) |
| Ghost | transparent | `muted` | none | `text`, underline | none |
| Danger | `danger` | `bg` | none | lighten 6% | translateY(1px) |

Spec: height 44px minimum, padding 12px 20px, radius 10px, font 500 at 0.9375rem, gap 8px for icons. Focus ring 2px `accent`, offset 2px. Disabled: 40% opacity, no hover. No shadow. No gradient.

### Link

Inline links use `accent` with a 1px underline at 0.18em offset. Hover removes the underline and uses `accent-hover`. Visited state is the same colour: this is a portfolio, not a wiki. External links get an arrow icon, not a new-tab icon.

### Tag

Mono `label` size, `surface-2` background, 1px `line`, radius 6px, padding 4px 8px, text `muted`. Maximum three per card, six per case study. Tags are not links.

### Card

`surface`, 1px `line`, radius 14px, padding 24px. Hover: border `accent` at 40%, no lift unless the whole card is a link; then translateY(-2px) over 150ms. Focus-within mirrors hover. Cards never contain more than one heading level.

### Section header

Eyebrow in mono `label` and `muted`, optional. H2. Optional right-aligned link with an arrow. No intro paragraph that restates the heading.

### Terminal block

Used once per page at most. `surface-2`, 1px `line`, radius 12px. Title bar with three 10px dots (`danger`, `warn`, `terminal`) and a mono label. Body in mono 13px, line height 1.7, `terminal` for prompts and `text` for values. Must be selectable text, not an image. Horizontal scroll on mobile, never clipped.

### Work card

Image 16:9, `object-fit: cover`, radius 12px, 1px `line`. Text below the image, not overlaid, except on the featured card. Title `h3`, one outcome line in `muted`, three tags, year in mono. Hover: border `accent`, image scale 1.02 over 200ms.

Featured card spans two columns at `lg` and uses a 21:9 image with a bottom scrim and overlaid text.

### Case study summary card

Sticky on `lg` at `top: 88px`. Fields: role, timeline, stack, status, repository. Definition list, mono labels, 12px gap. Status uses `terminal` for live, `warn` for in development, `muted` for archived.

### Form

Label above input, 14px `muted`. Input: 44px height, `surface-2`, 1px `line`, radius 8px, padding 0 12px, text `text`. Focus: border `accent`, ring 2px `accent` at 20%. Error: border `danger`, message below in `danger`, tied with `aria-describedby`. Help text in `subtle`. Submit aligned left, primary button. No placeholder-only labels. No floating labels.

### Table

Header row in mono `label`, `muted`, bottom border `line`. Rows 1px `line` between, 12px vertical padding. Numerals tabular. On mobile, tables become definition lists, not horizontal scroll, except the pricing comparison.

### Callout

`surface-2`, 1px `line`, 3px left border in `accent`, `terminal` or `warn`, padding 16px 20px, radius 8px. Title in `h3` size. One sentence of body maximum.

### Navigation

Sticky top, 64px height, `bg` at 92% with 12px backdrop blur and a 1px `line` bottom border. Brand left, five links centre, primary CTA right. Active link uses `text`; inactive `muted`. No underline animation.

Mobile: brand, menu button, CTA. Menu is a full-screen sheet with a close button, links at 20px, and direct email. Focus trap, `Escape` closes, body scroll locked.

### Footer

`surface`, top border `line`, four columns at `lg`, stacked below. 64px vertical padding. Small text `muted`. No newsletter form, no social icon row without labels.

## 6. Interaction states

| State | Treatment |
|---|---|
| Hover | Colour or border change, 150ms ease-out. No layout shift |
| Focus | 2px `accent` outline, 2px offset, visible on keyboard only |
| Active | 1px downward translation for buttons |
| Disabled | 40% opacity, `cursor: not-allowed`, no hover |
| Loading | Inline spinner in the button, label changes to "Sending", `aria-busy` |
| Success | Form replaced by confirmation text, `role="status"` |
| Error | Field-level message plus one summary at the top, `role="alert"` |

Motion: 120ms for colour, 150ms for transforms, 200ms for image scale. No spring, no bounce, no parallax. Everything is disabled under `prefers-reduced-motion: reduce`.

## 7. Responsive behaviour

| Element | Mobile (320 to 639) | Tablet (640 to 1023) | Desktop (1024+) |
|---|---|---|---|
| Header | Brand, menu, CTA | Brand, menu, CTA | Brand, 5 links, CTA |
| Hero | Stacked, portrait after status line, 16:10 crop | Stacked, 4:3 portrait | 7/5 split, 4:5 portrait |
| Capability row | 2 × 2 grid | 4 across | 4 across |
| Selected work | 1 card | 2 cards | 3 cards, featured spans 2 |
| Services strip | 1 column | 2 columns | 4 columns |
| Case study | Summary card below title | Summary card below title | Summary sticky right, 320px |
| Pricing | Stacked cards | 2 columns | 2 columns |
| Footer | Stacked | 2 columns | 4 columns |
| Tables | Definition lists | Definition lists | Table |

Test at 320, 375, 768, 1024, 1440 and 200% zoom. No horizontal scroll except the terminal block.

## 8. Headshot

The mockup portrait is not the owner. It reads as a synthetic studio image. It cannot be used.

### Requirements

- Real photograph of Ethan Cornwill, approved in writing.
- Minimum 1200px on the long edge, ideally 2000px.
- Plain or softly lit background that is not a competing pattern. The existing `ethan.jpg` has a bright cyan hexagon graphic that fights the palette.
- Neutral expression or slight smile, direct gaze, shoulders visible.
- Crop 4:5 on desktop, 1:1 on mobile. Eyes at roughly 40% from the top. Keep 8% headroom.
- No beauty retouching. Light colour correction only.

### Treatment

- 1px `line` border, radius 14px.
- Optional radial `accent` glow behind the image at 18% opacity, 400px radius, offset down and right.
- No duotone, no cut-out, no AI background replacement unless approved separately.
- Overlay annotation allowed: a small mono line and arrow, as in the mockup. Keep it to three words.

### Delivery

- AVIF and WebP, widths 400, 600, 900.
- Explicit `width` and `height`. `loading="eager"`, `fetchpriority="high"`, because it is the LCP element.
- Alt text: "Ethan Cornwill". Not "portrait of a software engineer".

Interim: use the existing photo cropped, with a `surface` panel behind it to contain the background, until a new shoot happens. Do not use the mockup portrait.

## 9. Project showcase patterns

1. **Real screenshot first.** Recreate nothing. If a project has no shareable screenshot, use a typographic cover: project name in `h2`, stack in mono, `surface-2` background, no fake UI.
2. **16:9 at 1200 × 675 minimum.** AVIF or WebP, under 180 KB.
3. **Text below the image**, except the featured card.
4. **One outcome line**, not a feature list.
5. **Three tags maximum.** Tech only. No "Featured" badge on every card.
6. **Status is honest.** "Live", "In development", "Open source", "Maintained", "Archived".
7. **Sensitive material:** blur or omit member data, tokens, internal hostnames and political material.
8. **Code excerpts** use a real `<pre><code>` block with `surface-2`, no syntax theme beyond two colours, no line numbers unless referenced in the text.

## 10. Accessibility requirements

Target: WCAG 2.2 AA, with AAA for body contrast where the palette allows.

- One `<h1>` per page. Heading levels never skip.
- Landmarks: `header`, `nav`, `main`, `footer`. One `main` per page.
- Skip link to `#main`, visible on focus.
- All interactive elements reachable by keyboard, in DOM order.
- Visible focus on every focusable element.
- Minimum target size 44 × 44px, or 24px with 24px spacing.
- No colour-only status. Pair `terminal` and `warn` with text.
- Form labels programmatically associated. Errors announced. Autocomplete attributes set.
- Images have alt text. Decorative images use `alt=""`.
- Video, if added, has captions and no autoplay.
- `prefers-reduced-motion` disables all non-essential motion.
- 200% zoom and 320px reflow without loss of content.
- Language set to `en-AU`.
- No text in images.
- Terminal blocks are text, not images.

Verification: axe DevTools on every template, keyboard pass, VoiceOver pass on Home, Work and Contact, and Lighthouse accessibility 100 before release.

## 11. Tailwind v4 implementation

Use Tailwind v4 through `@tailwindcss/vite`. Delete `tailwind.config.js`, `postcss.config.js` and `@astrojs/tailwind`. Tokens live in CSS.

```css
@import "tailwindcss";

@theme {
  --color-bg: oklch(0.135 0.02 285);
  --color-surface: oklch(0.175 0.024 285);
  --color-surface-2: oklch(0.215 0.028 285);
  --color-line: oklch(0.32 0.03 285);
  --color-text: oklch(0.965 0.006 285);
  --color-muted: oklch(0.74 0.02 285);
  --color-subtle: oklch(0.60 0.02 285);
  --color-accent: oklch(0.65 0.23 300);
  --color-accent-hover: oklch(0.70 0.21 300);
  --color-accent-ink: oklch(0.17 0.02 300);
  --color-terminal: oklch(0.80 0.17 155);
  --color-warn: oklch(0.80 0.15 80);
  --color-danger: oklch(0.65 0.22 27);

  --font-sans: "Geist", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;

  --radius-card: 14px;
  --radius-control: 10px;

  --container-content: 1200px;
}
```

Component classes live in `src/styles/components.css` and use `@utility` or plain CSS. No second token file. No `tokens.ts`. No daisyUI.

## 12. Do and do not

| Do | Do not |
|---|---|
| Use one accent for actions | Use purple on every heading |
| Let screenshots carry the proof | Describe what the screenshot already shows |
| Keep sections to one idea | Add a section intro that restates the heading |
| Use mono for labels and data | Set body copy in mono |
| Use 14px radius on cards, 10px on controls | Mix square and pill shapes |
| Animate 150ms colour changes | Parallax, boot overlays, scan lines |
| Show the real rate | Hide pricing behind "contact us" |
| Show a real face | Use a synthetic portrait |
| Mark planned work as planned | Imply an integration that does not exist |
