---
phase: 07
title: "About and Contact"
depends_on: "Phase 06"
goal: "About page with consultant positioning, service boundaries, staffing model, launch readiness metrics, and contact CTA. All content pages are now live."
source_pdr_sections: ["4.10"]
source_user_stories: ["US-010", "US-011", "US-008"]
status: "open"
---

# Phase 07: About and Contact

## Tasks

| No | Status | Started (PST) | Completed (PST) | Description |
|----|--------|---------------|------------------|-------------|
| 07.1 | Completed | 2026-05-22 11:17 PM | 2026-05-22 11:19 PM | Write content for `about.astro`: consultant positioning |
| 07.2 | Completed | 2026-05-22 11:17 PM | 2026-05-22 11:19 PM | Add launch readiness section with metrics table |
| 07.3 | Completed | 2026-05-22 11:17 PM | 2026-05-22 11:19 PM | Add first-version vs later-maturity roadmap |
| 07.4 | Completed | 2026-05-22 11:17 PM | 2026-05-22 11:19 PM | Build `about.astro` page with DisclaimerBanner and contact CTA |
| 07.5 | Completed | 2026-05-22 11:19 PM | 2026-05-22 11:20 PM | Verify contact CTA works (mailto link) |
| 07.6 | Completed | 2026-05-22 11:20 PM | 2026-05-22 11:20 PM | Verify `astro build` succeeds |
| 07.7 | Completed | 2026-05-22 11:20 PM | 2026-05-22 11:21 PM | Stage and commit all Phase 07 changes |

## Context

### Files to Create or Modify

- `src/pages/about.astro` — replace placeholder with full content page

### Data Model

No data model changes. DisclaimerBanner component already exists from Phase 05.

### Key Patterns and Imports

```astro
// src/pages/about.astro
---
import BaseLayout from '../components/BaseLayout.astro';
import DisclaimerBanner from '../components/DisclaimerBanner.astro';

const disclaimers = [
  "We provide SOC 2 readiness, remediation, evidence preparation, and audit support. We do not issue SOC 2 reports or provide attestations.",
  "Any formal SOC 2 examination must be performed by an independent licensed CPA firm.",
  "Management remains responsible for defining scope, operating controls, and making management assertions.",
  "We coordinate with auditors, but we do not act as the auditor and do not guarantee report outcomes.",
  "Where privacy, employment, or customer-contract issues arise, legal counsel may be required in addition to readiness support.",
];
---
<BaseLayout title="About" description="SOC 2 readiness consultant — background, approach, and contact">
  <!-- Positioning section -->
  <!-- Service boundaries (can/cannot) -->
  <!-- Staffing model -->
  <!-- Launch readiness metrics -->
  <!-- First version vs later maturity -->
  <DisclaimerBanner statements={disclaimers} />
  <!-- Contact CTA -->
</BaseLayout>
```

### Design Notes

**Page structure (6 sections):**

1. **Consultant Positioning** — headline: "SOC 2 Readiness and Audit Support for Technology Companies." Brief description of the practice: readiness assessments, gap analysis, remediation planning, control design, evidence preparation, policy drafting, project management, and audit support for small and mid-sized SaaS, AI, data, developer-tooling, and B2B software companies.

2. **What We Offer vs. What We Don't** — two-column or clearly separated sections:

   **What the service can safely offer:**
   - Scope workshops and readiness assessments
   - Gap analyses and control mapping
   - Policy and procedure drafting
   - Evidence-plan design and repository setup
   - Remediation program management
   - Mock request lists and internal testing
   - Control-owner coordination
   - Support working with a licensed CPA firm

   **What the service should not claim:**
   - SOC 2 certification
   - Issuing or implying an auditor opinion
   - Guaranteed audit success
   - Acting as the auditor

3. **Staffing and Skillset** — table with 6 roles from user doc:

   | Skillset | Why It's Needed |
   |----------|----------------|
   | Principal readiness lead with SOC 2/GRC fluency | Owns scoping, criteria mapping, customer advisory, executive communication |
   | Cloud / DevOps / IAM practitioner | Converts control requirements into workable evidence patterns |
   | Program manager / operator | Runs request lists, evidence calendar, auditor coordination, status reporting |
   | Policy/documentation specialist | Produces concise policy/procedure sets that match actual practice |
   | HR / vendor-risk / privacy support access | Onboarding/offboarding, training, contracts, vendor due diligence, Privacy TSC |
   | AI/data governance specialist | Lineage, warehouse access, RAG, agent workflows, model-vendor review |

4. **Launch Readiness Metrics** — table from user doc:

   | Metric | Target |
   |--------|--------|
   | Time from kickoff to scoped readiness report | 10-20 business days |
   | Template library coverage | At least 12 core templates ready |
   | Controls matrix completeness in first sprint | 100% of scoped controls assigned owner + evidence source |
   | Evidence inventory completeness | 90%+ controls mapped to primary artifact type |
   | Executive-readout deliverability | 1 board summary + 1 engineering backlog per engagement |
   | Audit-support turnaround SLA | Triage within 1 business day during fieldwork |
   | Tool support | 1 manual workflow + 1 automation platform workflow |

5. **First Version vs Later Maturity** — table from user doc:

   | First Version | Later Maturity |
   |---------------|----------------|
   | Readiness Sprint, controls matrix, evidence inventory, standard policy pack, remediation backlog, audit-support tracker, manual evidence repository | Deeper automation integrations, multi-framework mappings, continuous control health dashboard, security questionnaire support, AI/data advisory modules, trust-center reporting |
   | Manual + tool-agnostic by design | Optimized playbooks for Vanta, Drata, Secureframe, Jira, GitHub, Okta, AWS |
   | Executive summary + engineering remediation plan | Quarterly board-ready reporting, risk/KPI dashboarding, annual renewal model |

6. **Contact CTA** — simple call-to-action with mailto link. No custom form (PDR section 11 and PDR concern 7 prohibit server-side form processing in v1). Example: "Ready to start? Email us at [email address] or book a call."

- **DisclaimerBanner** is reused from Phase 05 with the same 5 statements. It appears near the bottom, before the contact CTA.
- **Contact mechanism** must be reachable within two clicks from any page (US-011). The About page is linked from the navigation, so the CTA on About satisfies this.

### Verification

- [ ] About page renders with all 6 sections: positioning, service boundaries, staffing, metrics, roadmap, contact CTA
- [ ] DisclaimerBanner renders with all 5 disclaimer statements
- [ ] Contact CTA link works (mailto link or external booking URL)
- [ ] Tables (staffing, metrics, roadmap) render correctly and don't overflow on mobile
- [ ] `npx astro build` completes with zero errors
- [ ] Service boundary section clearly separates "what we offer" from "what we don't"

## Phase Summary

- **Changes:** Built `src/pages/about.astro` with positioning, service boundaries, staffing grid, roadmap, metrics table, mailto CTA, and all 5 disclaimers.
- **Commit:** `Phase 07: About and Contact — positioning, service boundaries, staffing, metrics, and contact CTA`
