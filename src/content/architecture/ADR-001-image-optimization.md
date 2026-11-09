---
title: "ADR-001: Self-hosted images through Astro's asset pipeline"
description: "Use Astro's image pipeline for local assets, with explicit dimensions and no onerror fallbacks."
status: "ACCEPTED"
date: 2025-11-27
updatedDate: 2026-11-09
author: "Ethan Cornwill"
tags: ["Architecture", "Performance", "Images", "Astro"]
---

## Context

An earlier version of this record claimed the site had migrated to Astro's `<Image />` component. It had not. Production still used raw `<img>` tags, several image paths returned 404, and project cards hid the failure with `onerror`. The favicon and Open Graph image pointed at the same missing file.

The problem was not the decision. It was that the decision was recorded without being implemented or verified.

## Decision

All content images are local assets imported through Astro's asset pipeline. Pages use `<Image />` from `astro:assets` with:

- explicit width and height, or an aspect-ratio container;
- responsive `widths` and a `sizes` value;
- WebP output for photographic content;
- meaningful alt text, or `alt=""` for decoration;
- no `onerror` handlers.

The genuine headshot is stored in `src/assets/images/`. Project covers that have no real screenshot use a typographic cover rendered in HTML rather than a fabricated image.

## Consequences

### Positive

- The build fails if an imported asset is missing, instead of shipping a broken image.
- Images have dimensions, so they no longer collapse or shift the layout.
- Modern formats and responsive sources are generated once at build time.
- The favicon and Open Graph image are real files in `public/`, checked by the build.

### Negative

- Content authors must import images rather than pasting a public path.
- The build is slower when many image variants are generated.
- A genuine screenshot still has to be supplied for a project before it can look like one.

## Status

Accepted and implemented in the Phase 2 redesign. The production build is checked for asset references and broken paths.
