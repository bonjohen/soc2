---
phase: 01
title: "Landing Page"
depends_on: "Phase 00"
goal: "Home page with hero section, value proposition, service overview, and CTA. A visitor landing on the site gets an immediate understanding of the service offering."
source_pdr_sections: ["4.4"]
source_user_stories: ["US-001", "US-011"]
status: "open"
---

# Phase 01: Landing Page

## Tasks

| No | Status | Started (PST) | Completed (PST) | Description |
|----|--------|---------------|------------------|-------------|
| 01.1 | Completed | 2026-05-22 10:35 PM | 2026-05-22 10:36 PM | Create `src/components/HeroSection.astro` — props: headline, subheadline, ctaText, ctaHref; full-width centered section with accent CTA button |
| 01.2 | Completed | 2026-05-22 10:36 PM | 2026-05-22 10:38 PM | Build `index.astro` home page: HeroSection with SOC 2 readiness headline, "why SOC 2 matters" section (enterprise sales enablement), 4 service package overview cards (name + one-line + link to /services), engagement CTA at bottom |
| 01.3 | Completed | 2026-05-22 10:36 PM | 2026-05-22 10:38 PM | Style hero section and home page content sections using design tokens — ensure responsive at desktop and mobile |
| 01.4 | Completed | 2026-05-22 10:38 PM | 2026-05-22 10:39 PM | Verify home page renders correctly at desktop (>768px) and mobile (<=768px) widths |
| 01.5 | Completed | 2026-05-22 10:39 PM | 2026-05-22 10:39 PM | Verify `astro build` succeeds |
| 01.6 | Completed | 2026-05-22 10:39 PM | 2026-05-22 10:40 PM | Stage and commit all Phase 01 changes |

## Context

### Files to Create or Modify

- `src/components/HeroSection.astro` — new component with headline, subheadline, CTA button
- `src/pages/index.astro` — replace placeholder with full landing page content
- `src/styles/global.css` — add hero-specific styles if not already covered by existing utilities

### Data Model

No data model changes in this phase.

### Key Patterns and Imports

```astro
// src/components/HeroSection.astro
---
interface Props {
  headline: string;
  subheadline: string;
  ctaText: string;
  ctaHref: string;
}

const { headline, subheadline, ctaText, ctaHref } = Astro.props;
---
<section class="hero">
  <h1>{headline}</h1>
  <p>{subheadline}</p>
  <a href={ctaHref} class="cta-button">{ctaText}</a>
</section>
```

```astro
// src/pages/index.astro usage
---
import BaseLayout from '../components/BaseLayout.astro';
import HeroSection from '../components/HeroSection.astro';
---
<BaseLayout title="Home" description="SOC 2 readiness and audit support for technology companies">
  <HeroSection
    headline="SOC 2 Readiness for Technology Companies"
    subheadline="Close enterprise deals faster. Reduce procurement friction. Get audit-ready with confidence."
    ctaText="Get Started"
    ctaHref="/about"
  />
  <!-- Why SOC 2 Matters section -->
  <!-- Service overview cards -->
  <!-- Bottom CTA -->
</BaseLayout>
```

### Design Notes

- **Hero headline** should position around "SOC 2 Readiness for Technology Companies" (user doc).
- **Value proposition** should emphasize "enterprise sales enablement and procurement friction reduction" — the commercial driver for the target market (user doc: "Why the buyer spends money").
- **Service overview cards** show the 4 packages from user doc: Readiness Sprint, Remediation Program, Audit Support, Continuous Compliance. Each card has the package name, a one-line description, and a link to `/services`. Use the `.card` class from global.css.
- **CTA button** uses accent color (`#60a5fa`) with padding and border-radius. Links to `/about` (contact).
- **No external JavaScript.** The hero is pure HTML/CSS.
- Content should be distilled for web readability, not pasted raw from the user requirements document.

**Content for "Why SOC 2 Matters" section:**
- Enterprise buyers require SOC 2 before signing procurement contracts
- SOC 2 demonstrates your security posture to customers and partners
- Reduces sales cycle friction and accelerates trust with prospects
- Required baseline for B2B SaaS, AI, data, and developer-tooling companies

**4 service package summaries (name + one-liner):**
1. **Readiness Sprint** — Scope, assess, and plan in 2-4 weeks
2. **Remediation Program** — Close gaps and build your evidence machine
3. **Audit Support** — Expert coordination during audit fieldwork
4. **Continuous Compliance** — Stay audit-ready year-round

### Verification

- [ ] Home page renders with hero section visible in the first viewport
- [ ] Hero contains headline, subheadline, and CTA button
- [ ] "Why SOC 2 Matters" section is present below the hero
- [ ] 4 service package cards render with names, descriptions, and links to `/services`
- [ ] Bottom engagement CTA is visible
- [ ] Layout is responsive: single-column on mobile (<=768px), multi-column cards on desktop
- [ ] `npx astro build` completes with zero errors
- [ ] CTA links navigate correctly

## Phase Summary

- **Changes:** Created `src/components/HeroSection.astro` (headline, subheadline, CTA button with gradient background). Rebuilt `src/pages/index.astro` with HeroSection, "Why SOC 2 Matters" 4-item value grid, "How We Help" 4 service overview cards linking to `/services`, and bottom engagement CTA. All sections responsive with grid layouts collapsing to single column on mobile.
- **Commit:** `Phase 01: Landing Page — hero section, value proposition, service overview cards, and engagement CTA`
