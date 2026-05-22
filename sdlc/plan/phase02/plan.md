---
phase: 02
title: "Educational Content — SOC 2 Fundamentals and Readiness Process"
depends_on: "Phase 01"
goal: "\"What is SOC 2?\" and \"Readiness Process\" pages with timeline diagram. Site delivers real educational value. This is the Minimum Useful Release."
source_pdr_sections: ["4.9"]
source_user_stories: ["US-002", "US-003"]
status: "open"
---

# Phase 02: Educational Content — SOC 2 Fundamentals and Readiness Process

## Tasks

| No | Status | Started (PST) | Completed (PST) | Description |
|----|--------|---------------|------------------|-------------|
| 02.1 | Completed | 2026-05-22 10:41 PM | 2026-05-22 10:43 PM | Write content for `what-is-soc2.astro`: scope definition, 5 Trust Services Criteria with selection logic table, Type 1 vs Type 2 comparison table, readiness assessment checklist — distill from user doc |
| 02.2 | Completed | 2026-05-22 10:41 PM | 2026-05-22 10:43 PM | Build `what-is-soc2.astro` page with structured content: intro, TSC selection table, Type 1/Type 2 table, readiness checklist as styled list |
| 02.3 | Completed | 2026-05-22 10:41 PM | 2026-05-22 10:43 PM | Create `src/components/TimelineDiagram.astro` — pure HTML/CSS horizontal timeline (desktop) / vertical timeline (mobile) showing 4 phases: Intake (2-6 days), Assessment (9 days), Outputs (9 days), Follow-on (variable) |
| 02.4 | Completed | 2026-05-22 10:41 PM | 2026-05-22 10:43 PM | Write content for `readiness-process.astro`: step-by-step readiness process, sprint deliverables, intake workflow — distill from user doc |
| 02.5 | Completed | 2026-05-22 10:41 PM | 2026-05-22 10:43 PM | Build `readiness-process.astro` page with TimelineDiagram component and structured content |
| 02.6 | Completed | 2026-05-22 10:43 PM | 2026-05-22 10:44 PM | Verify both pages are scannable (headings, bullets, tables — reading time under 5 min each) |
| 02.7 | Completed | 2026-05-22 10:43 PM | 2026-05-22 10:44 PM | Verify responsive layout for tables and timeline at mobile widths |
| 02.8 | Completed | 2026-05-22 10:44 PM | 2026-05-22 10:44 PM | Verify `astro build` succeeds |
| 02.9 | Completed | 2026-05-22 10:44 PM | 2026-05-22 10:45 PM | Stage and commit all Phase 02 changes |

## Context

### Files to Create or Modify

- `src/pages/what-is-soc2.astro` — replace placeholder with full educational content
- `src/pages/readiness-process.astro` — replace placeholder with process content + TimelineDiagram
- `src/components/TimelineDiagram.astro` — new component, pure HTML/CSS diagram

### Data Model

No data model changes in this phase.

### Key Patterns and Imports

```astro
// src/components/TimelineDiagram.astro — no props, data is hardcoded
---
const phases = [
  { name: 'Intake', duration: '2-6 days', activities: ['NDA & stakeholder map', 'Document request', 'Scoping interviews', 'System boundary draft'] },
  { name: 'Assessment', duration: '9 days', activities: ['TSC selection', 'Type 1/Type 2 recommendation', 'Control walkthroughs', 'Evidence sampling'] },
  { name: 'Outputs', duration: '9 days', activities: ['Controls matrix & gap register', 'Policy/document backlog', 'Evidence calendar', 'Executive readout & remediation roadmap'] },
  { name: 'Follow-on', duration: 'Variable', activities: ['Remediation implementation', 'Type 2 observation period (if chosen)'] },
];
---
<!-- Horizontal timeline for desktop, vertical for mobile -->
```

Reference the sibling project's diagram components for the HTML/CSS pattern:
- `C:\Projects\sdlc\src\components\WorkflowDiagram.astro`
- `C:\Projects\sdlc\src\components\PathDiagram.astro`

These use pure HTML/CSS with flexbox for horizontal layout, switching to vertical via media query at mobile breakpoint. No Mermaid, no JavaScript.

### Design Notes

- **No Mermaid diagrams.** PDR section 8.1 explicitly prohibits Mermaid. The TimelineDiagram must be pure HTML/CSS following the sibling project's custom diagram pattern.
- **Timeline data** comes from user doc "Recommended intake and readiness sprint timeline" Gantt chart. The four phases and their durations are fixed content, not configurable props.

**Content for "What is SOC 2?" page (distilled from user doc):**

1. **Introduction** — What SOC 2 is: a framework from the AICPA for evaluating an organization's controls related to security, availability, processing integrity, confidentiality, and privacy. It's the baseline expectation for B2B technology companies.

2. **Scope Definition** — What scope means: the services, systems, infrastructure, data, people, processes, and vendor relationships that the audit will evaluate. Table of scope dimensions from user doc.

3. **Trust Services Criteria Selection** — table with 5 criteria:

   | Criterion | Include when | Typical target customers |
   |-----------|-------------|------------------------|
   | Security | Always | Everyone pursuing SOC 2 |
   | Availability | Uptime/resilience/DR commitments | SaaS, infrastructure, dev tooling, data platforms |
   | Processing Integrity | Accurate/complete/timely processing is core | Analytics, data pipelines, fintech, ETL |
   | Confidentiality | Stores/processes confidential business info | B2B SaaS, AI/data platforms |
   | Privacy | Processes personal information | Consumer-facing or privacy-intensive products |

4. **Type 1 vs Type 2 Comparison** — table:

   | Aspect | Type 1 | Type 2 |
   |--------|--------|--------|
   | Evaluates | Control design as of a point in time | Design + operating effectiveness over a period |
   | Observation period | None (point-in-time) | 3-12 months (3 months common for first-time) |
   | Best fit | Near-term deal support, controls implemented but no operating history | Operational discipline, stronger buyer assurance |
   | Practical path | Often a stepping stone to Type 2 | Provides the strongest assurance |

5. **Readiness Assessment Checklist** — 6 questions from user doc:
   - Are in-scope systems, environments, and vendors documented?
   - Are applicable Trust Services Criteria selected and justified?
   - Is there a controls matrix with control ID, criterion mapping, owner, and risk level?
   - Can the company produce evidence for access, code review, change approval, incidents, backups, vendors?
   - Are high-risk gaps translated into remediation items with owners and due dates?
   - Is there a repository, naming convention, and evidence cadence for the observation window?

**Content for "Readiness Process" page (distilled from user doc):**

1. **Overview** — The readiness sprint is a 2-4 week engagement that produces scope, control baseline, and the remediation/evidence machine.

2. **Timeline Diagram** — TimelineDiagram component showing the four phases.

3. **Phase detail sections:**
   - **Intake (2-6 days):** NDA, stakeholder map, document request, scoping interviews, system boundary draft
   - **Assessment (9 days):** TSC selection, Type 1/Type 2 recommendation, current-state control walkthroughs, evidence sampling and repository review
   - **Outputs (9 days):** Controls matrix and gap register, policy/document backlog, evidence calendar, executive readout and remediation roadmap
   - **Follow-on (variable):** Remediation implementation (1-4 months), Type 2 observation period if chosen (3-12 months)

4. **Minimum Deliverables** from the Readiness Sprint:
   - Scoped system boundary
   - TSC recommendation
   - Type 1 vs Type 2 recommendation
   - Control inventory mapped to criteria
   - Gap analysis
   - Evidence plan
   - Policy backlog
   - Executive readout

### Verification

- [ ] "What is SOC 2?" page renders with all 5 sections (intro, scope, TSC table, Type 1/2 table, checklist)
- [ ] "Readiness Process" page renders with TimelineDiagram and phase detail sections
- [ ] TimelineDiagram displays horizontally on desktop (>768px) and vertically on mobile (<=768px)
- [ ] All tables are readable and don't overflow their containers on mobile
- [ ] Both pages have reading time under 5 minutes for main content
- [ ] `npx astro build` completes with zero errors
- [ ] Navigation links to both pages work correctly

## Phase Summary

- **Changes:** Built `src/pages/what-is-soc2.astro` with scope definition, TSC selection table, Type 1 vs Type 2 comparison table, and readiness assessment checklist. Created `src/components/TimelineDiagram.astro` (pure HTML/CSS horizontal/vertical timeline with 4 phases). Built `src/pages/readiness-process.astro` with timeline diagram, phase detail sections, sprint deliverables grid, and CTA.
- **Commit:** `Phase 02: Educational Content — SOC 2 fundamentals and readiness process pages with timeline diagram`
