---
title: "ADR-003: Human Systems redesign"
description: "Why the site was rebuilt around one positioning, one offer and evidence-backed work."
status: "ACCEPTED"
date: 2026-11-09
author: "Ethan Cornwill"
tags: ["Architecture", "Design", "Content", "Migration"]
---

## Context

The previous site was visually distinctive and commercially unclear. It presented three identities ("Technical Lead & AI Developer", "Systems Architect" and "Stealth Founder"), had no services or pricing page, and offered no contact form. The strongest evidence was a set of project pages whose images returned 404 in production. The homepage had three `<h1>` elements and duplicated structured data. Search fundamentals were absent.

The audit, information architecture, copy deck, design system and migration plan are in `docs/phase-1/`.

## Decision

The site is rebuilt as one professional identity with two explicit next steps: start a project, or hire me.

- Primary identity: Senior Software Engineer / Forward Deployed Engineer.
- Commercial offer: A$150/hour, or a fixed-scope quote based on scope and requirements.
- Information architecture: Home, Work, Services, Pricing, About, Writing, Contact, with Resume, Architecture and Notes as secondary pages.
- Visual direction: Human Systems. Near-black and deep navy surfaces, a purple accent, restrained green for live states, Geist for prose and JetBrains Mono for technical detail.
- Project routes move from `/projects/` to `/work/`; writing moves from `/blog/` to `/writing/`; personal posts move to `/notes/`.
- The `/secret/` page, boot sequence, command palette, GitHub activity widget, AdSense and GA4 are retired.
- Analytics are Cloudflare Web Analytics plus Google Search Console, with a first-party beacon for conversion clicks.
- The contact form posts to a Cloudflare Pages Function. It reports success only after the endpoint accepts the submission. If email delivery is not configured, it says so and gives the direct email address.

## Consequences

### Positive

- A visitor can identify the role, the offer and the next step in one screen.
- Case studies carry the technical evidence; the homepage stays short.
- One token system, one navigation component and one metadata component replace duplicated implementations.
- Retired URLs 301 to relevant destinations, preserving inbound links.
- The site has a sitemap, robots file, canonical URLs and one structured-data graph per page.

### Negative

- Some project pages are deliberately thinner than the old archive because the evidence does not support more.
- The Engage, Horizon and Underground CRM pages describe private repositories without public code.
- The headshot is a genuine but low-resolution 1024px image with a busy background. A new photograph is recommended.
- The GST-inclusive claim is not published until registration and invoicing are verified.
- The Stewart testimonial is not published.

## Status

Accepted. Implementation complete on the Phase 2 branch. Production deployment is gated on owner release approval.
