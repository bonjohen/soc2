# SOC 2 Readiness Website — Product Design Review

## Gaps in Source Document

### Critical

- **No end-to-end user flows for the website itself.** The draft user requirements describe the SOC 2 readiness *consulting service* in exhaustive detail but do not describe website visitor flows (landing → learn → engage → contact). This PDR infers the website's information architecture and interaction model from the service description and the stated project intent: "educational and informative with opportunity to show some of the advantages to using me to help in a SOC 2 review."

- **No explicit functional requirements for the website.** The draft describes service packages, pricing, controls, evidence — all content for the site — but never states what pages exist, what interactive elements are needed, or what the visitor can do. This PDR designs the site structure based on content categories in the draft and the pattern established by the sibling project (sdlc.johnboen.com).

### Notable

- **No error cases described.** A static site has minimal error states (404, failed form submission). This PDR adds a 404 page and notes on contact-form error handling.
- **Data lifecycle is not applicable.** This is a static site with no persistent user data. Content is managed as source files.
- **Privacy and security are minimal.** No user accounts, no PII storage. The only privacy consideration is a contact form (if included) and analytics.
- **No visual design direction.** This PDR follows the dark-slate design tokens established in the sdlc.johnboen.com sibling project.

## 1. Product Summary

A static website hosted at soc2.johnboen.com via GitHub Pages, built with Astro. The site educates technology company leaders about SOC 2 readiness, demonstrates the consultant's expertise (particularly for AI and data companies), and drives engagement toward the readiness sprint offering. Content is drawn entirely from the user requirements document, which provides the authoritative material on service boundaries, controls, evidence, pricing, and AI/data advisory modules.

## 2. Product Intent

The website serves three purposes:

1. **Educate** — Explain SOC 2 scope, criteria, controls, evidence, and the readiness process in plain language for CTOs, security leads, and founders at small/mid-sized tech companies.
2. **Differentiate** — Position the consultant's AI/data company specialization as a credible value-add on top of standard SOC 2 readiness.
3. **Convert** — Guide visitors toward a readiness sprint engagement through clear service descriptions, pricing transparency, and a contact mechanism.

## 3. Planning Scope

### In Scope

- Static site generation with Astro (matching sdlc.johnboen.com pattern)
- Content pages covering all major sections of the user requirements
- Content collections for structured data (services, controls, evidence, tools)
- Responsive design with dark-slate theme (design tokens from sibling project)
- GitHub Pages deployment via CNAME at soc2.johnboen.com
- Sitemap generation
- 404 page

### Out of Scope

- User accounts or authentication
- Database or server-side processing
- Compliance automation platform (this is a marketing/educational site, not a SaaS tool)
- Payment processing
- Blog/CMS with dynamic content management (content is managed as source files)
- Client portal or document sharing
- Analytics platform integration (can be added later)

## 4. Primary Requirements (from user doc)

The user requirements describe a SOC 2 readiness consulting service. The website must present this information across these content domains:

| Domain | User Doc Sections | Website Purpose |
|--------|-------------------|-----------------|
| Service boundaries | Authoritative Boundaries, Disclaimers | Establish credibility and legal clarity |
| Scope and readiness | Scope Definition, TSC Selection, Type 1/2 | Educate on SOC 2 fundamentals |
| Controls and evidence | Control Design, Evidence Inventory, Templates | Demonstrate depth of knowledge |
| AI/data advisory | AI/Data Advisory Modules | Differentiate from generic consultants |
| Service packages | Packages, Pricing, Staffing | Drive engagement and set expectations |
| Tools evaluation | Compliance Platforms, Operational Systems | Provide practical tool guidance |
| Launch criteria | Acceptance Criteria, Metrics | Show rigor and process maturity |

## 5. Interaction Model

Visitors arrive via search, referral, or direct link. The interaction model is linear-exploratory:

```
Landing Page → Topic Pages → Deep-Dive Content → Contact/Engage
     ↑              ↑              ↑
     └──────────────┴──────────────┘  (navigation allows any-to-any)
```

There are no interactive tools, calculators, or dynamic elements in the first version. The site is content-driven with clear navigation.

## 6. Information Architecture

### 6.1 Page Structure

| Page | Route | Content Source | Purpose |
|------|-------|---------------|---------|
| Home / Landing | `/` | Executive Summary, Why the buyer spends money | Hero, value proposition, service overview, CTA |
| What is SOC 2? | `/what-is-soc2` | Scope, TSC, Type 1/2 | Educational foundation |
| Readiness Process | `/readiness-process` | Readiness checklist, Sprint timeline, Gantt | Step-by-step process walkthrough |
| Controls & Evidence | `/controls-evidence` | Control domains, Evidence inventory | Deep-dive on what auditors expect |
| AI & Data Companies | `/ai-data` | AI/Data Advisory Modules | Differentiator content |
| Services & Pricing | `/services` | Packages, Pricing, RACI | Service offerings and engagement models |
| Tools Landscape | `/tools` | Compliance platforms, Operational systems | Tool evaluation and guidance |
| About / Contact | `/about` | Disclaimers, Staffing, Positioning | Consultant bio, disclaimers, contact CTA |
| 404 | `/404` | — | Not found page |

### 6.2 Content Collections

Following the Astro content collection pattern from the sibling project:

| Collection | Directory | Schema Fields | Used By |
|------------|-----------|---------------|---------|
| `controls` | `src/content/controls/` | id, domain, description, evidence_examples[], criteria_mapping[] | Controls & Evidence page |
| `services` | `src/content/services/` | id, name, duration, deliverables[], price_range, description | Services & Pricing page |
| `tools` | `src/content/tools/` | id, name, category (compliance\|operational), good_fit, cautions | Tools Landscape page |
| `advisory` | `src/content/advisory/` | id, module_name, why_credible, what_to_add[], description | AI & Data page |

### 6.3 Navigation

Top-level navigation with 6–7 items. No nested dropdowns for first version.

```
[SOC 2 Readiness]  What is SOC 2?  Process  Controls  AI & Data  Services  About
```

Mobile: hamburger menu with full-screen overlay.

## 7. Core Pipeline / Data Flow

This is a static site — there is no runtime data flow. The build pipeline is:

```
Content (Markdown + frontmatter)
    ↓
Astro Content Collections (Zod schema validation)
    ↓
Astro Pages (.astro components)
    ↓
Static HTML/CSS (dist/)
    ↓
GitHub Pages (soc2.johnboen.com)
```

Build-time only. No client-side JavaScript required for core functionality.

## 8. Domain-Specific Design: Content Presentation

### 8.1 Control Domain Cards

Each control domain (logical access, change management, incident response, etc.) should be presented as a card with:
- Domain name and icon/visual indicator
- One-line description
- Minimum design requirements (from user doc Section: Control Design Requirements)
- Example evidence artifacts (from user doc Section: Sample Evidence Inventory)
- Mapped Trust Services Criteria

### 8.2 Service Package Cards

Each service package (Readiness Sprint, Remediation Program, Audit Support, Continuous Compliance) presented as a card with:
- Package name
- Duration
- Deliverables list
- Price range
- CTA button

### 8.3 Evidence Examples

Evidence items presented in expandable or tabular format showing:
- Control example
- Artifact examples
- Typical owner
- Frequency
- Notes

### 8.4 Readiness Timeline

The Gantt/Mermaid diagram from the user requirements should be rendered as a visual timeline component, either as a static SVG or as a styled HTML component.

### 8.5 Disclaimer Banners

Service boundary disclaimers (from user doc recommended disclaimer language table) should appear contextually on the Services page and in the footer.

## 9. Data Model

No persistent data model. Content is managed as Markdown files with Zod-validated frontmatter schemas.

### Content Schemas

#### Control

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| id | string | Yes | Slug identifier (e.g., "logical-access") |
| domain | string | Yes | Control domain name |
| order | number | Yes | Display order |
| description | string | Yes | One-line summary |
| requirements | string[] | Yes | Minimum design requirements |
| evidence_examples | object[] | Yes | Artifact, owner, frequency |
| criteria | string[] | Yes | Mapped TSC criteria (e.g., "CC6.1") |

#### Service

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| id | string | Yes | Slug identifier |
| name | string | Yes | Package name |
| order | number | Yes | Display order |
| duration | string | Yes | Recommended duration |
| price_range | string | Yes | Suggested launch range |
| deliverables | string[] | Yes | Minimum deliverables |
| description | string | Yes | Body content in Markdown |

#### Tool

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| id | string | Yes | Slug identifier |
| name | string | Yes | Tool name |
| category | enum | Yes | "compliance" or "operational" |
| good_fit | string | Yes | What it's good for |
| cautions | string | Yes | Limitations or warnings |

#### Advisory

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| id | string | Yes | Slug identifier |
| module_name | string | Yes | Advisory module name |
| order | number | Yes | Display order |
| why_credible | string | Yes | Source of credibility |
| additions | string[] | Yes | What the service should add |
| description | string | Yes | Body content in Markdown |

## 10. Component Design

### Architectural Layers

```
Pages (.astro routes) → Components (.astro) → Content Collections → Static Assets
```

All components are Astro components (server-rendered, zero client JS).

### 10.1 BaseLayout

- **What it does:** Wraps every page with HTML head, meta tags, navigation, and footer.
- **Requirements:** All pages
- **Depends on:** Nav, Footer components
- **Key behaviors:** Sets page title, description meta, Open Graph tags. Includes global CSS.

### 10.2 Nav

- **What it does:** Top-level navigation bar with responsive hamburger menu.
- **Requirements:** All pages
- **Depends on:** Site config (navigation items)
- **Key behaviors:** Highlights current page. Collapses to hamburger on mobile. Minimal JS for menu toggle only.

### 10.3 Footer

- **What it does:** Site footer with disclaimer text, copyright, and links.
- **Requirements:** All pages, Disclaimer requirements from user doc
- **Key behaviors:** Always displays the core service-boundary disclaimer.

### 10.4 ControlCard

- **What it does:** Renders a single control domain as a styled card.
- **Requirements:** Controls & Evidence page
- **Depends on:** `controls` content collection
- **Key behaviors:** Shows domain name, description, requirements list, and evidence examples.

### 10.5 ServiceCard

- **What it does:** Renders a service package as a pricing/offering card.
- **Requirements:** Services page
- **Depends on:** `services` content collection
- **Key behaviors:** Shows package name, duration, deliverables, price range, and CTA.

### 10.6 ToolCard

- **What it does:** Renders a tool evaluation as a comparison card.
- **Requirements:** Tools page
- **Depends on:** `tools` content collection
- **Key behaviors:** Shows tool name, category badge, good-fit text, and cautions.

### 10.7 AdvisoryCard

- **What it does:** Renders an AI/data advisory module.
- **Requirements:** AI & Data page
- **Depends on:** `advisory` content collection
- **Key behaviors:** Shows module name, credibility basis, and additions list.

### 10.8 TimelineDiagram

- **What it does:** Renders the readiness sprint timeline as a styled HTML component.
- **Requirements:** Readiness Process page
- **Depends on:** Static data (sprint phases and durations)
- **Key behaviors:** Visual timeline showing intake → assessment → outputs → follow-on phases.

### 10.9 DisclaimerBanner

- **What it does:** Renders a contextual disclaimer banner.
- **Requirements:** Services page, About page
- **Key behaviors:** Styled callout with the recommended disclaimer language from the user doc.

### 10.10 HeroSection

- **What it does:** Landing page hero with headline, subheadline, and CTA.
- **Requirements:** Home page
- **Key behaviors:** Eye-catching intro with clear value proposition.

## 11. Privacy and Permissions

- No user data is collected or stored.
- No authentication or authorization.
- No cookies beyond what GitHub Pages may set.
- If a contact form is added later, it should use a third-party form service (Formspree, Netlify Forms, etc.) with a privacy notice.
- The site itself contains no PII.

## 12. User Interface Requirements

### Design System

Follow the sibling project's design tokens:

| Token | Value | Purpose |
|-------|-------|---------|
| `--color-bg` | `#0f172a` | Dark navy background |
| `--color-surface` | `#1e293b` | Card/elevated surface |
| `--color-border` | `#334155` | Subtle borders |
| `--color-text` | `#cbd5e1` | Body text |
| `--color-heading` | `#f1f5f9` | Headings |
| `--color-accent` | `#60a5fa` | Links, CTAs, highlights |
| `--color-accent-hover` | `#93c5fd` | Hover states |
| `--font-body` | Inter, system-ui, sans-serif | Body text |
| `--font-mono` | ui-monospace, monospace | Code/technical text |

### Responsive Breakpoints

- Desktop: > 768px (full navigation, multi-column cards)
- Mobile: ≤ 768px (hamburger menu, single-column stack)
- Small mobile: ≤ 480px (tighter padding)

### Page Templates

Two layout patterns:
1. **Landing layout** — Hero section + content sections with full-width backgrounds
2. **Content layout** — Constrained-width prose with sidebar navigation (optional)

## 13. State Model

Not applicable. Static site with no runtime state beyond browser navigation.

## 14. Error Handling

| Error Case | Handling |
|------------|----------|
| 404 Not Found | Custom 404.astro page with navigation back to home |
| Build failure | Astro build errors surface at build time; no runtime errors |
| Broken links | Validated during build via link checking (can add later) |

## 15. Platform and Implementation Risks

| Risk | Threatens | Validate | Fallback |
|------|-----------|----------|----------|
| Content volume overwhelms navigation | Usability — visitors can't find what they need | User test with 3–5 target-persona visitors after Phase 2 | Consolidate pages; add search or filtering |
| Mermaid/timeline rendering fails in some browsers | Process page visual | Test in Chrome, Firefox, Safari, Edge | Replace with static SVG or styled HTML table |
| GitHub Pages CNAME propagation delay | Launch timeline | Test CNAME setup in Phase 0 | Use github.io URL temporarily |
| Content from user doc is too dense for web | Engagement — visitors bounce | Check page length and reading time per page | Break dense sections into expandable accordions or sub-pages |

## 16. Security and Privacy Requirements

- Serve over HTTPS (GitHub Pages default).
- No server-side code, no injection vectors.
- No external JavaScript dependencies in the first version (no analytics, no chat widgets).
- If contact form is added, use a reputable third-party with its own security posture.
- Content is public; no confidential information in the repository.

## 17. Acceptance Criteria

| Criterion | Measurable Target |
|-----------|------------------|
| All pages render without errors | `astro build` completes with zero errors |
| Site is accessible at soc2.johnboen.com | CNAME resolves and HTTPS works |
| Navigation works on desktop and mobile | All nav links functional at both breakpoints |
| Content covers all user doc domains | Every section from the user requirements maps to at least one page |
| Disclaimers are visible | Service-boundary disclaimers appear on Services page and in footer |
| Page load performance | Lighthouse performance score ≥ 90 |
| Accessibility baseline | Lighthouse accessibility score ≥ 85 |

## 18. Recommended Planning Phases

1. **Phase 0 — Scaffold and Infrastructure:** Astro project init, design tokens, base layout, navigation, footer, 404, GitHub Pages deployment with CNAME.
2. **Phase 1 — Landing Page and Core Navigation:** Home page with hero, value proposition sections, and working nav across all placeholder pages.
3. **Phase 2 — Educational Content Pages:** "What is SOC 2?" and "Readiness Process" pages with the timeline diagram component.
4. **Phase 3 — Controls and Evidence:** Content collection for controls, ControlCard component, Controls & Evidence page with all 12 control domains.
5. **Phase 4 — AI & Data Differentiator:** Content collection for advisory modules, AdvisoryCard component, AI & Data Companies page.
6. **Phase 5 — Services and Pricing:** Content collection for services, ServiceCard component, Services & Pricing page with disclaimer banners.
7. **Phase 6 — Tools Landscape:** Content collection for tools, ToolCard component, Tools page with both compliance and operational categories.
8. **Phase 7 — About and Contact:** About page with consultant positioning, disclaimers, staffing model, and contact CTA.
9. **Phase 8 — Polish and Launch:** Cross-page linking, sitemap verification, meta tags, Open Graph, final content review, Lighthouse audit, deployment verification.

## 19. Planning Notes

- The sibling project (sdlc.johnboen.com) is the primary pattern source. Reuse its design tokens, layout patterns, and Astro configuration approach.
- Content volume is the main risk. The user requirements document is ~390 lines of dense material. Web pages should distill this into scannable, card-based layouts rather than dumping raw text.
- The site is a marketing and educational tool, not a compliance platform. Keep the visitor's journey simple: learn → understand value → engage.
- No client-side JavaScript beyond the mobile nav toggle. Astro's static output is the right fit.

## 20. Concerns for Release Planning

1. **Content distillation effort (all phases).** The user requirements document contains research-grade detail. Each content phase needs explicit scope for what to include versus what to leave out. The plan should allocate content curation as distinct work items, not assume the Markdown files write themselves.

2. **Design token reuse (Phase 0).** The plan must decide whether to copy the sibling project's `global.css` directly or start fresh. Copying is faster but may carry styles that don't apply. Recommendation: copy and prune.

3. **Content collection schema validation (Phases 3–6).** Each content collection adds a Zod schema. Schema design should happen at the start of each content phase, not as an afterthought, because schema changes after content files exist require migration.

4. **Timeline/diagram rendering (Phase 2).** The user requirements include a Mermaid Gantt chart. The plan needs to decide: render Mermaid at build time, convert to static SVG, or build a custom HTML timeline component. The sibling project uses custom HTML diagrams (WorkflowDiagram, PathDiagram), not Mermaid.

5. **Disclaimer placement (Phase 5, Phase 7).** The user requirements specify five specific disclaimer statements. The plan must ensure these appear in the footer (global) and contextually on specific pages. The DisclaimerBanner component handles this, but content placement is a design decision.

6. **GitHub Pages CNAME (Phase 0).** This should be validated early. If the user hasn't configured DNS yet, Phase 0 should include a task to verify or flag it as blocked.

7. **Contact mechanism (Phase 7).** The PDR defers contact form implementation to a later iteration. Phase 7 should include a simple mailto link or calendar booking link as the CTA, not a custom form.
