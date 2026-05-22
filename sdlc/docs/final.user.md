---
document: "User Requirements"
version: "1.0"
status: "final"
source: "sdlc/docs/draft.user.md"
finalized_date: "2026-05-22"
---

# SOC 2 Readiness Website — User Requirements

## 1. Overview

This project delivers a static website at soc2.johnboen.com that educates technology company leaders about SOC 2 readiness and positions a non-CPA consultant's readiness practice. The site is built with Astro, hosted on GitHub Pages, and follows the design patterns established by the sibling project sdlc.johnboen.com.

The website is **not** a compliance automation platform. It is an educational and marketing tool that demonstrates the consultant's expertise in SOC 2 readiness — particularly for AI and data companies — and guides visitors toward engagement with the readiness sprint offering. The site presents distilled, scannable content drawn from comprehensive SOC 2 research covering scope, criteria, controls, evidence, pricing, tools, and AI/data-specific advisory modules.

The target audience is founders, CTOs, security leads, and operations leaders at small and mid-sized SaaS, AI, data, developer-tooling, and B2B software companies who need SOC 2 readiness to close enterprise deals or satisfy procurement requirements.

## 2. Personas

### 2.1 Startup Founder / CEO
- **Role:** Decision-maker evaluating whether to pursue SOC 2 and how much to invest
- **Goals:** Understand what SOC 2 involves, what it costs, how long it takes, and whether this consultant is credible
- **Technical level:** Novice to intermediate on compliance; strong on business context

### 2.2 CTO / VP Engineering
- **Role:** Technical leader responsible for implementing controls and evidence systems
- **Goals:** Understand which controls matter, what evidence to collect, which tools to use, and how AI/data-specific concerns apply
- **Technical level:** Expert on engineering; intermediate on compliance frameworks

### 2.3 Security / Compliance Lead
- **Role:** Person directly responsible for SOC 2 readiness execution
- **Goals:** Evaluate the consultant's methodology, depth of control coverage, and evidence approach; compare with internal capability
- **Technical level:** Expert on compliance; intermediate to expert on security tooling

### 2.4 Procurement / Enterprise Buyer (Indirect)
- **Role:** Not a site visitor, but the reason the target companies pursue SOC 2
- **Goals:** N/A — this persona explains the commercial driver, not a site interaction
- **Technical level:** N/A

<!-- Added during finalization: the draft described service roles (RACI) but not website visitor personas. These personas are inferred from the target market description and the "why the buyer spends money" section. -->

### 2.5 System: Build Pipeline
- **Role:** Automated process that builds and deploys the static site
- **Goals:** Compile Astro source into static HTML/CSS, validate content schemas, generate sitemap, deploy to GitHub Pages
- **Technical level:** N/A (automated)

<!-- Added during finalization: system actor for the build/deploy pipeline, which is the only automated process in this project. -->

## 3. User Stories

### 3.1 Discovery and Education

| ID | As a... | I want to... | So that... | Priority | Acceptance Criteria |
|----|---------|-------------|-----------|----------|-------------------|
| US-001 | Startup Founder | land on a clear, professional home page | I immediately understand what SOC 2 readiness is and why it matters for my business | Must | Given a first-time visitor, when they load the home page, then they see a hero section with a value proposition, a brief explanation of SOC 2's business driver (enterprise sales enablement), and a CTA within the first viewport |
| US-002 | CTO | read an overview of SOC 2 scope, criteria, and report types | I understand the fundamentals before evaluating the service | Must | Given a visitor on the "What is SOC 2?" page, when they read the content, then they can identify the five Trust Services Criteria, the difference between Type 1 and Type 2 reports, and what scope definition means |
| US-003 | Security Lead | see the step-by-step readiness process with a timeline | I can estimate effort and plan internally | Must | Given a visitor on the "Readiness Process" page, when they view the timeline, then they see a visual diagram of the intake → assessment → outputs → follow-on flow with approximate durations |
| US-004 | CTO | browse all 12 control domains with evidence examples | I understand what auditors expect and can assess our current gaps | Must | Given a visitor on the "Controls & Evidence" page, when they browse control cards, then each card shows the domain name, minimum requirements, example evidence artifacts, owner, and frequency |
| US-005 | Security Lead | see how standard controls differ from AI/data advisory modules | I can evaluate whether the AI-specific services apply to my company | Must | Given a visitor on the "AI & Data" page, when they read the content, then they clearly see the distinction between mandatory SOC 2 controls and optional AI/data advisory enhancements |

### 3.2 Service Evaluation

| ID | As a... | I want to... | So that... | Priority | Acceptance Criteria |
|----|---------|-------------|-----------|----------|-------------------|
| US-006 | Startup Founder | see service packages with pricing ranges | I can budget and compare options | Must | Given a visitor on the "Services" page, when they view the service cards, then each card shows package name, duration, deliverables, and price range clearly labeled as market-informed estimates |
| US-007 | CTO | see a RACI matrix showing who does what | I understand the engagement model and my team's responsibilities | Should | Given a visitor on the "Services" page, when they scroll past the packages, then they see a RACI table with roles (Founder, CTO, Security Lead, Ops, HR, Eng, Auditor) and workstreams |
| US-008 | Security Lead | see the consultant's service boundary disclaimers | I understand exactly what this service does and does not provide | Must | Given a visitor on the "Services" or "About" page, when they read the disclaimers, then they see all five recommended disclaimer statements from the positioning guidelines |
| US-009 | CTO | browse tool evaluations for compliance platforms and operational systems | I can make informed tooling decisions | Should | Given a visitor on the "Tools" page, when they browse tool cards, then each card shows the tool name, what it's good for, and cautions, grouped by category |
| US-010 | Startup Founder | understand the consultant's background and approach | I can evaluate credibility before engaging | Must | Given a visitor on the "About" page, when they read the content, then they see the consultant's positioning, staffing model, and a clear contact mechanism |

### 3.3 Engagement

| ID | As a... | I want to... | So that... | Priority | Acceptance Criteria |
|----|---------|-------------|-----------|----------|-------------------|
| US-011 | Startup Founder | find a way to contact or engage the consultant | I can start a readiness conversation | Must | Given a visitor on any page, when they want to engage, then they can reach a contact mechanism (mailto link or calendar booking) within two clicks from any page |
| US-012 | CTO | navigate between related topics easily | I can explore the full scope of the service without getting lost | Should | Given a visitor on any content page, when they finish reading, then they see links to related pages (e.g., Controls → AI & Data, Services → Process) |

<!-- Added during finalization: engagement stories were implicit in the draft's "why the buyer spends money" section but never stated as website user stories. -->

### 3.4 Site Quality

| ID | As a... | I want to... | So that... | Priority | Acceptance Criteria |
|----|---------|-------------|-----------|----------|-------------------|
| US-013 | Any visitor | view the site comfortably on my phone | I can read content on any device | Must | Given a visitor on a mobile device (≤768px), when they view any page, then the layout is single-column, text is readable without zooming, and the hamburger menu works |
| US-014 | Any visitor | find the right page when I mistype a URL | I don't hit a broken dead end | Should | Given a visitor who navigates to a non-existent route, when the page loads, then they see a styled 404 page with navigation back to the home page |
| US-015 | Build Pipeline | validate all content against schemas at build time | broken or incomplete content is caught before deployment | Must | Given content files in any collection, when `astro build` runs, then Zod schema validation catches missing required fields and the build fails with a clear error |

<!-- Added during finalization: site quality and build pipeline stories were not in the draft. These are standard engineering requirements for a static site. -->

## 4. Non-Functional Requirements

| ID | Category | Requirement | Target | Priority |
|----|----------|------------|--------|----------|
| NFR-001 | Performance | Page load time on first visit | Lighthouse Performance score ≥ 90 | Must |
| NFR-002 | Accessibility | WCAG compliance level | Lighthouse Accessibility score ≥ 85; semantic HTML, alt text on images, sufficient color contrast | Must |
| NFR-003 | Availability | Site uptime | GitHub Pages SLA (99.9%+); no custom availability requirement beyond platform default | Should |
| NFR-004 | SEO | Search engine discoverability | All pages have unique `<title>`, `<meta name="description">`, and Open Graph tags; sitemap generated automatically | Must |
| NFR-005 | Build time | Static site generation | `astro build` completes in under 30 seconds for the full site | Should |
| NFR-006 | Content readability | Page reading time | No single page exceeds 5 minutes of reading time for main content (excluding expandable sections) | Should |
| NFR-007 | Browser support | Cross-browser rendering | Site renders correctly in current versions of Chrome, Firefox, Safari, and Edge | Must |
| NFR-008 | Security | No client-side vulnerabilities | No external JavaScript dependencies; no inline scripts except the mobile nav toggle; all resources served over HTTPS | Must |
| NFR-009 | Maintainability | Content updates without code changes | Content updates require only editing Markdown files with frontmatter; no component changes needed for content additions within existing collections | Should |

<!-- Added during finalization: the draft had no non-functional requirements. All targets above are standard for a static marketing/educational site and are measurable. -->

## 5. Constraints and Assumptions

- **Technology:** Astro static site generator, following the pattern of sdlc.johnboen.com. No React, Vue, or other frontend framework.
- **Hosting:** GitHub Pages with custom domain (soc2.johnboen.com). CNAME and DNS must be configured by the site owner.
- **Design:** Dark-slate color scheme matching the sibling project (Inter font, `#0f172a` background, `#60a5fa` accent). No external design system or CSS framework.
- **Content source:** All content is derived from the user requirements research document (`sdlc/docs/draft.user.md`). Content must be distilled for web readability, not pasted raw.
- **No backend:** No server-side processing, no database, no user accounts, no form processing. Contact is via external link (mailto or calendar booking service).
- **No analytics in first version:** No Google Analytics, Plausible, or other tracking. Can be added later.
- **Single author:** Content is maintained by one person; no CMS or multi-author workflow needed.
- **Budget-conscious:** Minimal dependencies to reduce maintenance burden. Only `astro`, `@astrojs/sitemap`, and `sharp` as production dependencies.

## 6. Out of Scope

- **Compliance automation platform** — The site does not assess, track, or manage compliance status. It is informational only.
- **Client portal or document sharing** — No authenticated areas for clients to access deliverables.
- **Blog or news feed** — No chronological content publishing. Content is structured by topic, not by date. Consider for future iteration.
- **Search functionality** — With fewer than 10 pages, search is unnecessary. Consider for future iteration if content grows significantly.
- **Interactive assessment tools** — No self-service readiness calculators, gap analysis wizards, or scoring tools. Consider for future iteration.
- **Multi-language support** — English only.
- **E-commerce or payment processing** — No online purchasing of service packages.
- **Custom contact form with server-side processing** — First version uses an external link. A third-party form service (Formspree, etc.) can be added later.
- **AI chatbot or live chat** — Not in first version. Consider for future iteration.

<!-- Added during finalization: explicit out-of-scope list prevents scope creep during implementation. The draft described what the service IS but not what the website is NOT. -->
