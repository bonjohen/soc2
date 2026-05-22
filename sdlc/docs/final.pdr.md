---
document: "Physical Design Requirements"
version: "1.0"
status: "final"
source: "sdlc/docs/draft.pdr.md"
user_requirements: "sdlc/docs/final.user.md"
finalized_date: "2026-05-22"
---

# SOC 2 Readiness Website — Physical Design Requirements

**Source document:** `sdlc/docs/final.user.md`
**Project root:** `C:\Projects\soc2`
**Date:** 2026-05-22

## 1. System Context

### 1.1 Existing Infrastructure to Reuse

| Asset | Location | Reuse Strategy |
|-------|----------|---------------|
| Astro project pattern | `C:\Projects\sdlc` (sibling project) | Copy `astro.config.mjs`, `tsconfig.json`, `package.json` structure; adapt for soc2 site URL and port |
| Design tokens (CSS) | `C:\Projects\sdlc\src\styles\global.css` | Copy and prune — keep color palette, typography, card/callout utilities, responsive breakpoints; remove SDLC-specific styles |
| BaseLayout pattern | `C:\Projects\sdlc\src\layouts\BaseLayout.astro` | Use as reference for HTML head structure, meta tags, slot pattern; write from scratch for soc2 |
| Content collection pattern | `C:\Projects\sdlc\src\content\config.ts` | Use as reference for Zod schema definition pattern; write soc2-specific schemas |
| GitHub Pages deployment | `C:\Projects\sdlc\public\CNAME` | Same deployment model; create `public/CNAME` with `soc2.johnboen.com` |

### 1.2 New Dependencies

| Package | Purpose | Version Constraint | License |
|---------|---------|-------------------|---------|
| astro | Static site generator | ^5.8.0 | MIT |
| @astrojs/sitemap | Automatic sitemap generation | ^3.7.0 | MIT |
| sharp | Image optimization (Astro default) | ^0.33.0 | Apache-2.0 |

No other runtime or build dependencies. No CSS framework, no JavaScript framework, no analytics SDK.

### 1.3 Configuration

| Variable | Type | Default | Description |
|----------|------|---------|-------------|
| `site` (astro.config) | string | `https://soc2.johnboen.com` | Canonical site URL for sitemap and meta tags |
| `base` (astro.config) | string | `/` | Base path |
| `dev port` | number | `4333` | Dev server port (from global port registry: Certification row) |
| `CNAME` | string | `soc2.johnboen.com` | Custom domain for GitHub Pages |

<!-- Added during finalization: dev port assigned from the global port registry in CLAUDE.md. The draft PDR did not specify a port. -->

## 2. Data Model

No persistent database. Content is managed as Markdown files with Zod-validated frontmatter. The schemas below define the content collections.

### 2.1 Schema: Controls Collection

```typescript
// src/content/config.ts — controls collection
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

**Implements:** US-004

**Entries (12):** logical-access, privileged-access-mfa, change-management, logging-monitoring, vulnerability-management, incident-response, vendor-management, asset-inventory, encryption-secrets, backup-availability, data-handling, privacy

### 2.2 Schema: Services Collection

```typescript
const serviceSchema = z.object({
  name: z.string(),
  order: z.number(),
  duration: z.string(),
  price_range: z.string(),
  deliverables: z.array(z.string()),
});
```

**Implements:** US-006

**Entries (4):** readiness-sprint, remediation-program, audit-support, continuous-compliance

### 2.3 Schema: Tools Collection

```typescript
const toolSchema = z.object({
  name: z.string(),
  category: z.enum(['compliance', 'operational']),
  good_fit: z.string(),
  cautions: z.string(),
});
```

**Implements:** US-009

**Entries (~15):** vanta, drata, secureframe, sprinto, thoropass, onetrust, strike-graph, jira-confluence, linear, github-gitlab, google-microsoft-365, aws-azure-gcp, okta-auth0-entra, slack, notion

### 2.4 Schema: Advisory Collection

```typescript
const advisorySchema = z.object({
  module_name: z.string(),
  order: z.number(),
  why_credible: z.string(),
  additions: z.array(z.string()),
});
```

**Implements:** US-005

**Entries (7):** training-inference-data-governance, rag-vector-store-controls, prompt-response-logging, human-review-agent-gates, model-provider-vendor-risk, ai-assisted-sdlc, warehouse-analytics-governance

### 2.5 Seed Data

All content is authored by the site owner, derived from the user requirements research document. No external data sources. No seed scripts. Content is committed as Markdown files in `src/content/`.

## 3. Package Layout

```
soc2/
  public/
    CNAME                          # GitHub Pages custom domain
    favicon.svg                    # Site favicon
  src/
    config.ts                      # Site metadata (title, description, URL)
    content/
      config.ts                    # Zod schemas for all collections
      controls/                    # 12 Markdown files
        logical-access.md
        privileged-access-mfa.md
        change-management.md
        logging-monitoring.md
        vulnerability-management.md
        incident-response.md
        vendor-management.md
        asset-inventory.md
        encryption-secrets.md
        backup-availability.md
        data-handling.md
        privacy.md
      services/                    # 4 Markdown files
        readiness-sprint.md
        remediation-program.md
        audit-support.md
        continuous-compliance.md
      tools/                       # ~15 Markdown files
        vanta.md
        drata.md
        ...
      advisory/                    # 7 Markdown files
        training-inference-data-governance.md
        rag-vector-store-controls.md
        ...
    components/
      BaseLayout.astro             # HTML shell, head, meta, nav + footer slots
      Nav.astro                    # Top navigation with responsive hamburger
      Footer.astro                 # Footer with disclaimer and copyright
      HeroSection.astro            # Landing page hero
      ControlCard.astro            # Control domain card
      ServiceCard.astro            # Service package card
      ToolCard.astro               # Tool evaluation card
      AdvisoryCard.astro           # AI/data advisory module card
      TimelineDiagram.astro        # Readiness sprint timeline visual
      DisclaimerBanner.astro       # Contextual disclaimer callout
    pages/
      index.astro                  # Home / Landing
      what-is-soc2.astro           # SOC 2 fundamentals
      readiness-process.astro      # Readiness process with timeline
      controls-evidence.astro      # Controls & evidence deep-dive
      ai-data.astro                # AI & data company differentiator
      services.astro               # Services & pricing
      tools.astro                  # Tools landscape
      about.astro                  # About & contact
      404.astro                    # Not found
    styles/
      global.css                   # Design tokens and utility classes
  astro.config.mjs                 # Astro configuration
  tsconfig.json                    # TypeScript config (strict)
  package.json                     # Dependencies and scripts
  sdlc/                            # SDLC documents (not part of site build)
    docs/
    prompts/
  CLAUDE.md                        # Project guidance
```

## 4. Component Designs

### 4.1 BaseLayout

- **Purpose:** Wraps every page with HTML document structure, meta tags, global CSS, navigation, and footer.
- **Location:** `src/components/BaseLayout.astro`
- **Implements:** US-013 (responsive), NFR-004 (SEO meta tags), NFR-008 (no external JS)
- **Interface:**
  ```astro
  ---
  interface Props {
    title: string;
    description: string;
    ogImage?: string;
  }
  ---
  <html lang="en">
    <head><!-- meta, title, CSS --></head>
    <body>
      <Nav />
      <main><slot /></main>
      <Footer />
    </body>
  </html>
  ```
- **Behavior:** Sets `<title>`, `<meta name="description">`, Open Graph tags from props. Imports `global.css`. No client-side JavaScript except what Nav injects for the hamburger toggle.
- **Dependencies:** Nav, Footer, global.css

### 4.2 Nav

- **Purpose:** Top-level navigation bar with responsive hamburger menu.
- **Location:** `src/components/Nav.astro`
- **Implements:** US-012, US-013
- **Interface:**
  ```astro
  <!-- No props — reads navigation items from config or hardcoded list -->
  <nav>
    <a href="/" class="logo">SOC 2 Readiness</a>
    <button class="menu-toggle" aria-label="Toggle menu">☰</button>
    <ul class="nav-links">
      <li><a href="/what-is-soc2">What is SOC 2?</a></li>
      <!-- ... -->
    </ul>
  </nav>
  ```
- **Behavior:** Desktop: horizontal link list. Mobile (≤768px): hidden link list revealed by hamburger button click. Current page link receives an `aria-current="page"` attribute and visual highlight. Hamburger toggle uses a minimal inline `<script>` tag.
- **Dependencies:** None (self-contained)

### 4.3 Footer

- **Purpose:** Site footer with core service-boundary disclaimer and copyright.
- **Location:** `src/components/Footer.astro`
- **Implements:** US-008
- **Interface:**
  ```astro
  <!-- No props -->
  <footer>
    <p class="disclaimer">We provide SOC 2 readiness, remediation, evidence preparation, and audit support. We do not issue SOC 2 reports or provide attestations.</p>
    <p class="copyright">&copy; {new Date().getFullYear()} John Boen</p>
  </footer>
  ```
- **Behavior:** Renders on every page via BaseLayout. Disclaimer text is the primary service-boundary statement from the user requirements.
- **Dependencies:** None

### 4.4 HeroSection

- **Purpose:** Landing page hero with headline, subheadline, and CTA button.
- **Location:** `src/components/HeroSection.astro`
- **Implements:** US-001
- **Interface:**
  ```astro
  ---
  interface Props {
    headline: string;
    subheadline: string;
    ctaText: string;
    ctaHref: string;
  }
  ---
  <section class="hero">
    <h1>{headline}</h1>
    <p>{subheadline}</p>
    <a href={ctaHref} class="cta-button">{ctaText}</a>
  </section>
  ```
- **Behavior:** Full-width section with centered text. CTA button styled with accent color. Responsive: text size scales down on mobile.
- **Dependencies:** None

### 4.5 ControlCard

- **Purpose:** Renders a single control domain as a styled card with requirements and evidence.
- **Location:** `src/components/ControlCard.astro`
- **Implements:** US-004
- **Interface:**
  ```astro
  ---
  interface Props {
    domain: string;
    description: string;
    requirements: string[];
    evidence_examples: { artifact: string; owner: string; frequency: string }[];
    criteria: string[];
  }
  ---
  ```
- **Behavior:** Card with domain name as heading, description, bulleted requirements list, evidence examples as a compact table or list, and criteria tags. Uses `.card` utility class from global.css.
- **Dependencies:** `controls` content collection (data source)

### 4.6 ServiceCard

- **Purpose:** Renders a service package as a pricing/offering card.
- **Location:** `src/components/ServiceCard.astro`
- **Implements:** US-006
- **Interface:**
  ```astro
  ---
  interface Props {
    name: string;
    duration: string;
    price_range: string;
    deliverables: string[];
    ctaHref: string;
  }
  ---
  ```
- **Behavior:** Card with package name, duration badge, price range (clearly labeled as estimate), bulleted deliverables, and CTA link to about/contact page.
- **Dependencies:** `services` content collection (data source)

### 4.7 ToolCard

- **Purpose:** Renders a tool evaluation card with fit assessment and cautions.
- **Location:** `src/components/ToolCard.astro`
- **Implements:** US-009
- **Interface:**
  ```astro
  ---
  interface Props {
    name: string;
    category: 'compliance' | 'operational';
    good_fit: string;
    cautions: string;
  }
  ---
  ```
- **Behavior:** Card with tool name, category badge (styled differently for compliance vs operational), good-fit text, and cautions in a visually distinct callout.
- **Dependencies:** `tools` content collection (data source)

### 4.8 AdvisoryCard

- **Purpose:** Renders an AI/data advisory module card.
- **Location:** `src/components/AdvisoryCard.astro`
- **Implements:** US-005
- **Interface:**
  ```astro
  ---
  interface Props {
    module_name: string;
    why_credible: string;
    additions: string[];
  }
  ---
  ```
- **Behavior:** Card with module name, credibility basis as a subtitle or callout, and bulleted additions list.
- **Dependencies:** `advisory` content collection (data source)

### 4.9 TimelineDiagram

- **Purpose:** Renders the readiness sprint timeline as a styled HTML component.
- **Location:** `src/components/TimelineDiagram.astro`
- **Implements:** US-003
- **Interface:**
  ```astro
  <!-- No props — data is hardcoded (sprint phases are fixed) -->
  ```
- **Behavior:** Horizontal (desktop) or vertical (mobile) timeline showing four phases: Intake (2–6 days), Assessment (9 days), Outputs (9 days), Follow-on (variable). Each phase shows duration and key activities. Pure HTML/CSS — no JavaScript, no Mermaid. Follows the sibling project's custom diagram pattern (WorkflowDiagram, PathDiagram).
- **Dependencies:** None

### 4.10 DisclaimerBanner

- **Purpose:** Renders a contextual disclaimer callout with styled emphasis.
- **Location:** `src/components/DisclaimerBanner.astro`
- **Implements:** US-008
- **Interface:**
  ```astro
  ---
  interface Props {
    statements: string[];
  }
  ---
  ```
- **Behavior:** Styled callout (left-border accent, muted background) with each disclaimer statement as a separate paragraph. Uses the `.callout` utility class pattern.
- **Dependencies:** None

## 5. API Specification

Not applicable. This is a static site with no server-side endpoints. All content is rendered at build time.

<!-- Added during finalization: explicit statement that no API exists, per the finalize prompt's gap checklist. -->

## 6. Security Design

- **No authentication or authorization.** All content is public.
- **No user input.** No forms, no search boxes, no comment fields in the first version. Therefore no injection vectors.
- **No external JavaScript.** The only client-side script is the mobile nav toggle, written inline in the Nav component. No CDN-loaded libraries.
- **HTTPS enforced.** GitHub Pages serves over HTTPS by default for custom domains with CNAME.
- **No secrets.** No API keys, tokens, or credentials in the repository. No `.env` file needed.
- **Content Security Policy.** Not configured in the first version (GitHub Pages does not support custom headers natively). Can be added via a `<meta>` tag if needed later.
- **Dependency supply chain.** Only three npm packages (`astro`, `@astrojs/sitemap`, `sharp`). All are well-maintained, widely used, and MIT/Apache-licensed. Lock file (`package-lock.json`) should be committed.

<!-- Added during finalization: security design was minimal in the draft PDR. Expanded to cover all relevant dimensions even though the attack surface is negligible for a static site. -->

## 7. Observability

- **Build-time validation.** Astro + Zod validates all content schemas at build time. Build failures surface immediately with clear error messages.
- **No runtime logging.** Static site has no server-side runtime.
- **Deployment monitoring.** GitHub Actions build status is the deployment health signal. Failed builds prevent deployment.
- **Health check.** No runtime health check endpoint. Site availability is monitored by GitHub Pages uptime (99.9%+ SLA).
- **Error reporting.** 404 page is the only error state. No JavaScript error tracking in the first version.

<!-- Added during finalization: observability section was missing from the draft PDR. For a static site, build-time validation is the primary observability mechanism. -->

## 8. Test Strategy

- **Build verification.** `astro build` must complete with zero errors after every content or component change. This is the primary "test suite."
- **Schema validation.** Zod schemas in `src/content/config.ts` validate all content files at build time. Missing required fields or invalid types fail the build.
- **Visual review.** Each page should be visually reviewed at desktop (>768px) and mobile (≤768px) widths after changes. No automated visual regression testing in the first version.
- **Link checking.** Manual verification of all navigation and cross-page links. An automated link checker (e.g., `astro check` or a CI step) can be added later.
- **Lighthouse audit.** Run before launch (Phase 8) to verify Performance ≥ 90 and Accessibility ≥ 85.
- **No unit tests.** Astro components are templates, not logic. There is no business logic to unit-test.
- **No integration tests.** No API, no database, no server-side processing.
- **No e2e tests.** The site is static HTML. Browser rendering is the test.

<!-- Added during finalization: test strategy was missing from the draft PDR. For a static site, the test strategy is build verification + visual review + Lighthouse, not traditional automated testing. -->

## 9. Traceability Matrix

| User Story | PDR Section | Component | Page Route |
|-----------|-------------|-----------|------------|
| US-001 | 4.4 | HeroSection | `/` (index) |
| US-002 | — (content page) | — | `/what-is-soc2` |
| US-003 | 4.9 | TimelineDiagram | `/readiness-process` |
| US-004 | 4.5, 2.1 | ControlCard | `/controls-evidence` |
| US-005 | 4.8, 2.4 | AdvisoryCard | `/ai-data` |
| US-006 | 4.6, 2.2 | ServiceCard | `/services` |
| US-007 | — (content table) | — | `/services` |
| US-008 | 4.3, 4.10 | Footer, DisclaimerBanner | `/services`, `/about`, all pages (footer) |
| US-009 | 4.7, 2.3 | ToolCard | `/tools` |
| US-010 | — (content page) | — | `/about` |
| US-011 | — (CTA link) | — | `/about` (contact), all pages (nav/CTA) |
| US-012 | 4.2 | Nav | all pages |
| US-013 | 4.1, 4.2 | BaseLayout, Nav | all pages |
| US-014 | — (page) | — | `/404` |
| US-015 | 2.1–2.4 | — (Zod schemas) | build time |
| NFR-001 | — (Lighthouse) | — | all pages |
| NFR-002 | — (Lighthouse) | — | all pages |
| NFR-003 | — (GitHub Pages) | — | all pages |
| NFR-004 | 4.1 | BaseLayout | all pages |
| NFR-005 | — (build perf) | — | build time |
| NFR-006 | — (content curation) | — | all pages |
| NFR-007 | — (CSS/HTML standards) | — | all pages |
| NFR-008 | 6 (Security) | — | all pages |
| NFR-009 | 2.1–2.4 | — (content collections) | all pages |
