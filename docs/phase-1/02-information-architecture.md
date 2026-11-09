# 2. Proposed information architecture

One site, one positioning, two explicit next steps: start a project, or hire me. No dual-site split, no persona toggle.

## 1. Principles

- Every page earns its place in navigation by having a distinct job and a next step.
- The homepage answers three questions in one screen: who, what, why hire.
- Depth lives in case studies, not on the homepage.
- Max five primary navigation items plus one call to action.
- One URL per idea. No tag archives, no pagination, no category pages until there is enough content to justify them.
- Client journey and employer journey converge on the same evidence. Only the final call to action differs.

## 2. Sitemap

```
/                               Home
/work/                          Work index
/work/transport-inequality-engine/
/work/signal/
/work/engage/
/work/horizon/
/work/zetto/
/work/policrm/
/work/underground-crm/
/work/aometry/
/services/                      Services
/pricing/                       Pricing and engagement models
/about/                         About, evidence, availability
/writing/                       Engineering notes
/writing/<slug>/                Individual note
/notes/                         Personal notes (linked from About and footer only)
/notes/<slug>/
/architecture/                  Architecture decision records (linked, secondary)
/architecture/<slug>/
/resume/                        Printable resume
/contact/                       Enquiry form and direct contact
/thanks/                        Form confirmation (noindex)
/403/ /404 /500 /503            Error pages (noindex)
```

One home, nine work pages, four commercial pages (Services, Pricing, About, Contact), one writing index, one notes index, seven posts, three architecture pages, one resume and one noindex thank-you page. That is 28 pages, 27 of them indexable, plus four error pages and redirects. The current site has 37.

### Retired from the public surface

- `/secret/` (301 to `/`)
- 10 project pages with no commercial relevance (301 to `/work/`)
- SPARC and SPARC-Engine (merged into one writing piece, 301 to `/writing/sparc/`)
- Personal blog posts moved to `/notes/` and linked only from About and the footer

## 3. Navigation

### Desktop header

| Slot | Label | Target |
|---|---|---|
| Brand | finneh.xyz | `/` |
| 1 | Work | `/work/` |
| 2 | Services | `/services/` |
| 3 | Pricing | `/pricing/` |
| 4 | About | `/about/` |
| 5 | Writing | `/writing/` |
| CTA | Work with me → | `/contact/` |

Resume, Architecture, GitHub, LinkedIn and email live in the footer. Resume is also linked from About. That keeps the header at six items, which fits one line at 1024 px and above.

### Mobile

Brand, one menu button, one CTA. The menu is a full-screen sheet with the five links, resume and direct email. No hover-dependent interactions. Tap targets at least 44 × 44 px. Escape closes, focus returns to the trigger.

### Footer

Four short columns:

1. **Contact:** email, "Work with me", availability line.
2. **Pages:** Work, Services, Pricing, About, Writing.
3. **Elsewhere:** GitHub, LinkedIn, Resume, Architecture.
4. **Colophon:** location, year, "No cookies. No trackers." plus the analytics tool name.

## 4. Page purposes and next steps

| Page | Primary audience | Job | Next step | Word budget |
|---|---|---|---|---|
| Home | Both | State role, capability, proof and price signal in under 60 seconds | Work with me, or see work | 200 to 300 |
| Work index | Both | Prove range and depth with 8 curated cases | Open a case study | 120 plus cards |
| Case study | Client, employer | Prove engineering judgement through problem, constraints, decisions and evidence | Start a similar project, or read resume | 1,200 to 2,000 |
| Services | Client | Turn capability into purchasable engagements with boundaries | See pricing, or enquire | 450 to 600 |
| Pricing | Client | Remove price anxiety and unqualified enquiries | Enquire with scope | 300 to 400 |
| About | Both | Establish who you are, how you work, and what you have actually done | Resume, or contact | 400 to 550 |
| Writing | Employer, peers | Demonstrate depth and thinking over time | Subscribe by RSS, or contact | 80 plus list |
| Architecture | Employer, peers | Show decision quality in the owner's own words | Read a case study | 60 plus list |
| Resume | Employer | Give a complete, scannable, printable history | Email, or download PDF | Existing, trimmed |
| Contact | Both | Convert intent into a qualified message | Submit, or email directly | 120 |

## 5. Visitor journeys

### Prospective client, cold from search

1. Lands on `/services/ai-integration/` or `/work/signal/` from a problem query.
2. Reads the specific problem and constraints, not a biography.
3. Follows one inline link to `/services/` and one to `/pricing/`.
4. Checks the rate and the engagement model.
5. Opens `/contact/`, sees a short form with three fields and a response expectation.
6. Submits.

Every case study carries two inline CTAs: "Discuss a similar project" and "See how I work". No modal, no exit-intent popup.

### Prospective client, warm from a referral

1. Lands on `/`.
2. Confirms role, location, availability and rate signal in the first screen.
3. Jumps to one case study from the selected work strip.
4. Goes straight to `/contact/`.

The homepage must show a price signal, because referral traffic arrives with a budget question already formed.

### Hiring manager

1. Lands on `/` or `/resume/` from LinkedIn or a recruiter.
2. Needs role fit in one screen: Senior Software Engineer / Forward Deployed Engineer, Melbourne, available.
3. Reads `/about/` for the honest version of 13 years: independent delivery, production systems, operations background.
4. Opens one case study for technical depth, and `/architecture/` for decision quality.
5. Clicks "Email me" or downloads the resume.

`/about/` carries a short "Open to roles" block with role types, location and start availability. Same page, different closing block. That is the only concession to two audiences.

## 6. Content depth and progressive disclosure

| Level | Surface | What appears |
|---|---|---|
| 1 | Homepage | Role, proposition, 3 selected cases, 4 services, rate signal |
| 2 | Work index | 8 cases, one line each, filter by discipline |
| 3 | Case study | Summary block (problem, role, stack, status), then six sections |
| 4 | Appendix | Architecture detail, code excerpts, methodology, screenshots |

Case study structure, consistent but not rigid:

1. **Problem.** What was broken or missing, in one paragraph.
2. **Constraints.** Time, budget, team, politics, data, compliance.
3. **My contribution.** What you personally did, and what you did not.
4. **Architecture and decisions.** Two or three decisions, each with the alternative rejected and why.
5. **Implementation.** The part that was hard, with a screenshot or code excerpt.
6. **Verification and outcomes.** What was tested or measured. Mark unproven claims as unproven.
7. **Lessons.** One or two, specific to the project.

A sticky summary card holds role, timeline, stack and status so a skimming reader gets the facts without scrolling.

## 7. URL preservation and redirects

Canonical form: lowercase, hyphenated, trailing slash. On Cloudflare Pages the build outputs directory-style pages, so `trailingSlash: 'always'` and slash-terminated internal links remove 21 unnecessary 308s.

| Existing URL | Action | Destination | Code |
|---|---|---|---|
| `/` | Keep | `/` | 200 |
| `/projects/` | Move | `/work/` | 301 |
| `/projects/transport-inequality-engine/` | Move | `/work/transport-inequality-engine/` | 301 |
| `/projects/zetto/` | Move | `/work/zetto/` | 301 |
| `/projects/policrm/` | Move | `/work/policrm/` | 301 |
| `/projects/finnehspoof/` | Move if retained | `/work/finnehspoof/` | 301 |
| `/projects/aometry/` | Move | `/work/aometry/` | 301 |
| `/projects/sparc-framework/` and `/projects/sparc-engine/` | Merge | `/writing/sparc/` | 301 |
| `/projects/finnehxyz-portfolio/` | Retire | `/about/` | 301 |
| `/projects/nexus/` | Decide | `/work/nexus/` or `/work/` | 301 |
| `/projects/munchrun/`, `/merry-berry-acai/`, `/city-loopers/`, `/pokerbo/`, `/f1-results-tracker/`, `/weatherwise/`, `/opennewpos6/`, `/edgebrowser/`, `/stop-slop/` | Retire | `/work/` | 301 |
| `/blog/` | Move | `/writing/` | 301 |
| `/blog/i-wrote-3000-lines-of-prompts/` | Move | `/writing/i-wrote-3000-lines-of-prompts/` | 301 |
| `/blog/temperature-settings-prompt-engineering/` | Move | `/writing/temperature-settings-prompt-engineering/` | 301 |
| `/blog/the-last-wrench-turners/` | Move | `/writing/the-last-wrench-turners/` | 301 |
| `/blog/from-twig-to-waddle/`, `/tokyo-on-the-horizon/`, `/western-freeway-upgrade/`, `/westgate-discovery-day/` | Move to personal | `/notes/<slug>/` | 301 |
| `/resume/` | Keep | `/resume/` | 200 |
| `/architecture/` | Keep, rebuild, link | `/architecture/` | 200 |
| `/secret/` | Retire | `/` | 301 |
| `/403/`, `/503/` | Keep | Same | 200 |
| `/404`, `/500` | Keep | Same | 404 / 500 |

Redirects belong in `public/_redirects` (Cloudflare Pages) or `astro.config.mjs` via the `redirects` map, not in page-level logic. Keep the list in one file and test it.

## 8. New page: what each must contain

### `/work/`

Eight cards. Each card: 16:9 evidence image or typographic cover, project name, one line of outcome, three tags, year. Order by commercial relevance, not date. Filter by discipline only if the list exceeds 12. At eight, filters are friction.

### `/services/`

Four services, each with: what it is, what you get, typical engagement, one proof link. Then engagement models, what is out of scope, and a single CTA. No tiers table. No generic feature icons.

1. Custom software and internal tools.
2. AI systems and agentic workflows.
3. Integrations and data plumbing.
4. Modernisation and rescue work.

### `/pricing/`

Hourly rate, fixed-scope quoting, hybrid. What is included: discovery, architecture, implementation, deployment, handover, documentation. What is not: hosting, third-party licences, ongoing support beyond an agreed window. Response time. GST line pending decision.

### `/about/`

Headshot, 13-year arc in 150 words, how you work, what you are not (not an agency, not a body shop, no team to scale instantly), current focus, "Open to roles" block.

## 9. Pages deliberately not built

| Page | Why not |
|---|---|
| `/uses/`, `/now/`, `/setup/` | Personal-site filler. No buyer value |
| `/testimonials/` | One pending quote does not justify a page |
| `/tags/`, `/categories/` | Thin archives with 7 posts |
| One page per service | Four thin SEO pages compete with each other; prove demand first |
| `/newsletter/` | No list, no cadence, no reason |
| `/case-studies/` plus `/projects/` | Duplicate concepts |
| A separate employer site | Splits authority and maintenance |

## 10. Acceptance criteria for the IA

- Every page in the sitemap is reachable in at most two clicks from `/`.
- Every page has exactly one H1 and one canonical URL.
- Every page has a visible next step above the fold or at the end of the first section.
- No internal link returns a redirect.
- No orphan pages.
- The header contains no more than five links plus one CTA.
- Client and employer journeys each reach a contact action in three clicks from the homepage.
