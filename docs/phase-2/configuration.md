# Configuration and deployment requirements

No production deployment has been performed. These are the settings required when the owner authorises a release.

## Build

| Setting | Value |
|---|---|
| Framework | Astro 7.4.7 |
| Package manager | npm, with committed `package-lock.json` |
| Node | 24 (`.nvmrc`), `engines.node >= 22.23.4` |
| Build command | `npm run build` |
| Output directory | `dist` |
| Hosting | Cloudflare Pages |
| Pages Functions | `functions/api/enquiry.js`, `functions/api/e.js` |
| Wrangler | `wrangler.toml` with `pages_build_output_dir = "dist"` |

A clean clone should run:

```bash
npm ci
npm run verify
```

## Contact form

The form posts to `/api/enquiry`. It reports success only after a mail provider accepts the message.

### Required for delivery

| Variable | Purpose |
|---|---|
| `RESEND_API_KEY` | Resend API key |
| `ENQUIRY_TO` | Inbox that receives enquiries |
| `ENQUIRY_FROM` | Verified sender address |

Set these in the Cloudflare Pages project environment, not in the repository. For local Pages Function testing:

```bash
npx wrangler pages dev dist --port 8788
```

Without all three variables, the endpoint returns HTTP 503 with `code: "delivery_unconfigured"`. The form shows the direct email fallback and does not claim success. This is deliberate.

### Spam protection

| Control | Status |
|---|---|
| Honeypot field | Implemented |
| Time trap | Implemented, 1 second minimum and 7 day maximum |
| Turnstile | Optional; enabled when `TURNSTILE_SECRET_KEY` is set at runtime and `PUBLIC_TURNSTILE_SITE_KEY` is set at build time |
| Rate limiting | Not implemented in the endpoint; Cloudflare edge controls and Turnstile are the intended mitigation |

Turnstile variables:

| Variable | Where |
|---|---|
| `PUBLIC_TURNSTILE_SITE_KEY` | Build environment, public |
| `TURNSTILE_SECRET_KEY` | Pages Function runtime secret |

## Cloudflare Web Analytics and Search Console

Cloudflare Web Analytics is enabled in the Cloudflare dashboard for the zone or Pages project. It is cookieless and requires no application script. If the dashboard does not auto-inject the beacon, add the Cloudflare-provided beacon snippet to `src/components/Seo.astro` with the public token. Do not add GA4, AdSense or a paid analytics tool.

The first-party conversion beacon posts to `/api/e`. It records event name, path, label and location. It does not set cookies or identifiers. If an Analytics Engine dataset is available, bind it as `ANALYTICS`:

```toml
[[analytics_engine_datasets]]
binding = "ANALYTICS"
dataset = "finnehxyz_events"
```

Without the binding, events are written to Workers Logs as structured JSON. Workers Logs are useful for debugging but are not a durable analytics store.

Google Search Console:

1. Verify the `finneh.xyz` zone by DNS.
2. Submit `https://finneh.xyz/sitemap-index.xml`.
3. Check coverage after the release.
4. Do not rely on Cloudflare for keyword data; Search Console is the keyword source.

## Redirects and headers

| File | Purpose |
|---|---|
| `public/_redirects` | 64 permanent redirect rules |
| `public/_headers` | Security and cache headers |
| `public/robots.txt` | Crawl rules and sitemap reference |

Specific redirects precede splats. The redirect checker verifies each target exists and each baseline route is accounted for.

## Generated assets

```bash
npm run assets
```

Generates `public/og/default.png`, `public/apple-touch-icon.png` and `public/favicon-32.png` from the genuine headshot and the current role. The script is deterministic and does not call an external image service.

## What is intentionally absent

- No GA4.
- No Google AdSense.
- No Google Fonts request. Geist and JetBrains Mono are self-hosted.
- No React runtime on the public site.
- No GitHub API call during the build.
- No build-time download script.
- No server-side database.
- No testimonial until one is approved.
- No synthetic portrait.
- No GST-inclusive public claim until registration and invoicing are verified.
