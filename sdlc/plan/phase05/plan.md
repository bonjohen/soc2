---
phase: 05
title: "Services and Pricing"
depends_on: "Phase 04"
goal: "Content collection for service packages, ServiceCard and DisclaimerBanner components, and Services & Pricing page with RACI matrix and all five disclaimers."
source_pdr_sections: ["2.2", "4.6", "4.10"]
source_user_stories: ["US-006", "US-007", "US-008", "US-015"]
status: "open"
---

# Phase 05: Services and Pricing

## Tasks

| No | Status | Started (PST) | Completed (PST) | Description |
|----|--------|---------------|------------------|-------------|
| 05.1 | Completed | 2026-05-22 11:01 PM | 2026-05-22 11:02 PM | Add services collection Zod schema to `src/content/config.ts`: name, order, duration, price_range, deliverables[] |
| 05.2 | Completed | 2026-05-22 11:02 PM | 2026-05-22 11:04 PM | Write 4 Markdown content files in `src/content/services/` — readiness-sprint, remediation-program, audit-support, continuous-compliance, with frontmatter and body from user doc |
| 05.3 | Completed | 2026-05-22 11:04 PM | 2026-05-22 11:05 PM | Create `src/components/ServiceCard.astro` — renders package name, duration badge, price range (labeled as estimate), bulleted deliverables, CTA link to /about |
| 05.4 | Completed | 2026-05-22 11:04 PM | 2026-05-22 11:05 PM | Create `src/components/DisclaimerBanner.astro` — styled callout (left-border accent) with array of disclaimer statements as props |
| 05.5 | Completed | 2026-05-22 11:05 PM | 2026-05-22 11:07 PM | Build `services.astro` page: ServiceCard grid querying services collection, RACI matrix table (from user doc), DisclaimerBanner with all 5 disclaimers |
| 05.6 | Completed | 2026-05-22 11:07 PM | 2026-05-22 11:07 PM | Verify pricing is labeled "market-informed estimates" — not presented as fixed pricing |
| 05.7 | Completed | 2026-05-22 11:07 PM | 2026-05-22 11:08 PM | Verify all 4 service files pass Zod validation via `astro build` |
| 05.8 | Completed | 2026-05-22 11:08 PM | 2026-05-22 11:08 PM | Stage and commit all Phase 05 changes |

## Context

### Files to Create or Modify

- `src/content/config.ts` — add services collection schema (extends existing file from Phase 03/04)
- `src/content/services/readiness-sprint.md` — service package content
- `src/content/services/remediation-program.md` — service package content
- `src/content/services/audit-support.md` — service package content
- `src/content/services/continuous-compliance.md` — service package content
- `src/components/ServiceCard.astro` — new component for service package cards
- `src/components/DisclaimerBanner.astro` — new component for disclaimer callouts
- `src/pages/services.astro` — replace placeholder with full content page

### Data Model

```typescript
// Addition to src/content/config.ts
const serviceSchema = z.object({
  name: z.string(),
  order: z.number(),
  duration: z.string(),
  price_range: z.string(),
  deliverables: z.array(z.string()),
});

// Updated collections export (now includes controls, advisory, services)
export const collections = {
  controls: defineCollection({ type: 'content', schema: controlSchema }),
  advisory: defineCollection({ type: 'content', schema: advisorySchema }),
  services: defineCollection({ type: 'content', schema: serviceSchema }),
};
```

**4 service entries:**

| Order | Slug | Package Name | Duration | Price Range |
|-------|------|-------------|----------|-------------|
| 1 | readiness-sprint | Readiness Sprint | 2-4 weeks | $8,000-$20,000 |
| 2 | remediation-program | Remediation Program | 1-4 months | $20,000-$60,000 |
| 3 | audit-support | Audit Support | During audit fieldwork | $5,000-$20,000 per cycle |
| 4 | continuous-compliance | Continuous Compliance | Monthly/quarterly | $2,000-$6,000/month |

### Key Patterns and Imports

```astro
// src/components/ServiceCard.astro
---
interface Props {
  name: string;
  duration: string;
  price_range: string;
  deliverables: string[];
  ctaHref: string;
}

const { name, duration, price_range, deliverables, ctaHref } = Astro.props;
---
<article class="card service-card">
  <h3>{name}</h3>
  <span class="badge">{duration}</span>
  <p class="price-range">
    <strong>Estimated range:</strong> {price_range}
  </p>
  <p class="price-note">Market-informed estimate — actual pricing depends on scope and complexity.</p>
  <h4>Deliverables</h4>
  <ul>
    {deliverables.map(d => <li>{d}</li>)}
  </ul>
  <a href={ctaHref} class="cta-button">Get Started</a>
</article>
```

```astro
// src/components/DisclaimerBanner.astro
---
interface Props {
  statements: string[];
}

const { statements } = Astro.props;
---
<aside class="callout disclaimer-banner">
  {statements.map(s => <p>{s}</p>)}
</aside>
```

```astro
// src/pages/services.astro
---
import BaseLayout from '../components/BaseLayout.astro';
import ServiceCard from '../components/ServiceCard.astro';
import DisclaimerBanner from '../components/DisclaimerBanner.astro';
import { getCollection } from 'astro:content';

const services = (await getCollection('services')).sort((a, b) => a.data.order - b.data.order);

const disclaimers = [
  "We provide SOC 2 readiness, remediation, evidence preparation, and audit support. We do not issue SOC 2 reports or provide attestations.",
  "Any formal SOC 2 examination must be performed by an independent licensed CPA firm.",
  "Management remains responsible for defining scope, operating controls, and making management assertions.",
  "We coordinate with auditors, but we do not act as the auditor and do not guarantee report outcomes.",
  "Where privacy, employment, or customer-contract issues arise, legal counsel may be required in addition to readiness support.",
];
---
```

**Example service content file:**

```yaml
# src/content/services/readiness-sprint.md
---
name: "Readiness Sprint"
order: 1
duration: "2-4 weeks"
price_range: "$8,000-$20,000"
deliverables:
  - "Intake pack and stakeholder map"
  - "Scoped system boundary"
  - "TSC recommendation"
  - "Type 1 vs Type 2 recommendation"
  - "Control inventory mapped to criteria"
  - "Gap analysis"
  - "Evidence plan"
  - "Policy backlog"
  - "Executive readout"
---

The Readiness Sprint is a tightly scoped 2-4 week engagement...
```

### Design Notes

- **Pricing must be labeled "market-informed estimates"** — never presented as fixed pricing. Each ServiceCard includes a note: "Market-informed estimate — actual pricing depends on scope and complexity." This is a hard requirement from the user doc.
- **DisclaimerBanner** uses the `.callout` utility class pattern from global.css: left-border accent, muted background. Each disclaimer statement is a separate `<p>` element.
- **RACI matrix** is a standard HTML table on the services page. The table comes directly from the user doc:

  | Workstream | Founder/CEO | CTO/VP Eng | Security/Compliance Lead | Ops/COO | HR | Eng Managers/SRE | Auditor |
  |---|---|---|---|---|---|---|---|
  | Approve scope and goals | A | C | R | C | I | I | I |
  | Select TSC and report path | A | C | R | C | I | I | C |
  | Control design and mapping | I | A | R | C | C | R | C |
  | Policy adoption | A | C | R | R | C | I | I |
  | Access review and offboarding evidence | I | C | R | I | R | C | I |
  | SDLC / change evidence | I | A | C | I | I | R | I |
  | Vendor management evidence | I | C | R | A | I | I | I |
  | Audit request coordination | I | C | A/R | C | C | C | R |

  RACI legend: **R** = Responsible, **A** = Accountable, **C** = Consulted, **I** = Informed

- **5 disclaimer statements** are exact text from the user doc. They must appear verbatim — do not paraphrase.
- **Page structure:** service cards grid at top, then RACI matrix section, then DisclaimerBanner at bottom.
- **CTA link** on each ServiceCard goes to `/about` (the contact page).

**Service deliverables from user doc:**

| Package | Deliverables |
|---------|-------------|
| Readiness Sprint | Intake pack, scoped system boundary, TSC recommendation, Type 1/2 recommendation, control inventory, gap analysis, evidence plan, policy backlog, executive readout |
| Remediation Program | Prioritized backlog, owner matrix, policy/procedure set, evidence repository, remediation tracking, control implementation support, internal quality review |
| Audit Support | Request tracker, evidence QA, auditor coordination, control-owner coaching, draft-response management, exception follow-up |
| Continuous Compliance | Evidence calendar, quarterly access-review support, vendor review support, annual training refresh, policy review cycle, renewal readiness |

### Verification

- [ ] `npx astro build` completes with zero errors (Zod validation passes for all 4 service files + all prior collections)
- [ ] Services page renders with 4 ServiceCard components in order
- [ ] Each card shows package name, duration badge, price range labeled as estimate, deliverables list, and CTA
- [ ] Price range is labeled "market-informed estimate" on every card — no card presents pricing as fixed
- [ ] RACI matrix table renders correctly with all 8 workstreams and 7 role columns
- [ ] DisclaimerBanner renders at the bottom with all 5 disclaimer statements
- [ ] DisclaimerBanner has left-border accent styling (callout pattern)
- [ ] Layout is responsive at mobile widths

## Phase Summary

- **Changes:** Added services Zod schema to `src/content/config.ts`. Wrote 4 service package Markdown files in `src/content/services/`. Created `src/components/ServiceCard.astro` and `src/components/DisclaimerBanner.astro`. Built `src/pages/services.astro` with service card grid, RACI matrix table, and all 5 disclaimers.
- **Commit:** `Phase 05: Services and Pricing — service collection, ServiceCard, DisclaimerBanner, RACI matrix, and disclaimers`
