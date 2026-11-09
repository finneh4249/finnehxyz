# Remaining approvals and unverified claims

Phase 2 implementation is complete on the branch. The following items remain gated.

## 1. GST

**Status:** pending verification. The owner selected GST-inclusive presentation, but registration and invoicing arrangements were not verified.

**What is published:**

- `A$150 / hour`
- `Custom quote based on scope and requirements`
- `GST treatment is confirmed in the written quote. Nothing is charged before the scope and price are agreed.`

**What is not published:** "including GST", "plus GST", or any other GST representation. A$150/hour is not described as inclusive or exclusive. Do not add the inclusive claim until the owner confirms registration and invoicing.

## 2. Headshot

**Status:** resolved with a genuine owner-supplied photograph.

`src/assets/images/me.png` is a real photograph, 1312 × 1199, with a dark purple background that matches the site palette. It meets the 1200px minimum long edge and is used for the hero, the About page and the Open Graph card. A larger studio original may still be useful for print or future crops, but it is not required for this release.

No synthetic portrait was used. No AI-generated person was substituted. The old 1024px `ethan.jpg` was removed.

## 3. Stewart testimonial

**Status:** pending. Not published.

No testimonial component is displayed. The site works without testimonials. A real, approved quote can be added later, but do not invent, paraphrase or publish an unapproved quote.

## 4. Project evidence

**Status:** source audit complete.

Signal, Engage and Horizon were inspected in their sibling source repositories. The case studies now distinguish the original Meat Grinder, Signal 1.x and Signal 2.0; describe Engage's ballot binding and revision model; and describe Horizon's Wagtail contract and Astro frontend. See [evidence-audit.md](./evidence-audit.md).

Limitations that remain:

- The Signal, Engage and Horizon repositories are private.
- No member data, credentials, internal hostnames or personal information were published.
- Signal 1.x is live; Signal 2.0 is verified in sandbox, not live.
- Engage and Horizon do not contain Signal integration code in the inspected checkouts.
- PoliCRM has no public repository or independently verifiable outcome metrics.
- No usage, uptime, revenue or turnout numbers are claimed.

## 5. Integration wording

**Approved wording, implemented:**

| Relationship | Wording |
|---|---|
| Signal 2.0 ↔ Engage | Planned once Signal 2.0 is ready |
| Horizon ↔ Signal and Engage | In development |
| Underground CRM | Designed with integration boundaries; specific operational integrations must be verified individually |

Do not upgrade "planned" or "in development" to "complete" without evidence.

## 6. Production deployment

**Status:** not approved.

No production deployment has occurred. The branch is ready for a preview deployment and owner review. A release requires separate authorisation.

Before release:

1. Verify GST registration and invoicing, then decide whether to add the inclusive wording.
2. Approve or replace the headshot.
3. Decide whether the Stewart testimonial is supplied and approved.
4. Configure `RESEND_API_KEY`, `ENQUIRY_TO` and `ENQUIRY_FROM`, or explicitly accept that the form shows the email fallback.
5. Optionally configure Turnstile.
6. Enable Cloudflare Web Analytics and verify Search Console by DNS.
7. Approve the Lighthouse and accessibility results, including the work and contact performance variance.
8. Approve the redirect map and the retired project list.
9. Authorise the production release.

## 7. Claims not to reintroduce

- "99.9% uptime across 100+ McDonald's POS sites"
- "$640k in public funding" for PoliCRM without a verifiable source
- "75% cheaper than Gemini Live" as a measured claim
- "Zero lines written manually" or "120+ iterations in 6 hours"
- "Systems Architect" as the primary identity
- "Stealth Founder"
- "Principal Engineer" as a formal employment title
- "Technical Lead & AI Developer" metadata
- Any testimonial, client logo or metric that has not been supplied and approved
