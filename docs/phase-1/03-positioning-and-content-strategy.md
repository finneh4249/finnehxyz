# 3. Positioning and content strategy

## 1. The commercial proposition

**Independent senior software engineer who takes ambiguous problems to production.**

You handle the whole path: requirements, architecture, implementation, deployment, operations. You work alone, quickly, with clear boundaries, and you leave systems other people can maintain.

Approved role label: **Senior Software Engineer / Forward Deployed Engineer**.

Use "independent engineer" in body copy. Never use "Principal Engineer", "CTO", "Head of Engineering" or similar unless a formal role carried that title. Axion Ventures is your own studio: describe it as "Founder, Axion Ventures" and let the work carry the seniority claim.

### The honest 13 years

You have built and operated software since 2013. Most of that was independent, open source, volunteer or self-funded. Roughly two years were salaried engineering roles (MagnetLab, DataAnnotation) and about ten were operations management while building on the side.

State it plainly once, then move on:

> I have been building software since 2013. Most of it independent: products, open source, and production systems for political and community organisations. I also spent ten years running high-volume retail operations, which is where the reliability instinct comes from.

That paragraph is stronger than a padded timeline. It explains the unusual profile instead of hiding it.

## 2. Audiences

### Client

| Attribute | Detail |
|---|---|
| Who | Founders, small businesses, non-profits and political organisations in Australia, mostly Victoria |
| Trigger | A process runs on spreadsheets, a vendor system does not fit, an AI idea needs a working prototype, or an existing build has stalled |
| Budget | A\$5k to A\$60k project, or A\$150/hour |
| What they fear | Paying an agency for account managers, or hiring a freelancer who disappears |
| What convinces them | A working system they can open, a clear rate, a named person, a short path to a conversation |
| Wrong fit | Enterprise procurement, 24/7 SLA support, teams larger than one, projects needing a designer and PM |

### Employer

| Attribute | Detail |
|---|---|
| Who | Australian and remote-first companies hiring senior engineers, forward deployed engineers, or technical leads |
| Trigger | A role that needs end-to-end ownership and customer contact, not a narrow specialist |
| What they fear | Portfolio-only experience with no production or team context |
| What convinces them | Production systems with real constraints, architecture decisions with trade-offs, code they can inspect, honest scope of contribution |
| Wrong fit | Roles requiring formal people-management history at scale |

Both audiences want the same three things: evidence, candour and a fast next step.

## 3. Differentiators, with evidence requirements

Do not publish a differentiator until the evidence exists.

| Differentiator | What it means | Evidence today | Status |
|---|---|---|---|
| End-to-end delivery | Brief to architecture to deployment to operation | Transport Inequality Engine: Rust ingestion, static frontend, public deployment, methodology | Verified |
| Complex systems with clear boundaries | Modular design, replaceable components, explicit integration points | Signal 2.0, Engage, Horizon (per brief) | Evidence required |
| AI systems, not AI demos | Latency budgets, cost engineering, evaluation, human review | Zetto: WebSocket audio, Flash Lite plus TTS, per-word mastery; Signal editorial workflow | Partly verified |
| Independent and pragmatic | Solve the problem, not the ticket. Rewrite when incremental change stops paying | PoliCRM rebuilt under deadline; Signal 1.x to 2.0 rewrite | Verified, needs write-up |
| Operational reliability | Ten years of uptime pressure, fault isolation, runbooks | McDonald's POS operations, ALDI shift management | Verified as operations, not engineering |
| Fast without breaking things | Short delivery cycles with tests and documentation | SPARC claims exist but are unverifiable as written | Needs measured evidence |

### Claims to remove or rewrite

| Current claim | Problem | Fix |
|---|---|---|
| "99.9% uptime across 100+ McDonald's POS sites" | Operations role, no measurement shown | "Kept 100+ POS sites running through peak trade. That is where the reliability habit comes from." |
| "Cuts scaffolding from 2 days to 4 hours" | No method, sample or baseline | Replace with a specific project: "FinnehSpoof went from empty repo to deployed plugin in one night. Here is what that did and did not prove." |
| "Zero lines written manually" | Implausible and invites distrust | "AI wrote most of the first draft. I reviewed, tested and fixed it. Details below." |
| "120+ iterations in 6 hours" | Unverifiable and uninteresting to a buyer | Drop |
| "Stealth Founder" | Says nothing, sounds evasive | Drop |
| "Systems Architect" | Conflicts with approved role label | Replace with Senior Software Engineer / Forward Deployed Engineer |

## 4. Services

Four services, ordered by how often they are likely to sell.

### 4.1 Custom software and internal tools

Replace a spreadsheet, a manual workflow or an off-the-shelf system that does not fit. Usually a web application with a database, authentication and one or two integrations.

Typical: 3 to 8 weeks. From A\$6,000 fixed scope, or A\$150/hour.
Proof: PoliCRM, Merry Berry Acai, Nexus.

### 4.2 AI systems and agentic workflows

A working system around a model: retrieval, tool use, review steps, cost and latency limits, evaluation. Not a chatbot bolted onto a website.

Typical: 2 to 6 weeks for a production-grade workflow. From A\$8,000 fixed scope.
Proof: Zetto, Signal editorial workflow, SPARC.

### 4.3 Integrations and data plumbing

Connect systems that were not designed to talk. APIs, webhooks, sync, imports, reporting. Includes the retries and logging that a chain of no-code automations does not have.

Typical: 1 to 3 weeks. From A\$3,000.
Proof: PoliCRM electoral roll verification, Underground CRM compatibility work.

### 4.4 Modernisation and rescue

Take over a stalled or fragile codebase, decide whether to repair or rebuild, and leave it in a state the next engineer can work in.

Typical: 2 to 6 weeks for an audit and plan, then a phased build. Audit from A\$2,500.
Proof: Signal 1.x to 2.0, Engage scope expansion.

Every service page or section answers: what it is, what you get, what it costs, what it is not.

## 5. Proof inventory

| Proof | Type | Public | Usable now |
|---|---|---|---|
| Transport Inequality Engine live tool and methodology | Production system, public | Yes | Yes |
| Zetto repository | Code, product | Yes, public repo | Yes, with claim verification |
| PoliCRM outcome | Production system | No code, but the story is tellable | Yes, without member data |
| Signal 2.0 / Engage / Horizon | Production systems | Unknown | Only after evidence supplied |
| Underground CRM maintenance | Open source contribution | Depends on project | Only after confirming what can be shared |
| Aometry, 46 stars | Open source | Yes | Yes |
| ADR-002 | Decision record | Yes | Yes, after rebuild |
| Stewart testimonial | Social proof | Pending | Not until approved |
| Years of operations management | Reliability context | Yes | Yes, framed as operations |

Absent and not to be invented: client logos, paying-client testimonials, revenue figures, user counts, uptime percentages, benchmark results.

## 6. Competitive landscape (observed 2026-11-09)

A search for custom software development in Melbourne returns a dense field of solo engineers and small studios with mature service pages. Observed patterns:

- Almost all lead with "one senior engineer, start to finish" and "you talk to the person building it". That is now table stakes, not a differentiator.
- Price anchoring is aggressive: "from A\$1,200", "fixed price from A\$1,200", "A\$1,200 to A\$50,000+".
- Experience claims cluster at 5 to 25 years, often enterprise-branded ("5+ years at NAB", "25 years").
- Several use AI-augmented delivery as the headline cost story.
- Most publish fixed-scope packages, not hourly rates.

Implication: the generic "Melbourne custom software" position is crowded and price-anchored low. Your edge is not "I am also a solo senior engineer". It is the combination of:

1. Systems that are genuinely hard (GTFS corpus processing, realtime voice, publishing pipelines).
2. AI work with production constraints, not prompt demos.
3. Public, inspectable evidence and methodology.
4. Political and community delivery under real deadlines and scrutiny.

Lead with the hard systems. Let price follow.

Forward Deployed Engineer roles are real and well paid in Australia. Observed listings range from about A\$100k to A\$250k, and application instructions consistently ask for "proof you build" and one outcome story. That maps directly to the site's case studies. The employer audience is better served by evidence depth than by a services pitch.

## 7. SEO strategy

### Reality check

- The domain has no known backlink profile, no sitemap, no canonicals and no Search Console verification.
- Head terms such as "custom software development Melbourne" are held by agencies with content teams and paid links. A new personal site will not win them in the first year.
- A\$0 budget means no paid links, no sponsored placements, no directory spam.

### What can work

Three layers, in order of expected return.

**Layer 1: Case-study queries (months 1 to 6).** Technical, specific, low competition. These attract peers and employers, and they earn links, which lifts the whole domain.

| Cluster | Example queries | Target page | Intent |
|---|---|---|---|
| GTFS and transport data | "GTFS score every stop", "public transport accessibility index", "GTFS frequency scoring methodology" | `/work/transport-inequality-engine/` | Research, advocacy, peer |
| Realtime voice AI | "Gemini 2.5 Flash websocket latency", "voice AI sub-second latency architecture", "cheaper than Gemini Live" | `/work/zetto/` | Engineering peer, employer |
| AI publishing workflows | "AI editorial workflow provenance", "Hono PostgreSQL publishing pipeline" | `/work/signal/` | Engineering peer, employer |
| Agentic development | "multi-agent coding workflow", "prompt architecture for production code" | `/writing/i-wrote-3000-lines-of-prompts/` | Engineering peer |
| Modular CMS architecture | "Astro CMS integration boundaries", "replaceable CMS backend Astro" | `/work/horizon/` | Engineering peer, agency |

**Layer 2: Problem-shaped service queries (months 3 to 12).** Long-tail, commercial intent, low volume. One services page initially, split into individual pages only if Search Console shows impressions for distinct queries.

| Cluster | Example queries | Target |
|---|---|---|
| Internal tools | "replace spreadsheet with internal tool", "custom internal tool developer Melbourne" | `/services/` |
| AI integration | "AI workflow automation small business Melbourne", "integrate AI into existing software" | `/services/` |
| Integration | "connect Xero to custom app", "API integration developer Melbourne" | `/services/` |
| Rescue | "take over stalled software project", "software codebase audit Melbourne" | `/services/` |

**Layer 3: Local and identity queries (ongoing).** "Ethan Cornwill", "finneh", "Melbourne software engineer for hire". Low volume, high intent. Solved by clean metadata, Person schema, LinkedIn and GitHub consistency.

### Evidence for query choice

Autocomplete checks on 2026-11-09 returned:

- "forward deployed engineer" variants: meaning, jobs, salary, FDE, roadmap. Strong interest, mostly job-seeker intent.
- "custom software developer melbourne": dominated by "companies" and "services" modifiers, confirming agency intent.
- "ai integration consultant melbourne": mixed with courses, conferences and consulting firms. Weak local commercial specificity.
- "mvp developer melbourne", "fractional cto melbourne", "rust developer australia": no suggestions returned, indicating low or unstable demand. Do not build pages for these yet.

Search volume data is not available in this environment. Do not treat any query as validated until Search Console or Keyword Planner confirms impressions. The plan is to publish 8 to 12 pieces, then follow the data.

### Titles and metadata pattern

| Page type | Title pattern | Description pattern |
|---|---|---|
| Home | Ethan Cornwill: Senior Software Engineer, Melbourne | I build custom software, AI systems and integrations end to end. Independent, Melbourne, available for projects and senior roles. |
| Work index | Work: software and AI systems I have shipped | Eight case studies with architecture, constraints and outcomes. TypeScript, Rust, Python, Postgres. |
| Case study | Signal 2.0: [outcome] (case study) | How Signal 2.0 models known requirements and failure states. Hono, TypeScript, Postgres. |
| Service | Custom software and internal tools | What I build, what it costs, and what it is not. Fixed scope from A\$6,000. |
| Writing | [Post title] | One-sentence summary of the specific problem and what the post concludes. |
| About | About Ethan Cornwill, independent software engineer | 13 years building software, mostly independently. Melbourne. Open to projects and senior roles. |

Keep titles under about 60 characters where possible, descriptions under 155.

### Structured data

- `Person` once per page, with `jobTitle`, `address` (Melbourne, AU), `sameAs` to GitHub and LinkedIn, and `knowsAbout`.
- `WebSite` once.
- `ProfessionalService` (or `LocalBusiness` subtype) on Home and Contact: `areaServed` Melbourne and Australia, `priceRange` "A\$150/hour".
- `Service` on Services.
- `BreadcrumbList` on every non-home page.
- `Article` on writing and case studies.
- `FAQPage` only where visible FAQ content exists. Do not mark up hidden text.

### Internal linking rules

- Every case study links to the relevant service and to `/contact/`.
- Every service links to two case studies and to `/pricing/`.
- `/pricing/` links to `/contact/` twice: after the rate, and at the end.
- Writing posts link to one case study and one service.
- No page is more than two clicks from `/`.

## 8. Organic distribution with A\$0

| Channel | Action | Frequency | Expected effect |
|---|---|---|---|
| Case studies | Publish one per fortnight until eight exist | Fortnightly | Linkable assets, employer proof |
| LinkedIn | One post per case study, one technical observation per week | 2 per week | Direct referral traffic, recruiter visibility |
| GitHub | Link the site from every relevant repo README | Once, then ongoing | Referral traffic from peers |
| Transport Inequality Engine | Submit methodology to transport and open-data communities, pitch one local journalist | Once | Highest link potential on the site |
| Melbourne and Australian tech communities | Answer specific questions where the case study is the answer. No link dropping | Weekly | Slow, compounding |
| Podcasts and newsletters | Pitch the GTFS scoring work and the AI publishing workflow | 2 per month | Authority and links |
| Directories | Only free, curated, relevant listings. No paid links, no link farms | Once | Minor |
| Referrals | Ask past collaborators for an introduction, not a testimonial | Quarterly | Highest conversion rate |

Do not: buy links, exchange links, mass guest posts, spin up AI-generated topic pages, or publish a page per suburb.

## 9. Content calendar, first 90 days

| Week | Output | Cluster | Target |
|---|---|---|---|
| 1 | Publish rebuilt site with 4 case studies | Core | All |
| 2 | Signal 2.0 case study | AI publishing | `/work/signal/` |
| 3 | "Why Signal 2.0 has more code and less complexity" | Architecture | `/writing/` |
| 4 | Engage case study | Product engineering | `/work/engage/` |
| 6 | Horizon case study | Modular architecture | `/work/horizon/` |
| 8 | "Scoring 2,000 transport stops without lying with averages" | GTFS | `/writing/` |
| 10 | Zetto case study refresh with latency numbers | Voice AI | `/work/zetto/` |
| 12 | "What I actually do" services page refinement from enquiry data | Commercial | `/services/` |

## 10. What not to publish

- Generic "AI is changing everything" opinion pieces.
- Political commentary on the work site. Keep it on `/notes/` or off the site.
- Personal health and travel posts in the main writing feed.
- Unsupported speed or quality multipliers.
- Fake client logos, invented testimonials, borrowed authority.
- A "passionate about" statement of any kind.
