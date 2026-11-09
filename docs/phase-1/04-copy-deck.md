# 4. Copy deck

Implementation-ready copy for the core pages. Bracketed items are unresolved, not placeholders to publish.

Style rules applied: no em dashes, no rhetorical questions as filler, no "passionate about", no "seamless, scalable, robust", no three-card feature grids, no repeated hero proposition. Headings carry the point; paragraphs add new information.

## Home `/`

### Hero

**Eyebrow (mono):**
`>_`

**H1:**
Senior Software Engineer /
Forward Deployed Engineer

**Subhead:**
I design, build and operate custom software, AI systems and integrations. Architecture through to production, without handing you between five people.

**Primary CTA:** Work with me →
**Secondary CTA:** See the work

**Status line:**
● Available for projects and senior roles
Melbourne, AU

**Headshot:** real photo, right side, 4:5 crop. Alt: "Ethan Cornwill".

### Capability row

| Label | Line |
|---|---|
| End-to-end delivery | Architecture, implementation, deployment, operations. |
| Complex systems | AI workflows, integrations, data models. |
| Modern engineering | TypeScript, Rust, Python, Postgres. |
| Independent | Solve the problem, not the ticket. |

### Selected work

**Section heading:** Selected work
**Section link:** All work →

Card 1
**Transport Inequality Engine** github.com/Axion-Au/transportmap
Every Melbourne public transport stop scored 0 to 100 from the full GTFS timetable. Rust pipeline, static frontend, geocoding in the browser.
`Rust` `GTFS` `TypeScript`

Card 2
**Signal 2.0** (https://signal.fusionparty.org.au) github.com/Fusion-Party-Aus/Signal
AI-assisted publishing with provenance, review states and known failure modes. More code than 1.x, fewer unknowns.
`TypeScript` `Hono` `Postgres` `AI` [EVIDENCE REQUIRED]

Card 3
**Engage** (https://engage.fusionparty.org.au) github.com/Fusion-Party-Aus/Engage
Governance and participation software built to absorb scope. Modular boundaries, production infrastructure, clear integration points.
`TypeScript` `Astro` `MongoDB` [EVIDENCE REQUIRED]

### What I work on

**Heading:** What I work on
**Subhead:** Four things, mostly.

- **Custom software.** Internal tools, products, platforms.
- **AI systems.** Retrieval, agents, review workflows.
- **Integrations.** APIs, sync, data plumbing.
- **Modernisation.** Rescue, refactor, rebuild.

Link: How I work →

### Engagements

**Heading:** Engagements
**Subhead:** Priced to the shape of the problem.

Terminal block:

```
$ rate --standard
A$150 / hour

$ rate --project
Quoted, fixed scope

$ availability
Open for projects and senior engineering roles
```

**Approval required:** rate and GST treatment.
Link: Pricing and engagement models →

### Footer

**Heading:** Start a project, or ask me something.

`ethan@finneh.xyz` · GitHub · LinkedIn · Resume

Melbourne, AU · Response within two business days · No cookies, no trackers.

## Work index `/work/`

**H1:** Work
**Intro:** Eight systems, with the constraints and decisions that shaped them. Screenshots and code where the project allows it.

Order:

1. Transport Inequality Engine. Public transport scoring, Rust, 2026.
2. Signal 2.0. Publishing infrastructure, TypeScript, 2026.
3. Engage. Participation software, TypeScript, 2026.
4. Horizon. Modular content infrastructure, Astro, 2026.
5. Zetto. Voice-first Japanese learning, Next.js, 2025.
6. PoliCRM. Compliance automation under deadline, Python, 2024.
7. Underground CRM. Organisational software, Django, ongoing.
8. Aometry. Modular Discord platform, TypeScript, 2021 to 2024.

Each card: one outcome line, one architecture line, three tags, year, status (`Live`, `In development`, `Open source`, `Maintained`).

## Case study template

Use for all eight. Below is Signal, the most important one.

### Signal 2.0

**Summary card**

| Field | Value |
|---|---|
| Role | Architecture, implementation, deployment |
| Timeline | [DATE RANGE REQUIRED] |
| Stack | Hono, TypeScript, PostgreSQL, AI-assisted editorial workflow |
| Status | In development, not yet integrated with Engage |
| Repository | [LINK REQUIRED] |

**H1:** Signal 2.0
**Deck:** An editorial system for AI-assisted publishing that knows what it does not know.

**Problem**
Signal started as Meat Grinder, a tool for turning research notes into publishable drafts. It worked until the editorial process grew around it. Drafts needed provenance, review states and a way to tell a finished claim from a generated one. The first version handled the happy path and pushed everything else onto the operator.

**Constraints**
[EVIDENCE REQUIRED: team size, deadline, hosting, data sensitivity, editorial policy]

**My contribution**
I designed and built Signal 1.x, then rebuilt the core for 2.0. That includes the data model, the editorial workflow, the AI integration and the deployment. [CONFIRM: what was built by others]

**Architecture and decisions**

*Decision 1: model the editorial states instead of inferring them.*
The 1.x version treated a draft as text with metadata. 2.0 treats it as a record with explicit states: generated, edited, reviewed, published, withdrawn. The cost is more tables and more code. The benefit is that every item has a known state and an audit trail.

*Decision 2: provenance is data, not a note.*
Every generated passage stores the model, prompt version, source references and the human who approved it. This makes "where did this sentence come from" a query instead of an investigation.

*Decision 3: fail loudly at the boundary.*
[EVIDENCE REQUIRED: failure states, retry policy, review gates]

**Implementation**
[SCREENSHOT OR CODE EXCERPT REQUIRED: data model or state machine]

**Verification and outcomes**
What is proven: [EVIDENCE REQUIRED]. What is not proven: long-run production behaviour, because Signal 2.0 is not yet carrying live publishing volume. The Engage integration is planned, not shipped.

**Lessons**
More code can mean less complexity. Signal 2.0 is larger than 1.x and easier to reason about, because the states are named and the failure modes are modelled rather than discovered in production.

**CTAs**
Discuss a similar system → `/contact/`
See how I work → `/services/`

### Case study rules

- "My contribution" names what you did not do. For Underground CRM, say "I am a minor maintainer, not the architect."
- Outcomes separate proven from expected.
- No screenshots containing member data, private infrastructure, API keys or political material.
- No claim of integration that is only planned. Use "planned" and name the dependency.
- Maximum one pull quote per case study, and only if it is a real quote.

## Services `/services/`

**H1:** What I build
**Intro:** Four kinds of work. All of them end with something running and someone able to maintain it.

### Custom software and internal tools

For the process that lives in a spreadsheet, or the vendor system everyone works around.

**You get:** a working application, a database you own, authentication, the two integrations that matter, deployment, and a short handover document.
**Typical:** 3 to 8 weeks. Fixed scope from A\$6,000. [APPROVAL REQUIRED]
**Proof:** PoliCRM, Merry Berry Acai.

### AI systems and agentic workflows

For the AI idea that needs to survive real inputs, real reviewers and a real budget.

**You get:** a scoped workflow, retrieval or tool use where it earns its place, review states, cost and latency limits, an evaluation set, and a fallback when the model is wrong.
**Typical:** 2 to 6 weeks. Fixed scope from A\$8,000. [APPROVAL REQUIRED]
**Proof:** Zetto, Signal.

### Integrations and data plumbing

For the systems that should already talk to each other.

**You get:** an integration with retries, logging, idempotency and a way to see what failed. Imports, exports, sync, reporting.
**Typical:** 1 to 3 weeks. From A\$3,000. [APPROVAL REQUIRED]
**Proof:** PoliCRM electoral roll verification.

### Modernisation and rescue

For the codebase nobody wants to touch.

**You get:** a written assessment, a repair-or-rebuild recommendation with costs, and a phased plan. I can carry out the work or hand it to your team.
**Typical:** audit in 1 week from A\$2,500, then a scoped build. [APPROVAL REQUIRED]
**Proof:** Signal 1.x to 2.0.

### How engagements run

1. A short call or written brief. No discovery workshop unless the problem needs one.
2. A written scope: what is included, what is not, what it costs, when it lands.
3. Weekly working software. You can see progress without a status meeting.
4. Handover: repository, deployment access, documentation. You own the code.

**What this is not:** an agency with account managers, a body shop, a 24/7 support desk, or a design studio. If a project needs a team, I will say so and help you find one.

CTA: See pricing → or Start a conversation →

## Pricing `/pricing/`

**H1:** Pricing
**Intro:** Two ways to buy. Both are written down before work starts.

### Hourly

**A\$150 per hour.** [APPROVAL REQUIRED]
Best for undefined work, audits, small changes and ongoing maintenance. Time tracked to the half hour, invoiced fortnightly, with a written estimate before anything begins.

### Fixed scope

**Quoted per project.** Best when the outcome is clear. The quote covers discovery, architecture, implementation, deployment and handover. Changes to scope are quoted before they are built, not absorbed silently.

Typical ranges: [APPROVAL REQUIRED]
- Integration: A\$3,000 to A\$8,000.
- Internal tool: A\$6,000 to A\$20,000.
- AI workflow: A\$8,000 to A\$30,000.
- Modernisation: audit from A\$2,500, build quoted after.

### Included in every engagement

- A written scope before work starts.
- Architecture decisions recorded where they matter.
- Working software each week.
- Deployment and access handed over.
- Code you own, no licence, no lock-in.

### Not included

- Hosting and third-party service costs.
- Design work beyond interface layout and component use.
- Ongoing support after handover, unless agreed separately.
- GST. [DECISION REQUIRED: inclusive, exclusive, or not registered]

### Questions

**Do you work with clients outside Melbourne?**
Yes. Most work is remote. On-site days are possible in Victoria and interstate.

**What is the minimum engagement?**
A half day for audits and small fixes. Most projects start at A\$3,000. [APPROVAL REQUIRED]

**Who owns the code?**
You do, on final payment. Repository and deployment access transfer at handover.

**What happens if the project is not working out?**
The scope defines checkpoints. Either side can stop at a checkpoint with work to date paid for. No lock-in.

CTA: Send a brief →

## About `/about/`

**H1:** Ethan Cornwill

**Lead:** Independent software engineer in Melbourne. I build systems that have to work when someone else is depending on them.

**Body**

I have been building software since 2013. Most of it independent: products, open source, and production systems for political and community organisations. I also spent ten years running high-volume retail operations, which is where the reliability instinct comes from. When a POS terminal fails on a Friday night, you do not get to write a postmortem and move on. You fix it and then you make sure it does not happen again.

I work across the stack because the problems I take on do not arrive neatly separated. A transport scoring tool needs a Rust data pipeline, a static frontend, a geocoding decision that keeps addresses private, and a methodology a hostile reader can reproduce. A publishing system needs a data model, an editorial process and an AI integration that knows when to stop. The common thread is boundaries: what each part owns, what happens when it fails, and what the next engineer needs to know.

I work alone, which sets the shape of what I take on. One person from first conversation to production means fewer handoffs and faster decisions. It also means I say no to work that needs a team. If that is what you need, I will tell you early.

**What I am not:** an agency, a design studio, a 24/7 support desk, or a junior team with a senior name on the invoice.

**Currently:** building Signal 2.0, Engage and Horizon. Available for projects and senior engineering roles.

**Open to roles**
Senior software engineer, forward deployed engineer, or technical lead in a small team that needs someone to own delivery. Melbourne or remote. [CONFIRM: notice period, role preferences]

**Links:** Resume · GitHub · LinkedIn · Email

## Contact `/contact/`

**H1:** What are you trying to build?

**Intro:** A short brief is enough. If you are not sure yet, describe the problem and I will tell you whether it is a fit.

**Form**

| Field | Label | Type | Required |
|---|---|---|---|
| 1 | Name | text | Yes |
| 2 | Email | email | Yes |
| 3 | What do you need? | textarea | Yes |
| 4 | Budget range | select: under A\$3k, A\$3k to A\$10k, A\$10k to A\$30k, A\$30k+, not sure | No |
| 5 | How did you find me? | text, optional | No |

**Submit:** Send enquiry →

**Microcopy under the button:** I reply within two business days. No newsletter, no sequence.

**Success state:** Thanks. Your message is with me. I reply within two business days. If it is urgent, email ethan@finneh.xyz.

**Error state:** That did not send. Try again, or email ethan@finneh.xyz directly.

**Alternative:** Prefer email? ethan@finneh.xyz

**Employer block:** Hiring for a role instead? Email me with the role and team. Resume →

## 404 `/404`

**Code:** 404
**H1:** This page does not exist.
**Body:** The link is old or wrong. The work is still here.
**Links:** Home · Work · Writing · Contact

## Microcopy

| Context | Copy |
|---|---|
| Availability, positive | Available for projects and senior roles |
| Availability, closed | Booked until [MONTH]. Enquiries still welcome. |
| External link | Opens in a new tab (screen reader only) |
| Email link | Email Ethan Cornwill |
| Resume link | Resume (PDF, 2 pages) |
| Form privacy | Your message goes to my inbox and nowhere else. |
| Footer colophon | Built with Astro. Hosted on Cloudflare. No cookies. |
| Skip link | Skip to content |
| Copy email | Copy email address / Copied |

## Metadata

| Page | Title | Description |
|---|---|---|
| Home | Ethan Cornwill: Senior Software Engineer, Melbourne | I build custom software, AI systems and integrations end to end. Independent engineer in Melbourne, available for projects and senior roles. |
| Work | Work: software and AI systems I have shipped | Eight case studies with the constraints, architecture and outcomes behind them. TypeScript, Rust, Python, Postgres. |
| Signal | Signal 2.0: publishing infrastructure for AI-assisted editorial | How Signal models editorial states, provenance and failure modes. Hono, TypeScript, Postgres. |
| Services | Custom software, AI systems and integrations | Four kinds of engineering work, what each includes, and what it costs. Fixed scope from A\$6,000. |
| Pricing | Pricing and engagement models | A\$150 per hour, or fixed-scope quotes. What is included, what is not, and how to start. |
| About | About Ethan Cornwill, independent software engineer | 13 years building software, mostly independently. Melbourne. Open to projects and senior roles. |
| Writing | Writing: engineering notes | Notes on architecture, AI systems and production software. |
| Contact | Contact Ethan Cornwill | Send a short brief. I reply within two business days. |

## Deletion pass applied

Removed from the current site and not reintroduced:

- "Building hardened infrastructure."
- "Downtime isn't an error code, it's a riot."
- "Shipping systems that don't crack under load."
- "Stealth Founder."
- "Bridging operational leadership and software engineering."
- "Whether you're a startup or an enterprise."
- Every description of what a screenshot already shows.
- Every section intro that only announced the section.
