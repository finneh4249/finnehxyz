# 7. Analytics plan

Principle: measure enquiries, not pageviews. Keep the stack to two tools and one form log. A\$0 budget.

## 1. What exists now

| Source | Status | Detail |
|---|---|---|
| GA4 | Live on every page | Property `G-54MHDEV8X7`, loaded from googletagmanager.com |
| Google AdSense | Live on every page | `ca-pub-1380962808933314`, plus a meta tag. No ads are visibly useful on the site |
| Cloudflare | Site is served by Cloudflare | Zone-level analytics may be on, but no beacon script appears in the HTML. Not confirmable from the repository |
| Google Search Console | Unknown | No verification file or meta tag in the repository. Cannot confirm ownership |
| Conversion tracking | None | No form, no CTA events, no outbound click events |
| Consent | None found | GA4 and AdSense set cookies without a consent mechanism |

No traffic, conversion, ranking or search-query data was available. Nothing in this document assumes a baseline.

## 2. Baseline to capture before any change

Do this first, or the migration cannot be evaluated.

| Metric | Source | Window | Status |
|---|---|---|---|
| Sessions, unique visitors, pageviews | GA4 (before removal) or Cloudflare | Last 28 and 90 days | MISSING |
| Top landing pages | GA4 or Cloudflare | Last 28 days | MISSING |
| Referrers | Cloudflare | Last 28 days | MISSING |
| Countries, devices | Cloudflare | Last 28 days | MISSING |
| Indexed pages | Search Console | Current | MISSING |
| Impressions, clicks, average position | Search Console | Last 3 months | MISSING |
| Queries with impressions | Search Console | Last 3 months | MISSING |
| Enquiries received | Email inbox, manual count | Last 90 days | MISSING |
| Enquiry source | Manual, from message content | Last 90 days | MISSING |
| Core Web Vitals field data | Search Console | Last 28 days | MISSING |

Export the GA4 and Search Console data to CSV before removing or changing anything. Store them outside the repository.

## 3. Tool decision

| Option | Cost | Pros | Cons | Verdict |
|---|---|---|---|---|
| **Cloudflare Web Analytics + Search Console + form log** | A\$0 | Cookieless, no banner, no client SDK beyond a 2 KB beacon, already on the network, sufficient for page and referrer data | No custom events out of the box, no keyword data (GSC covers that), no multi-touch attribution | **Adopt** |
| Plausible | About A\$15 per month | Clean UI, custom events, cookieless, EU-hosted | Monthly cost, another script, duplicates Cloudflare | Evaluate only if paid tooling is approved later |
| GA4 | A\$0 | Free, deep event model, integrates with Ads | 70 KB+ of third-party JS, cookie consent burden, complex UI, overkill for one conversion | **Remove** |
| Matomo self-hosted | Server cost | Full control | Maintenance burden for one user | Reject |
| Heatmaps or session replay | Paid | Qualitative insight | Privacy risk, heavy, no traffic to analyse yet | Reject |
| GTM | A\$0 | Tag management | Adds a third-party script to manage two tags | Reject |

Remove GA4 and AdSense in the same release. Keep the GA4 property and historical exports in case they are needed later.

## 4. Conversion definitions

An email click is not an enquiry. A pageview of `/pricing/` is not intent. Define conversions narrowly.

| Event | Definition | Counts as conversion |
|---|---|---|
| `enquiry_submitted` | The form endpoint accepted the submission and returned 200 | **Yes, primary** |
| `career_enquiry` | A submission with `type = role`, or an email tagged `[role]` and logged manually | **Yes, secondary** |
| `email_click` | A click on a `mailto:` link | No. Interest signal only |
| `pricing_view` | A pageview of `/pricing/` | No. Interest signal only |
| `case_study_read` | A pageview of a work page with 60s engaged time, if available | No. Interest signal only |
| `resume_view` | A pageview of `/resume/` | No. Employer interest signal |
| `resume_download` | A click on the PDF download | No. Employer interest signal |
| `outbound_github`, `outbound_linkedin` | Clicks to those domains | No. Peer signal |

The only number that matters monthly: **qualified enquiries received**. Everything else explains where they came from.

## 5. Event plan

Keep to eight events. Do not build a general-purpose event pipeline.

| Event | Properties | Trigger | Destination |
|---|---|---|---|
| `pageview` | path, referrer, country, device | Automatic | Cloudflare Web Analytics |
| `cta_click` | `location` (hero, header, footer, case_bottom, pricing), `label` | Click on any primary or secondary CTA | First-party beacon |
| `case_to_contact` | `slug` | Click from a case study to `/contact/` | First-party beacon |
| `pricing_to_contact` | none | Click from `/pricing/` to `/contact/` | First-party beacon |
| `email_click` | `location` | `mailto:` click | First-party beacon |
| `resume_download` | none | PDF link click | First-party beacon |
| `enquiry_submitted` | `budget`, `source`, `landing_path`, `referrer` | Server-side, after the endpoint accepts the form | Worker log plus email |
| `enquiry_failed` | `reason` | Server-side validation or delivery failure | Worker log |

### Implementation, recommended

1. **Cloudflare Web Analytics** for pageviews, referrers, countries and Core Web Vitals. Enable in the Cloudflare dashboard. No cookie banner needed.
2. **A single first-party Worker endpoint** at `/api/e` for the five click events. `navigator.sendBeacon` posts a small JSON body. The Worker writes to Workers Analytics Engine (free tier) or a structured log. About 40 lines.
3. **The contact form endpoint** writes one structured record per submission: timestamp, budget band, source field, landing path, referrer, user agent, spam score. It also sends the email. This record is the source of truth for conversions.
4. **Search Console** verified by DNS at the zone level. Submit the sitemap after launch.

Do not add GTM, a tag manager, a CDP, or a consent management platform. With no cookies there is nothing to consent to.

### Attribution

- Capture `landing_path`, `referrer` and the first `utm_*` values in a first-party cookie or `sessionStorage` on first pageview, and include them in the form submission. This is first-touch within a session, not multi-touch.
- Add the optional "How did you find me?" field to the form. Self-reported attribution is the only reliable source for word of mouth, LinkedIn DMs and Slack groups.
- Use UTM conventions on every outbound link you control:

```
utm_source=linkedin|github|newsletter|podcast
utm_medium=social|referral|email
utm_campaign=<project-or-post-slug>
```

- Do not rely on Cloudflare or Plausible for keyword attribution. Search Console is the only keyword source.

## 6. Reporting

### Weekly, 10 minutes

1. Qualified enquiries this week. Count from the inbox and the form log.
2. Where each came from. Referrer, self-reported source, or landing page.
3. Search Console impressions and clicks, week over week.
4. Any page with a sudden drop. Check for a broken image or redirect.

### Monthly, 30 minutes

1. Enquiries, and how many were qualified.
2. Landing pages that produced enquiries.
3. Queries with impressions but low click-through. These are title and description fixes.
4. Queries ranking positions 8 to 20. These are the next content or on-page targets.
5. Case study pages with high views and no contact click. Fix the CTA or the page.
6. Core Web Vitals field data.
7. One decision: what to change next month.

### Targets

These are goals, not forecasts. Set them with the owner.

| Metric | 90-day goal | Basis |
|---|---|---|
| Indexed pages | 27 of 27 | Sitemap plus internal links |
| Queries with impressions | 50+ | Case studies and writing |
| Qualified enquiries per month | 2 | Sufficient to validate the positioning |
| Enquiry-to-conversation rate | 50% | Manual tracking |
| LCP (mobile, field) | < 2.5s | Core Web Vital |
| Form completion rate | > 40% of starts | Form log |

## 7. Known measurement gaps

| Gap | Effect | Mitigation |
|---|---|---|
| No historical baseline | Cannot prove improvement | Export existing data before removal |
| Search Console ownership unknown | No keyword data | Verify by DNS on day one |
| Email enquiries bypass the form | Under-counts conversions | Tag and log manually, or route email through the same form |
| No CRM | No pipeline view | A spreadsheet with date, source, budget, outcome is enough at this volume |
| Cloudflare Web Analytics has no custom events | Cannot see CTA performance | First-party beacon for five events only |
| Single-touch attribution | Overstates last-click channels | Self-reported source field |
| Bots and spam | Inflates pageviews and form counts | Honeypot, time trap, Turnstile if needed. Count only validated submissions |
| No user research | Cannot explain why people do not enquire | Five conversations with recent visitors after launch |

## 8. Privacy

- No cookies, no fingerprinting, no cross-site tracking.
- Cloudflare Web Analytics is cookieless and aggregates.
- The form stores only what the sender provides, in email and one log record. State this under the form.
- Remove AdSense, which is the main third-party privacy and performance risk on the site.
- Add a one-paragraph privacy note in the footer or `/privacy/` if the form stores data. It does not need to be a legal document at this scale, but it must be accurate.

## 9. Acceptance criteria

- No third-party marketing or ad scripts load on any page.
- One analytics beacon, under 3 KB.
- Search Console verified and sitemap submitted within 24 hours of launch.
- Form submissions produce both an email and a structured log record.
- Five click events fire once per action, with no duplicate beacons.
- A weekly report can be produced in under 10 minutes from two screens.
- Baseline CSV exported before launch.
