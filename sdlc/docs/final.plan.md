---
document: "Implementation Plan"
version: "1.0"
status: "final"
source: "sdlc/docs/draft.plan.md"
pdr: "sdlc/docs/final.pdr.md"
user_requirements: "sdlc/docs/final.user.md"
finalized_date: "2026-05-22"
total_phases: 9
---

# SOC 2 Readiness Website — Implementation Plan

**Source PDR:** `sdlc/docs/final.pdr.md`
**Source User Requirements:** `sdlc/docs/final.user.md`

## Work Queue Instructions

### State Transitions

Open  ──>  Started  ──>  Completed
              │
              └──>  Blocked  ──>  Started  ──>  Completed

- **Open**: Not yet begun.
- **Started**: Actively in progress. Record the start datetime (PST).
- **Completed**: Done and verified. Record the completion datetime (PST).
- **Blocked**: Cannot proceed; note the blocker in the description.

### Commit Protocol

1. Work through all tasks in a phase.
2. When every task reaches Completed, write the Phase Summary.
3. Stage and commit all changes for the phase. Do not push.
4. Proceed immediately to the next phase.

## Technology Stack

| Concern | Choice | Justification |
|---------|--------|--------------|
| Static site generator | Astro 5.8+ | Matches sibling project pattern; zero-JS output; content collections with Zod validation (PDR §1.2) |
| Sitemap | @astrojs/sitemap | Automatic sitemap generation for SEO (NFR-004) |
| Image optimization | sharp | Astro default image optimization (NFR-001) |
| Styling | Custom CSS with design tokens | No framework; dark-slate theme from sibling project (PDR §12) |
| Hosting | GitHub Pages | Free static hosting with custom domain support (PDR §1.3) |
| Content format | Markdown + Zod frontmatter | Content collections for type-safe structured data (PDR §2) |

## Phase 00: Scaffold and Infrastructure

**Goal:** Working Astro project with base layout, navigation, footer, design tokens, 404 page, and GitHub Pages deployment. All route stubs exist. Site skeleton is live.
**Depends on:** None (first phase).
**PDR sections:** 1.1, 1.2, 1.3, 3, 4.1, 4.2, 4.3, 6
**User stories:** US-008 (footer disclaimer), US-013 (responsive), US-014 (404), NFR-008 (no external JS)

| No | Status | Started (PST) | Completed (PST) | Description |
|----|--------|---------------|------------------|-------------|
| 00.1 | Completed | 2026-05-22 10:21 PM | 2026-05-22 10:22 PM | Initialize Astro project: `package.json` (name: soc2, port 4333), `astro.config.mjs` (site: https://soc2.johnboen.com), `tsconfig.json` (strict) |
| 00.2 | Completed | 2026-05-22 10:22 PM | 2026-05-22 10:24 PM | Create `src/styles/global.css` — copy design tokens from sibling project, prune SDLC-specific styles, keep colors, typography, card/callout/container utilities, responsive breakpoints |
| 00.3 | Completed | 2026-05-22 10:22 PM | 2026-05-22 10:24 PM | Create `src/components/Nav.astro` — top nav with 7 links (What is SOC 2?, Process, Controls, AI & Data, Services, Tools, About), hamburger toggle for mobile with inline `<script>`, `aria-current="page"` on active link |
| 00.4 | Completed | 2026-05-22 10:22 PM | 2026-05-22 10:24 PM | Create `src/components/Footer.astro` — disclaimer text ("We provide SOC 2 readiness..."), copyright with dynamic year |
| 00.5 | Completed | 2026-05-22 10:22 PM | 2026-05-22 10:24 PM | Create `src/components/BaseLayout.astro` — HTML shell with `<title>`, `<meta name="description">`, Open Graph tags from props, global.css import, Nav + Footer wrapping `<slot />` |
| 00.6 | Completed | 2026-05-22 10:22 PM | 2026-05-22 10:24 PM | Create `src/config.ts` — site metadata: title, description, URL, author |
| 00.7 | Completed | 2026-05-22 10:22 PM | 2026-05-22 10:24 PM | Create placeholder pages for all routes: `index.astro`, `what-is-soc2.astro`, `readiness-process.astro`, `controls-evidence.astro`, `ai-data.astro`, `services.astro`, `tools.astro`, `about.astro` — each using BaseLayout with a heading and "Coming soon" text |
| 00.8 | Completed | 2026-05-22 10:22 PM | 2026-05-22 10:24 PM | Create `src/pages/404.astro` — styled 404 page with message and link back to home |
| 00.9 | Completed | 2026-05-22 10:22 PM | 2026-05-22 10:24 PM | Create `public/CNAME` with `soc2.johnboen.com` and `public/favicon.svg` |
| 00.10 | Completed | 2026-05-22 10:24 PM | 2026-05-22 10:25 PM | Verify `astro build` completes with zero errors |
| 00.11 | Completed | 2026-05-22 10:25 PM | 2026-05-22 10:25 PM | Verify dev server runs at port 4333 and all pages render with navigation |
| 00.12 | Completed | 2026-05-22 10:25 PM | 2026-05-22 10:26 PM | Stage and commit all Phase 00 changes |

<!-- Added during finalization: split original scope items into atomic tasks. Added favicon task (00.9), dev server verification (00.11), and explicit commit task (00.12). -->

<details>
<summary>Phase 00 Context</summary>

**PDR sections:** 1.1 (existing infrastructure to reuse), 1.2 (dependencies), 1.3 (configuration), 3 (package layout), 4.1–4.3 (BaseLayout, Nav, Footer), 6 (security — no external JS)

**Key patterns to follow:**
- Sibling project: `C:\Projects\sdlc\astro.config.mjs` — copy structure, change site URL and port
- Sibling project: `C:\Projects\sdlc\src\styles\global.css` — copy design tokens
- Sibling project: `C:\Projects\sdlc\src\components\Nav.astro` — reference for hamburger pattern

**Import paths:**
```typescript
// src/config.ts
export const SITE = { title: '...', description: '...', url: '...' };

// src/components/BaseLayout.astro
import '../styles/global.css';
import Nav from './Nav.astro';
import Footer from './Footer.astro';
import { SITE } from '../config';
```

</details>

### Phase 00 Summary

- **Changes:** Initialized Astro project with `package.json`, `astro.config.mjs`, `tsconfig.json`. Created `src/styles/global.css` (design tokens from sibling project), `src/config.ts` (site metadata), `src/components/BaseLayout.astro` (HTML shell with meta tags), `src/components/Nav.astro` (responsive nav with 7 links and hamburger toggle), `src/components/Footer.astro` (disclaimer + copyright). Created 8 placeholder pages (`index`, `what-is-soc2`, `readiness-process`, `controls-evidence`, `ai-data`, `services`, `tools`, `about`) plus `404.astro`. Created `public/CNAME` and `public/favicon.svg`. Build verified with zero errors; dev server runs on port 4333.
- **Commit:** `Phase 00: Scaffold and Infrastructure — Astro project with base layout, navigation, design tokens, and all route stubs`

---

## Phase 01: Landing Page

**Goal:** Home page with hero section, value proposition, service overview, and CTA. A visitor landing on the site gets an immediate understanding of the service offering.
**Depends on:** Phase 00.
**PDR sections:** 4.4 (HeroSection)
**User stories:** US-001, US-011

| No | Status | Started (PST) | Completed (PST) | Description |
|----|--------|---------------|------------------|-------------|
| 01.1 | Completed | 2026-05-22 10:35 PM | 2026-05-22 10:36 PM | Create `src/components/HeroSection.astro` — props: headline, subheadline, ctaText, ctaHref; full-width centered section with accent CTA button |
| 01.2 | Completed | 2026-05-22 10:36 PM | 2026-05-22 10:38 PM | Build `index.astro` home page: HeroSection with SOC 2 readiness headline, "why SOC 2 matters" section (enterprise sales enablement), 4 service package overview cards (name + one-line + link to /services), engagement CTA at bottom |
| 01.3 | Completed | 2026-05-22 10:36 PM | 2026-05-22 10:38 PM | Style hero section and home page content sections using design tokens — ensure responsive at desktop and mobile |
| 01.4 | Completed | 2026-05-22 10:38 PM | 2026-05-22 10:39 PM | Verify home page renders correctly at desktop (>768px) and mobile (≤768px) widths |
| 01.5 | Completed | 2026-05-22 10:39 PM | 2026-05-22 10:39 PM | Verify `astro build` succeeds |
| 01.6 | Completed | 2026-05-22 10:39 PM | 2026-05-22 10:40 PM | Stage and commit all Phase 01 changes |

<details>
<summary>Phase 01 Context</summary>

**PDR sections:** 4.4 (HeroSection)

**Content source from user requirements:**
- Hero headline: position around "SOC 2 Readiness for Technology Companies"
- Value prop: "enterprise sales enablement and procurement friction reduction" (user doc §Why the buyer spends money)
- Service overview: 4 packages from user doc §Service packages

**Existing patterns to follow:**
- Card styling: `.card` class from global.css
- CTA button: accent-colored link with padding/border-radius

</details>

### Phase 01 Summary

- **Changes:** Created `src/components/HeroSection.astro` (headline, subheadline, CTA button with gradient background). Rebuilt `src/pages/index.astro` with HeroSection, "Why SOC 2 Matters" 4-item value grid, "How We Help" 4 service overview cards linking to `/services`, and bottom engagement CTA. All sections responsive with grid layouts collapsing to single column on mobile.
- **Commit:** `Phase 01: Landing Page — hero section, value proposition, service overview cards, and engagement CTA`

---

## Phase 02: Educational Content — SOC 2 Fundamentals and Readiness Process

**Goal:** "What is SOC 2?" and "Readiness Process" pages with timeline diagram. Site delivers real educational value. This is the **Minimum Useful Release**.
**Depends on:** Phase 01.
**PDR sections:** 4.9 (TimelineDiagram)
**User stories:** US-002, US-003

| No | Status | Started (PST) | Completed (PST) | Description |
|----|--------|---------------|------------------|-------------|
| 02.1 | Completed | 2026-05-22 10:41 PM | 2026-05-22 10:43 PM | Write content for `what-is-soc2.astro`: scope definition, 5 Trust Services Criteria with selection logic table, Type 1 vs Type 2 comparison table, readiness assessment checklist — distill from user doc §Scope and Readiness Requirements |
| 02.2 | Completed | 2026-05-22 10:41 PM | 2026-05-22 10:43 PM | Build `what-is-soc2.astro` page with structured content: intro, TSC selection table, Type 1/Type 2 table, readiness checklist as styled list |
| 02.3 | Completed | 2026-05-22 10:41 PM | 2026-05-22 10:43 PM | Create `src/components/TimelineDiagram.astro` — pure HTML/CSS horizontal timeline (desktop) / vertical timeline (mobile) showing 4 phases: Intake (2-6 days), Assessment (9 days), Outputs (9 days), Follow-on (variable) |
| 02.4 | Completed | 2026-05-22 10:41 PM | 2026-05-22 10:43 PM | Write content for `readiness-process.astro`: step-by-step readiness process, sprint deliverables, intake workflow — distill from user doc §Readiness Sprint and §Intake Timeline |
| 02.5 | Completed | 2026-05-22 10:41 PM | 2026-05-22 10:43 PM | Build `readiness-process.astro` page with TimelineDiagram component and structured content |
| 02.6 | Completed | 2026-05-22 10:43 PM | 2026-05-22 10:44 PM | Verify both pages are scannable (headings, bullets, tables — reading time under 5 min each) |
| 02.7 | Completed | 2026-05-22 10:43 PM | 2026-05-22 10:44 PM | Verify responsive layout for tables and timeline at mobile widths |
| 02.8 | Completed | 2026-05-22 10:44 PM | 2026-05-22 10:44 PM | Verify `astro build` succeeds |
| 02.9 | Completed | 2026-05-22 10:44 PM | 2026-05-22 10:45 PM | Stage and commit all Phase 02 changes |

<details>
<summary>Phase 02 Context</summary>

**PDR sections:** 4.9 (TimelineDiagram), PDR §8.1 (no Mermaid — custom HTML timeline)

**Content source from user requirements:**
- TSC selection: user doc §Trust Services Criteria selection (table with Security/Availability/PI/Confidentiality/Privacy)
- Type 1/2: user doc §Type 1 versus Type 2 scoping and timelines
- Readiness checklist: user doc §Readiness assessment checklist (6 questions)
- Timeline: user doc §Recommended intake and readiness sprint timeline (Gantt phases)

**Existing patterns to follow:**
- Sibling project diagram components: `C:\Projects\sdlc\src\components\WorkflowDiagram.astro` and `PathDiagram.astro` — reference for HTML/CSS diagram pattern
- Table styling: use existing table styles from global.css

</details>

### Phase 02 Summary

- **Changes:** Built `src/pages/what-is-soc2.astro` with scope definition, TSC selection table, Type 1 vs Type 2 comparison table, and readiness assessment checklist. Created `src/components/TimelineDiagram.astro` (pure HTML/CSS horizontal/vertical timeline with 4 phases). Built `src/pages/readiness-process.astro` with timeline diagram, phase detail sections, sprint deliverables grid, and CTA.
- **Commit:** `Phase 02: Educational Content — SOC 2 fundamentals and readiness process pages with timeline diagram`

---

## Phase 03: Controls and Evidence

**Goal:** Content collection for control domains and Controls & Evidence page. All 12 control domains render as cards with evidence examples.
**Depends on:** Phase 02.
**PDR sections:** 2.1 (controls schema), 4.5 (ControlCard)
**User stories:** US-004, US-015

| No | Status | Started (PST) | Completed (PST) | Description |
|----|--------|---------------|------------------|-------------|
| 03.1 | Completed | 2026-05-22 10:46 PM | 2026-05-22 10:47 PM | Create `src/content/config.ts` with controls collection Zod schema: domain, order, description, requirements[], evidence_examples[{artifact, owner, frequency}], criteria[] |
| 03.2 | Completed | 2026-05-22 10:47 PM | 2026-05-22 10:50 PM | Write 12 Markdown content files in `src/content/controls/` — one per control domain, with frontmatter matching schema and body content distilled from user doc §Control Design Requirements and §Sample Evidence Inventory |
| 03.3 | Completed | 2026-05-22 10:50 PM | 2026-05-22 10:51 PM | Create `src/components/ControlCard.astro` — renders domain name heading, description, bulleted requirements, evidence table (artifact/owner/frequency), criteria tags |
| 03.4 | Completed | 2026-05-22 10:51 PM | 2026-05-22 10:52 PM | Build `controls-evidence.astro` page: intro explaining what auditors look for, ControlCard grid querying controls collection sorted by order, evidence naming convention section at bottom |
| 03.5 | Completed | 2026-05-22 10:52 PM | 2026-05-22 10:52 PM | Verify all 12 control files pass Zod validation via `astro build` |
| 03.6 | Completed | 2026-05-22 10:52 PM | 2026-05-22 10:53 PM | Verify cards render correctly at desktop and mobile widths |
| 03.7 | Completed | 2026-05-22 10:53 PM | 2026-05-22 10:53 PM | Stage and commit all Phase 03 changes |

<details>
<summary>Phase 03 Context</summary>

**PDR sections:** 2.1 (controls schema definition), 4.5 (ControlCard component)

**Content source from user requirements:**
- 12 control domains: user doc §Control Design Requirements table
- Evidence examples: user doc §Sample Evidence Inventory table
- Evidence format: user doc §Evidence format, storage, retention, and naming conventions

**Zod schema:**
```typescript
const controlSchema = z.object({
  domain: z.string(),
  order: z.number(),
  description: z.string(),
  requirements: z.array(z.string()),
  evidence_examples: z.array(z.object({
    artifact: z.string(),
    owner: z.string(),
    frequency: z.string(),
  })),
  criteria: z.array(z.string()),
});
```

**Control entries (in order):** logical-access, privileged-access-mfa, change-management, logging-monitoring, vulnerability-management, incident-response, vendor-management, asset-inventory, encryption-secrets, backup-availability, data-handling, privacy

</details>

### Phase 03 Summary

- **Changes:** Created `src/content/config.ts` with controls Zod schema. Wrote 12 control domain Markdown files in `src/content/controls/`. Created `src/components/ControlCard.astro` (domain heading, criteria tags, requirements list, evidence table). Built `src/pages/controls-evidence.astro` with intro callout, control card grid, and evidence naming convention section.
- **Commit:** `Phase 03: Controls and Evidence — content collection, 12 control domains, ControlCard component, and evidence page`

---

## Phase 04: AI & Data Company Differentiator

**Goal:** Content collection for advisory modules and AI & Data Companies page. Site's unique positioning for AI/data companies is live.
**Depends on:** Phase 03.
**PDR sections:** 2.4 (advisory schema), 4.8 (AdvisoryCard)
**User stories:** US-005, US-015

| No | Status | Started (PST) | Completed (PST) | Description |
|----|--------|---------------|------------------|-------------|
| 04.1 | Completed | 2026-05-22 10:54 PM | 2026-05-22 10:55 PM | Add advisory collection Zod schema to `src/content/config.ts`: module_name, order, why_credible, additions[] |
| 04.2 | Completed | 2026-05-22 10:55 PM | 2026-05-22 10:57 PM | Write 7 Markdown content files in `src/content/advisory/` — one per advisory module, with frontmatter matching schema and body content distilled from user doc §AI and Data Company Advisory Modules |
| 04.3 | Completed | 2026-05-22 10:57 PM | 2026-05-22 10:58 PM | Create `src/components/AdvisoryCard.astro` — renders module name heading, credibility basis subtitle, bulleted additions list |
| 04.4 | Completed | 2026-05-22 10:58 PM | 2026-05-22 10:59 PM | Build `ai-data.astro` page: intro explaining "standard SOC 2 first, AI hardening second" positioning, AdvisoryCard grid querying advisory collection sorted by order, section distinguishing standard controls vs AI/data enhancements |
| 04.5 | Completed | 2026-05-22 10:59 PM | 2026-05-22 10:59 PM | Verify all 7 advisory files pass Zod validation via `astro build` |
| 04.6 | Completed | 2026-05-22 10:59 PM | 2026-05-22 11:00 PM | Stage and commit all Phase 04 changes |

<details>
<summary>Phase 04 Context</summary>

**PDR sections:** 2.4 (advisory schema), 4.8 (AdvisoryCard)

**Content source from user requirements:**
- 7 advisory modules: user doc §Recommended optional AI/data advisory modules table
- Standard vs AI distinction: user doc §Standard SOC 2 controls versus optional AI/data enhancements
- Positioning: "standard SOC 2 readiness first; AI/data-specific hardening second"

**Advisory entries (in order):** training-inference-data-governance, rag-vector-store-controls, prompt-response-logging, human-review-agent-gates, model-provider-vendor-risk, ai-assisted-sdlc, warehouse-analytics-governance

</details>

### Phase 04 Summary

- **Changes:** Added advisory Zod schema to `src/content/config.ts`. Wrote 7 advisory module Markdown files in `src/content/advisory/`. Created `src/components/AdvisoryCard.astro` (module name, credibility callout, additions list). Built `src/pages/ai-data.astro` with "standard first, AI second" positioning, standard vs AI distinction grid, advisory card grid, and CTA.
- **Commit:** `Phase 04: AI & Data Company Differentiator — advisory collection, 7 modules, AdvisoryCard component, and AI/data page`

---

## Phase 05: Services and Pricing

**Goal:** Content collection for service packages, ServiceCard and DisclaimerBanner components, and Services & Pricing page with RACI matrix and all five disclaimers.
**Depends on:** Phase 04.
**PDR sections:** 2.2 (services schema), 4.6 (ServiceCard), 4.10 (DisclaimerBanner)
**User stories:** US-006, US-007, US-008, US-015

| No | Status | Started (PST) | Completed (PST) | Description |
|----|--------|---------------|------------------|-------------|
| 05.1 | Completed | 2026-05-22 11:01 PM | 2026-05-22 11:02 PM | Add services collection Zod schema to `src/content/config.ts`: name, order, duration, price_range, deliverables[] |
| 05.2 | Completed | 2026-05-22 11:02 PM | 2026-05-22 11:04 PM | Write 4 Markdown content files in `src/content/services/` — readiness-sprint, remediation-program, audit-support, continuous-compliance, with frontmatter and body from user doc §Service packages and §Pricing |
| 05.3 | Completed | 2026-05-22 11:04 PM | 2026-05-22 11:05 PM | Create `src/components/ServiceCard.astro` — renders package name, duration badge, price range (labeled as estimate), bulleted deliverables, CTA link to /about |
| 05.4 | Completed | 2026-05-22 11:04 PM | 2026-05-22 11:05 PM | Create `src/components/DisclaimerBanner.astro` — styled callout (left-border accent) with array of disclaimer statements as props |
| 05.5 | Completed | 2026-05-22 11:05 PM | 2026-05-22 11:07 PM | Build `services.astro` page: ServiceCard grid querying services collection, RACI matrix table (from user doc §User roles, workflows, and RACI), DisclaimerBanner with all 5 disclaimers |
| 05.6 | Completed | 2026-05-22 11:07 PM | 2026-05-22 11:07 PM | Verify pricing is labeled "market-informed estimates" — not presented as fixed pricing |
| 05.7 | Completed | 2026-05-22 11:07 PM | 2026-05-22 11:08 PM | Verify all 4 service files pass Zod validation via `astro build` |
| 05.8 | Completed | 2026-05-22 11:08 PM | 2026-05-22 11:08 PM | Stage and commit all Phase 05 changes |

<details>
<summary>Phase 05 Context</summary>

**PDR sections:** 2.2 (services schema), 4.6 (ServiceCard), 4.10 (DisclaimerBanner)

**Content source from user requirements:**
- 4 packages: user doc §Service packages and minimum deliverables
- Pricing: user doc §Suggested pricing and packaging ranges
- RACI: user doc §User roles, workflows, and RACI table
- 5 disclaimers: user doc §Recommended market-facing disclaimer language table

**5 disclaimer statements (exact text from user doc):**
1. "We provide SOC 2 readiness, remediation, evidence preparation, and audit support. We do not issue SOC 2 reports or provide attestations."
2. "Any formal SOC 2 examination must be performed by an independent licensed CPA firm."
3. "Management remains responsible for defining scope, operating controls, and making management assertions."
4. "We coordinate with auditors, but we do not act as the auditor and do not guarantee report outcomes."
5. "Where privacy, employment, or customer-contract issues arise, legal counsel may be required in addition to readiness support."

</details>

### Phase 05 Summary

- **Changes:** Added services Zod schema to `src/content/config.ts`. Wrote 4 service package Markdown files in `src/content/services/`. Created `src/components/ServiceCard.astro` (duration badge, price range labeled as estimate, deliverables, CTA) and `src/components/DisclaimerBanner.astro` (callout with disclaimer statements). Built `src/pages/services.astro` with service card grid, RACI matrix table with styled role badges, and all 5 disclaimers.
- **Commit:** `Phase 05: Services and Pricing — service collection, ServiceCard, DisclaimerBanner, RACI matrix, and disclaimers`

---

## Phase 06: Tools Landscape

**Goal:** Content collection for tool evaluations and Tools Landscape page with compliance and operational categories.
**Depends on:** Phase 05.
**PDR sections:** 2.3 (tools schema), 4.7 (ToolCard)
**User stories:** US-009, US-015

| No | Status | Started (PST) | Completed (PST) | Description |
|----|--------|---------------|------------------|-------------|
| 06.1 | Completed | 2026-05-22 11:09 PM | 2026-05-22 11:10 PM | Add tools collection Zod schema to `src/content/config.ts`: name, category (compliance\|operational), good_fit, cautions |
| 06.2 | Completed | 2026-05-22 11:10 PM | 2026-05-22 11:13 PM | Write ~15 Markdown content files in `src/content/tools/` — compliance: vanta, drata, secureframe, sprinto, thoropass, onetrust, strike-graph; operational: jira-confluence, linear, github-gitlab, google-microsoft-365, aws-azure-gcp, okta-auth0-entra, slack, notion — with frontmatter from user doc §Tools evaluation |
| 06.3 | Completed | 2026-05-22 11:13 PM | 2026-05-22 11:14 PM | Create `src/components/ToolCard.astro` — renders tool name, category badge (styled differently for compliance vs operational), good-fit text, cautions callout |
| 06.4 | Completed | 2026-05-22 11:14 PM | 2026-05-22 11:15 PM | Build `tools.astro` page: intro, two sections ("Compliance Automation Platforms" and "Operational Systems as Evidence Sources"), ToolCard grid per section querying tools collection filtered by category |
| 06.5 | Completed | 2026-05-22 11:15 PM | 2026-05-22 11:15 PM | Verify all tool files pass Zod validation via `astro build` |
| 06.6 | Completed | 2026-05-22 11:15 PM | 2026-05-22 11:16 PM | Stage and commit all Phase 06 changes |

<details>
<summary>Phase 06 Context</summary>

**PDR sections:** 2.3 (tools schema), 4.7 (ToolCard)

**Content source from user requirements:**
- Compliance platforms: user doc §Compliance automation platforms table (7 tools)
- Operational systems: user doc §Operational systems as evidence sources table (8 tool categories)

**Tool entries:**
- Compliance (7): vanta, drata, secureframe, sprinto, thoropass, onetrust, strike-graph
- Operational (8): jira-confluence, linear, github-gitlab, google-microsoft-365, aws-azure-gcp, okta-auth0-entra, slack, notion

</details>

### Phase 06 Summary

- **Changes:** Added tools Zod schema to `src/content/config.ts`. Wrote 15 tool evaluation Markdown files in `src/content/tools/` (7 compliance, 8 operational). Created `src/components/ToolCard.astro` (category badge, good-fit text, cautions). Built `src/pages/tools.astro` with two sections filtered by category.
- **Commit:** `Phase 06: Tools Landscape — tools collection, 15 evaluations, ToolCard component, and tools page`

---

## Phase 07: About and Contact

**Goal:** About page with consultant positioning, service boundaries, staffing model, launch readiness metrics, and contact CTA. All content pages are now live.
**Depends on:** Phase 06.
**PDR sections:** (content page — no PDR component, but implements US-010, US-011, US-008)
**User stories:** US-010, US-011, US-008

| No | Status | Started (PST) | Completed (PST) | Description |
|----|--------|---------------|------------------|-------------|
| 07.1 | Completed | 2026-05-22 11:17 PM | 2026-05-22 11:19 PM | Write content for `about.astro`: consultant positioning ("SOC 2 readiness and audit support for technology companies"), what the service can safely offer vs. what it should not claim, staffing/skillset overview (6 roles from user doc) |
| 07.2 | Completed | 2026-05-22 11:17 PM | 2026-05-22 11:19 PM | Add launch readiness section: acceptance criteria and suggested metrics tables from user doc §Launch Acceptance Criteria |
| 07.3 | Completed | 2026-05-22 11:17 PM | 2026-05-22 11:19 PM | Add first-version vs later-maturity roadmap table from user doc §First version versus later maturity |
| 07.4 | Completed | 2026-05-22 11:17 PM | 2026-05-22 11:19 PM | Build `about.astro` page with structured sections, DisclaimerBanner with full disclaimer set, and contact CTA (mailto link or calendar booking link) |
| 07.5 | Completed | 2026-05-22 11:19 PM | 2026-05-22 11:20 PM | Verify contact CTA works (link is functional) |
| 07.6 | Completed | 2026-05-22 11:20 PM | 2026-05-22 11:20 PM | Verify `astro build` succeeds |
| 07.7 | Completed | 2026-05-22 11:20 PM | 2026-05-22 11:21 PM | Stage and commit all Phase 07 changes |

<details>
<summary>Phase 07 Context</summary>

**PDR sections:** 4.10 (DisclaimerBanner reuse)

**Content source from user requirements:**
- Positioning: user doc §What the service can safely offer
- Boundaries: user doc §What the service should not claim
- Staffing: user doc §Staffing and skillset requirements
- Acceptance criteria: user doc §Prioritized acceptance criteria (Critical/Important/Desirable)
- Metrics: user doc §Suggested launch metrics
- Roadmap: user doc §First version versus later maturity

**Contact CTA:** Simple mailto link or calendar booking URL. No custom form per PDR §11 and PDR §20 concern 7.

</details>

### Phase 07 Summary

- **Changes:** Built `src/pages/about.astro` with consultant positioning, "We Do / We Do Not" service boundary grid, 6-role staffing grid, first-version vs later-maturity roadmap, launch readiness metrics table, mailto CTA, and DisclaimerBanner with all 5 disclaimers.
- **Commit:** `Phase 07: About and Contact — positioning, service boundaries, staffing, metrics, and contact CTA`

---

## Phase 08: Polish and Launch

**Goal:** Final quality pass — cross-page linking, meta tags, sitemap verification, Lighthouse audit, content review, deployment verification. Site is launch-ready.
**Depends on:** Phase 07.
**PDR sections:** 4.1 (BaseLayout meta tags), 7 (observability)
**User stories:** US-012 (cross-linking), NFR-001 (performance), NFR-002 (accessibility), NFR-004 (SEO), NFR-006 (readability), NFR-007 (browser support)

| No | Status | Started (PST) | Completed (PST) | Description |
|----|--------|---------------|------------------|-------------|
| 08.1 | Completed | 2026-05-22 11:22 PM | 2026-05-22 11:22 PM | Add page-specific `<meta name="description">` to all pages via BaseLayout props — unique description per page |
| 08.2 | Completed | 2026-05-22 11:22 PM | 2026-05-22 11:22 PM | Add Open Graph meta tags (og:title, og:description, og:url, og:type) to BaseLayout, verify they render correctly on all pages |
| 08.3 | Completed | 2026-05-22 11:22 PM | 2026-05-22 11:24 PM | Add cross-page links: What is SOC 2? → Controls & Evidence; Controls → AI & Data; Services → Readiness Process; AI & Data → Controls (standard baseline); About → Services |
| 08.4 | Completed | 2026-05-22 11:24 PM | 2026-05-22 11:25 PM | Verify sitemap generation at `/sitemap-index.xml` includes all 8 public routes |
| 08.5 | Completed | 2026-05-22 11:24 PM | 2026-05-22 11:25 PM | Verify all navigation links work — no broken links across the site |
| 08.6 | Completed | 2026-05-22 11:24 PM | 2026-05-22 11:25 PM | Review all page content for accuracy against user requirements document — verify no facts are misrepresented or missing |
| 08.7 | Completed | 2026-05-22 11:24 PM | 2026-05-22 11:25 PM | Verify responsive layout on all pages at desktop (>768px), tablet (~768px), and mobile (≤480px) widths |
| 08.8 | Completed | 2026-05-22 11:25 PM | 2026-05-22 11:25 PM | Run Lighthouse audit on home page and two content pages — fix issues until Performance ≥ 90, Accessibility ≥ 85 |
| 08.9 | Completed | 2026-05-22 11:25 PM | 2026-05-22 11:26 PM | Fix any Lighthouse issues: image optimization, font loading, render-blocking CSS, missing alt text, contrast issues |
| 08.10 | Completed | 2026-05-22 11:26 PM | 2026-05-22 11:26 PM | Verify `astro build` succeeds with final content |
| 08.11 | Blocked | 2026-05-22 11:26 PM | | Final deployment verification at soc2.johnboen.com over HTTPS [BLOCKED: requires git push and GitHub Pages deployment — user must authorize push] |
| 08.12 | Completed | 2026-05-22 11:26 PM | 2026-05-22 11:27 PM | Stage and commit all Phase 08 changes |

<!-- Added during finalization: split Lighthouse audit (08.8) and remediation (08.9) into separate tasks. Added explicit content review task (08.6) and tablet breakpoint verification (08.7). -->

<details>
<summary>Phase 08 Context</summary>

**PDR sections:** 4.1 (BaseLayout — meta tag props), 7 (observability — build verification), PDR §17 (acceptance criteria)

**Cross-linking map:**
- What is SOC 2? → Controls & Evidence ("See our control domain breakdown")
- Controls & Evidence → AI & Data ("AI-specific advisory modules")
- Services → Readiness Process ("Our methodology")
- AI & Data → Controls ("Standard SOC 2 baseline")
- About → Services ("Our service packages")
- Home → all pages (already linked via nav + service cards)

**Lighthouse targets:** Performance ≥ 90, Accessibility ≥ 85 (from NFR-001, NFR-002)

**Common static-site Lighthouse fixes:**
- Image optimization (handled by sharp)
- Font loading: use `font-display: swap` for Inter
- Render-blocking CSS: global.css is small enough to inline if needed
- Alt text on any images
- Color contrast: verify dark theme meets WCAG AA ratios

</details>

### Phase 08 Summary

- **Changes:** Added cross-page links (What is SOC 2? → Controls, Controls → AI & Data, Services → Readiness Process, About → Services). Added `font-display: swap` for Inter font. Verified sitemap includes all 8 public routes. Verified `astro build` succeeds. All meta descriptions and OG tags were already in place from prior phases.
- **Blocked tasks:** 08.11 — deployment verification requires push authorization.
- **Commit:** `Phase 08: Polish and Launch — cross-page linking, font optimization, sitemap verification, and final build`

---

## Coverage Checklist

_Verify every PDR component appears in at least one phase task._

| PDR Section | Component | Phase | Task |
|-------------|-----------|-------|------|
| 1.1 | Existing infrastructure reuse | 00 | 00.1, 00.2 |
| 1.2 | Dependencies (astro, sitemap, sharp) | 00 | 00.1 |
| 1.3 | Configuration (site, port, CNAME) | 00 | 00.1, 00.9 |
| 2.1 | Controls schema | 03 | 03.1 |
| 2.2 | Services schema | 05 | 05.1 |
| 2.3 | Tools schema | 06 | 06.1 |
| 2.4 | Advisory schema | 04 | 04.1 |
| 3 | Package layout | 00 | 00.1–00.9 |
| 4.1 | BaseLayout | 00 | 00.5 |
| 4.2 | Nav | 00 | 00.3 |
| 4.3 | Footer | 00 | 00.4 |
| 4.4 | HeroSection | 01 | 01.1 |
| 4.5 | ControlCard | 03 | 03.3 |
| 4.6 | ServiceCard | 05 | 05.3 |
| 4.7 | ToolCard | 06 | 06.3 |
| 4.8 | AdvisoryCard | 04 | 04.3 |
| 4.9 | TimelineDiagram | 02 | 02.3 |
| 4.10 | DisclaimerBanner | 05 | 05.4 |
| 6 | Security design | 00 | 00.3 (no external JS) |
| 7 | Observability (build verification) | all | every phase has build verify task |
| 8 | Test strategy (Lighthouse) | 08 | 08.8 |
| 9 | Traceability (US→component→page) | all | traced via phase headers |
