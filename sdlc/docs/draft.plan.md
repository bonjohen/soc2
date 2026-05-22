# SOC 2 Readiness Website — Phased Release Plan

## Gaps in Source Document

### Notable

- **No test strategy in the PDR.** This is a static site with no server-side logic, so the test strategy is limited to build verification, link checking, and Lighthouse audits. This plan includes build-verification tasks per phase as a default.
- **No state model in the PDR.** Not applicable for a static site — no impact on phase ordering.
- **UI requirements reference sibling project but don't include mockups.** This plan assumes the design tokens and layout patterns from sdlc.johnboen.com are sufficient starting points. Each content phase includes a visual review task.

## 1. Release Strategy

The site is built content-outward: infrastructure first, then educational content, then differentiator content, then commercial content, then polish. This ordering reflects dependency (layout before pages, collections before collection-driven pages) and visitor value (educational content establishes credibility before service/pricing pages ask for engagement).

Risk is low — this is a static site with no platform dependencies beyond GitHub Pages. The primary risk is content volume and curation quality, which is addressed by keeping content phases focused on one collection each.

PDR recommended 9 phases (0–8). This plan uses 9 phases with the same boundaries because the PDR's ordering already follows dependency and value sequencing. No reordering needed.

## 2. Release Milestones

| Milestone | Phase | What the visitor can do |
|-----------|-------|------------------------|
| **Minimum Useful Release** | Phase 2 | Visitor can land on the site, understand what SOC 2 readiness is, see the process, and navigate between pages. Educational value is live. |
| **First Full Feature Release** | Phase 8 | All content pages live, all collections populated, disclaimers in place, meta tags set, Lighthouse passing, site fully deployed. |

---

## Phase 0 — Scaffold and Infrastructure

**Purpose:** Establish the Astro project, design system, base layout, navigation, footer, 404 page, and GitHub Pages deployment. After this phase, the site skeleton is live at soc2.johnboen.com with placeholder pages.

**Scope:**
1. Initialize Astro project with `package.json`, `astro.config.mjs`, `tsconfig.json` matching sibling project patterns.
2. Copy and prune design tokens from sibling project's `global.css` — remove styles specific to SDLC content, keep color palette, typography, card/callout utilities, responsive breakpoints.
3. Create `BaseLayout.astro` with HTML head (title, meta, favicon), global CSS import, Nav, and Footer slots.
4. Create `Nav.astro` component with top-level navigation links and responsive hamburger menu (minimal JS for toggle).
5. Create `Footer.astro` component with core service-boundary disclaimer and copyright.
6. Create placeholder `.astro` pages for all routes: `/`, `/what-is-soc2`, `/readiness-process`, `/controls-evidence`, `/ai-data`, `/services`, `/tools`, `/about`.
7. Create `404.astro` page with navigation back to home.
8. Add `public/CNAME` file with `soc2.johnboen.com`.
9. Add `@astrojs/sitemap` integration and configure `astro.config.mjs` with `site: 'https://soc2.johnboen.com'`.
10. Verify `astro build` completes without errors.
11. Verify GitHub Pages deployment and CNAME resolution (or flag DNS as blocked).

**Deliverables:**
- Working Astro project with all route stubs
- BaseLayout, Nav, Footer components
- Design token CSS
- GitHub Pages deployment pipeline
- CNAME configured

**Acceptance Criteria:**
- `astro build` succeeds with zero errors.
- All placeholder pages render in the browser with navigation.
- Footer displays the disclaimer: "We provide SOC 2 readiness, remediation, evidence preparation, and audit support. We do not issue SOC 2 reports or provide attestations."
- Mobile hamburger menu opens and closes.
- Site is accessible at soc2.johnboen.com (or github.io URL if DNS is pending).

---

## Phase 1 — Landing Page

**Purpose:** Build the home page with hero section, value proposition, service overview, and call-to-action. After this phase, a visitor landing on the site gets a clear understanding of what the service offers.

**Scope:**
1. Create `HeroSection.astro` component with headline, subheadline, and CTA button.
2. Build home page (`index.astro`) with hero, "why SOC 2 matters" section (drawn from user doc: "enterprise sales enablement and procurement friction reduction"), service package overview cards, and engagement CTA.
3. Create `src/config.ts` with site metadata (title, description, URL, social links).
4. Style hero and home page sections using design tokens.
5. Verify responsive layout at desktop and mobile breakpoints.

**Deliverables:**
- HeroSection component
- Fully styled landing page
- Site config module

**Acceptance Criteria:**
- Home page loads with hero, value proposition, service overview, and CTA.
- Page is readable and well-structured at both desktop (>768px) and mobile (≤768px) widths.
- CTA links to `/about` or `/services` (whichever is the engagement target).

---

## Phase 2 — Educational Content: SOC 2 Fundamentals and Readiness Process

**Purpose:** Build the two core educational pages that establish credibility and teach visitors about SOC 2. After this phase, the site delivers real educational value — this is the Minimum Useful Release.

**Scope:**
1. Build "What is SOC 2?" page (`what-is-soc2.astro`) covering: scope definition, Trust Services Criteria selection logic, Type 1 vs Type 2 comparison, readiness assessment checklist. Content distilled from user doc Sections: Scope and Readiness Requirements.
2. Build `TimelineDiagram.astro` component rendering the readiness sprint timeline as styled HTML (not Mermaid — follow sibling project's custom diagram pattern). Phases: Intake → Assessment → Outputs → Follow-on.
3. Build "Readiness Process" page (`readiness-process.astro`) covering: recommended intake and sprint timeline (with TimelineDiagram), the step-by-step process, and what the readiness sprint produces. Content distilled from user doc Sections: Readiness Sprint, Intake Timeline.
4. Add TSC selection table (Security always, Availability/Processing Integrity/Confidentiality/Privacy conditional) as a styled HTML table.
5. Add Type 1 vs Type 2 comparison table as a styled component.
6. Verify content is scannable (headings, bullets, tables — not walls of text).

**Deliverables:**
- What is SOC 2? page with criteria tables
- Readiness Process page with timeline diagram
- TimelineDiagram component

**Acceptance Criteria:**
- Both pages render with well-structured, scannable content.
- TSC selection table clearly shows when each criterion applies.
- Type 1/Type 2 comparison is understandable to a non-technical founder.
- Timeline diagram renders correctly at desktop and mobile widths.
- A visitor with no SOC 2 knowledge can understand the basics after reading these two pages.

---

## Phase 3 — Controls and Evidence

**Purpose:** Build the content collection for control domains and the Controls & Evidence page. After this phase, visitors can explore the 12 control domains with evidence examples.

**Scope:**
1. Define `controls` content collection schema in `src/content/config.ts` with Zod: id, domain, order, description, requirements[], evidence_examples[], criteria[].
2. Create 12 Markdown files in `src/content/controls/` — one per control domain from the user doc: logical-access, privileged-access-mfa, change-management, logging-monitoring, vulnerability-management, incident-response, vendor-management, asset-inventory, encryption-secrets, backup-availability, data-handling, privacy.
3. Create `ControlCard.astro` component that renders a control domain card with domain name, description, requirements list, evidence examples, and criteria tags.
4. Build "Controls & Evidence" page (`controls-evidence.astro`) that queries the controls collection and renders ControlCards in a grid/list layout.
5. Add an evidence format/naming convention section at the bottom of the page (from user doc: evidence storage and naming requirements).

**Deliverables:**
- Controls content collection with 12 entries
- ControlCard component
- Controls & Evidence page

**Acceptance Criteria:**
- All 12 control domains render as cards with requirements and evidence examples.
- Cards are visually consistent and scannable.
- Evidence naming convention section is present.
- `astro build` validates all content files against the Zod schema without errors.

---

## Phase 4 — AI & Data Company Differentiator

**Purpose:** Build the content collection for AI/data advisory modules and the differentiator page. After this phase, the site's unique positioning for AI and data companies is live.

**Scope:**
1. Define `advisory` content collection schema in `src/content/config.ts`: id, module_name, order, why_credible, additions[], description.
2. Create 7 Markdown files in `src/content/advisory/` — one per advisory module from the user doc: training-inference-data-governance, rag-vector-store-controls, prompt-response-logging, human-review-agent-gates, model-provider-vendor-risk, ai-assisted-sdlc, warehouse-analytics-governance.
3. Create `AdvisoryCard.astro` component that renders an advisory module card with module name, credibility basis, and additions list.
4. Build "AI & Data Companies" page (`ai-data.astro`) with intro section explaining the "standard SOC 2 first, AI hardening second" positioning, then AdvisoryCards for each module.
5. Add a section distinguishing standard controls vs. optional AI/data enhancements (from user doc: Standard SOC 2 controls versus optional AI/data enhancements).

**Deliverables:**
- Advisory content collection with 7 entries
- AdvisoryCard component
- AI & Data Companies page

**Acceptance Criteria:**
- All 7 advisory modules render as cards with credibility basis and additions.
- Page clearly positions AI/data advisory as an enhancement, not a separate SOC 2 standard.
- The distinction between standard controls and AI/data enhancements is explicit.
- `astro build` validates all content files.

---

## Phase 5 — Services and Pricing

**Purpose:** Build the content collection for service packages and the commercial page. After this phase, visitors can see what the service offers, what it costs, and how engagement works.

**Scope:**
1. Define `services` content collection schema in `src/content/config.ts`: id, name, order, duration, price_range, deliverables[], description.
2. Create 4 Markdown files in `src/content/services/` — one per package: readiness-sprint, remediation-program, audit-support, continuous-compliance.
3. Create `ServiceCard.astro` component that renders a service package card with name, duration, deliverables, price range, and CTA button.
4. Create `DisclaimerBanner.astro` component that renders a styled callout with disclaimer text.
5. Build "Services & Pricing" page (`services.astro`) with ServiceCards in a grid, RACI overview table, and DisclaimerBanner with all five recommended disclaimers from the user doc.
6. Add the RACI matrix table (from user doc: User roles, workflows, and RACI).

**Deliverables:**
- Services content collection with 4 entries
- ServiceCard component
- DisclaimerBanner component
- Services & Pricing page with RACI table

**Acceptance Criteria:**
- All 4 service packages render as cards with pricing and deliverables.
- All 5 disclaimer statements from the user doc are visible on the page.
- RACI matrix is rendered as a readable table.
- CTA buttons link to the About/Contact page.
- Pricing is clearly labeled as "market-informed estimates" per user doc guidance.

---

## Phase 6 — Tools Landscape

**Purpose:** Build the content collection for tool evaluations and the tools guidance page. After this phase, visitors can see practical tool recommendations.

**Scope:**
1. Define `tools` content collection schema in `src/content/config.ts`: id, name, category, good_fit, cautions.
2. Create Markdown files in `src/content/tools/` — one per tool from the user doc. Compliance platforms: vanta, drata, secureframe, sprinto, thoropass, onetrust, strike-graph. Operational: jira-confluence, linear, github-gitlab, google-microsoft-365, aws-azure-gcp, okta-auth0-entra, slack, notion.
3. Create `ToolCard.astro` component that renders a tool evaluation card with name, category badge, good-fit text, and cautions.
4. Build "Tools Landscape" page (`tools.astro`) with tools grouped by category (Compliance Automation Platforms, Operational Systems as Evidence Sources), each group rendered as a card grid.

**Deliverables:**
- Tools content collection with ~15 entries
- ToolCard component
- Tools Landscape page

**Acceptance Criteria:**
- All tools from the user doc render as cards grouped by category.
- Each card clearly shows what the tool is good for and its cautions.
- Category grouping is visually distinct (section headings or badges).
- `astro build` validates all content files.

---

## Phase 7 — About and Contact

**Purpose:** Build the about/contact page with consultant positioning, service boundaries, staffing model, and contact CTA. After this phase, all content pages are live.

**Scope:**
1. Build "About" page (`about.astro`) with: consultant positioning ("SOC 2 readiness and audit support for technology companies"), service boundary explanation, staffing/skillset overview (from user doc: Staffing and skillset requirements), and first-version vs. later-maturity roadmap.
2. Add contact CTA — mailto link or calendar booking link (no custom form in first version per PDR).
3. Add DisclaimerBanner with full disclaimer set.
4. Add "launch readiness" section showing the acceptance criteria and suggested metrics from the user doc (demonstrates rigor).

**Deliverables:**
- About/Contact page
- Contact CTA mechanism

**Acceptance Criteria:**
- About page clearly states what the service is and is not.
- Contact CTA is functional (link works).
- All disclaimers are present.
- Page conveys credibility and expertise without overclaiming.

---

## Phase 8 — Polish and Launch

**Purpose:** Final quality pass — cross-page linking, meta tags, sitemap, accessibility audit, performance audit, content review. After this phase, the site is launch-ready.

**Scope:**
1. Add Open Graph meta tags to all pages (title, description, image, URL) via BaseLayout.
2. Add `<meta name="description">` to all pages with page-specific descriptions.
3. Verify sitemap generation includes all routes.
4. Add cross-page links where content references other pages (e.g., Controls page links to relevant advisory modules, Services page links to Process page).
5. Run Lighthouse audit and fix issues until Performance ≥ 90 and Accessibility ≥ 85.
6. Review all content for accuracy against the user requirements document.
7. Verify all navigation links work (no broken links).
8. Verify responsive layout on all pages at desktop, tablet, and mobile widths.
9. Add `favicon.svg` to `public/`.
10. Final deployment verification at soc2.johnboen.com.

**Deliverables:**
- Complete meta tags on all pages
- Verified sitemap
- Lighthouse scores meeting targets
- Cross-page linking
- Final deployment

**Acceptance Criteria:**
- Lighthouse Performance ≥ 90, Accessibility ≥ 85.
- All pages have unique meta descriptions and Open Graph tags.
- Sitemap at `/sitemap-index.xml` includes all public routes.
- No broken navigation links.
- Site is live and accessible at soc2.johnboen.com over HTTPS.
- Content has been reviewed for accuracy against the user requirements document.

---

## Cross-Phase Requirements

### Content Quality

Every content phase (2–7) must distill the user requirements document into web-appropriate content. Raw research text should not be pasted directly. Each page should be scannable (headings, bullets, cards, tables) with reading time under 5 minutes for main content.

### Design Consistency

All pages must use the shared design tokens and layout patterns established in Phase 0. No page should introduce one-off styles.

### Build Verification

Every phase must end with a successful `astro build`. No phase should leave the build broken.

### Disclaimer Visibility

The core service-boundary disclaimer must appear in the footer on every page (established in Phase 0). Additional contextual disclaimers appear on the Services and About pages (Phases 5, 7).

---

## Minimum Useful Release

**Phase 2** — After completing Phases 0–2, the site has a working landing page, educational content about SOC 2 fundamentals, and the readiness process walkthrough. A visitor can learn what SOC 2 is, understand the readiness process, and see the timeline. This is enough to share as a credibility-building resource.

## First Full Feature Release

**Phase 8** — After completing all phases, every content domain from the user requirements is represented, all collections are populated, disclaimers are in place, meta tags are set, and Lighthouse scores meet targets. The site is ready for broad distribution.

## Concerns for Finalization

1. **Content curation scope per phase.** Each content phase (2–7) needs explicit task items for writing/distilling content, not just for building components. The finalizer should add "write content for [page]" as a distinct task alongside "build [component]."

2. **Zod schema design timing.** Phases 3–6 each introduce a content collection. The schema should be defined and tested before content files are created. The finalizer should sequence schema tasks before content-writing tasks within each phase.

3. **Mobile navigation JS.** Phase 0 includes a hamburger menu toggle that requires minimal client-side JavaScript. This is the only JS in the entire site. The finalizer should ensure this is implemented as an Astro `<script>` tag, not a framework component.

4. **CNAME and DNS.** Phase 0 includes CNAME setup. If DNS is not yet configured, the task should be marked as blocked with a fallback to the github.io URL. The finalizer should add a verification task.

5. **Lighthouse remediation.** Phase 8 includes Lighthouse audits. Common fixes for static sites: image optimization (already handled by sharp), font loading strategy, render-blocking CSS. The finalizer should add specific remediation tasks if scores are below target.

6. **Cross-linking depth.** Phase 8 adds cross-page links. The finalizer should define which pages link to which (e.g., "What is SOC 2?" → Controls & Evidence for details, Services → Process for methodology, AI & Data → Controls for standard baseline).
