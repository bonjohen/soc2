---
phase: 03
title: "Controls and Evidence"
depends_on: "Phase 02"
goal: "Content collection for control domains and Controls & Evidence page. All 12 control domains render as cards with evidence examples."
source_pdr_sections: ["2.1", "4.5"]
source_user_stories: ["US-004", "US-015"]
status: "open"
---

# Phase 03: Controls and Evidence

## Tasks

| No | Status | Started (PST) | Completed (PST) | Description |
|----|--------|---------------|------------------|-------------|
| 03.1 | Completed | 2026-05-22 10:46 PM | 2026-05-22 10:47 PM | Create `src/content/config.ts` with controls collection Zod schema: domain, order, description, requirements[], evidence_examples[{artifact, owner, frequency}], criteria[] |
| 03.2 | Completed | 2026-05-22 10:47 PM | 2026-05-22 10:50 PM | Write 12 Markdown content files in `src/content/controls/` — one per control domain, with frontmatter matching schema and body content distilled from user doc |
| 03.3 | Completed | 2026-05-22 10:50 PM | 2026-05-22 10:51 PM | Create `src/components/ControlCard.astro` — renders domain name heading, description, bulleted requirements, evidence table (artifact/owner/frequency), criteria tags |
| 03.4 | Completed | 2026-05-22 10:51 PM | 2026-05-22 10:52 PM | Build `controls-evidence.astro` page: intro explaining what auditors look for, ControlCard grid querying controls collection sorted by order, evidence naming convention section at bottom |
| 03.5 | Completed | 2026-05-22 10:52 PM | 2026-05-22 10:52 PM | Verify all 12 control files pass Zod validation via `astro build` |
| 03.6 | Completed | 2026-05-22 10:52 PM | 2026-05-22 10:53 PM | Verify cards render correctly at desktop and mobile widths |
| 03.7 | Completed | 2026-05-22 10:53 PM | 2026-05-22 10:53 PM | Stage and commit all Phase 03 changes |

## Context

### Files to Create or Modify

- `src/content/config.ts` — new file defining Zod schemas for content collections (starts with controls)
- `src/content/controls/logical-access.md` — control domain content file
- `src/content/controls/privileged-access-mfa.md` — control domain content file
- `src/content/controls/change-management.md` — control domain content file
- `src/content/controls/logging-monitoring.md` — control domain content file
- `src/content/controls/vulnerability-management.md` — control domain content file
- `src/content/controls/incident-response.md` — control domain content file
- `src/content/controls/vendor-management.md` — control domain content file
- `src/content/controls/asset-inventory.md` — control domain content file
- `src/content/controls/encryption-secrets.md` — control domain content file
- `src/content/controls/backup-availability.md` — control domain content file
- `src/content/controls/data-handling.md` — control domain content file
- `src/content/controls/privacy.md` — control domain content file
- `src/components/ControlCard.astro` — new component for rendering control domain cards
- `src/pages/controls-evidence.astro` — replace placeholder with full content page

### Data Model

```typescript
// src/content/config.ts — controls collection schema
import { z, defineCollection } from 'astro:content';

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

export const collections = {
  controls: defineCollection({ type: 'content', schema: controlSchema }),
};
```

**12 control entries (in order):**

| Order | Slug | Domain Name |
|-------|------|-------------|
| 1 | logical-access | Logical Access |
| 2 | privileged-access-mfa | Privileged Access and MFA |
| 3 | change-management | Change Management |
| 4 | logging-monitoring | Logging and Monitoring |
| 5 | vulnerability-management | Vulnerability Management |
| 6 | incident-response | Incident Response |
| 7 | vendor-management | Vendor Management |
| 8 | asset-inventory | Asset Inventory |
| 9 | encryption-secrets | Encryption and Secrets |
| 10 | backup-availability | Backup and Availability |
| 11 | data-handling | Data Handling |
| 12 | privacy | Privacy |

### Key Patterns and Imports

```astro
// src/components/ControlCard.astro
---
interface Props {
  domain: string;
  description: string;
  requirements: string[];
  evidence_examples: { artifact: string; owner: string; frequency: string }[];
  criteria: string[];
}

const { domain, description, requirements, evidence_examples, criteria } = Astro.props;
---
<article class="card control-card">
  <h3>{domain}</h3>
  <p>{description}</p>
  <h4>Requirements</h4>
  <ul>
    {requirements.map(req => <li>{req}</li>)}
  </ul>
  <h4>Evidence Examples</h4>
  <table>
    <thead><tr><th>Artifact</th><th>Owner</th><th>Frequency</th></tr></thead>
    <tbody>
      {evidence_examples.map(e => (
        <tr><td>{e.artifact}</td><td>{e.owner}</td><td>{e.frequency}</td></tr>
      ))}
    </tbody>
  </table>
  <div class="criteria-tags">
    {criteria.map(c => <span class="tag">{c}</span>)}
  </div>
</article>
```

```astro
// src/pages/controls-evidence.astro — querying the collection
---
import BaseLayout from '../components/BaseLayout.astro';
import ControlCard from '../components/ControlCard.astro';
import { getCollection } from 'astro:content';

const controls = (await getCollection('controls')).sort((a, b) => a.data.order - b.data.order);
---
<BaseLayout title="Controls & Evidence" description="12 SOC 2 control domains with evidence examples">
  <!-- intro section -->
  <div class="card-grid">
    {controls.map(control => (
      <ControlCard
        domain={control.data.domain}
        description={control.data.description}
        requirements={control.data.requirements}
        evidence_examples={control.data.evidence_examples}
        criteria={control.data.criteria}
      />
    ))}
  </div>
  <!-- evidence naming convention section -->
</BaseLayout>
```

**Example control content file frontmatter:**

```yaml
# src/content/controls/logical-access.md
---
domain: "Logical Access"
order: 1
description: "Centralized identity, role-based access, documented provisioning, periodic review, prompt deprovisioning."
requirements:
  - "Centralized identity provider for all in-scope systems"
  - "Role-based access with documented provisioning workflows"
  - "Periodic access reviews (quarterly preferred, annual minimum)"
  - "Prompt deprovisioning on termination or role change"
evidence_examples:
  - artifact: "User/permission export with review sign-off"
    owner: "Security lead or IT admin"
    frequency: "Quarterly"
  - artifact: "Access request ticket with approver record"
    owner: "IT admin or app owner"
    frequency: "Event-driven"
  - artifact: "Offboarding checklist with disable timestamps"
    owner: "HR + IT"
    frequency: "Event-driven"
criteria:
  - "Security"
---

Additional context about logical access controls...
```

### Design Notes

- **Content for each control domain** should be distilled from the user doc's "Control design requirements" table (minimum design requirements) and "Sample evidence inventory" table (artifact examples with owner and frequency).
- **Criteria tags** show which Trust Services Criteria each control domain maps to. Most map to Security; some also map to Availability, Confidentiality, or Privacy.
- **Evidence naming convention section** at the bottom of the page should describe the recommended naming pattern from the user doc: `ControlID_System_ArtifactType_YYYY-MM-DD_Period_Owner_v#`. Clarify that this is a recommended practice, not an AICPA-prescribed format.
- **Card grid layout** should use the existing `.card` utility from global.css. Cards should be 1-column on mobile, 2-column on desktop.
- The `src/content/config.ts` file will be extended in later phases (04, 05, 06) to add advisory, services, and tools collections.
- **Body content** in each Markdown file can provide additional context beyond the frontmatter — e.g., common pitfalls, what auditors specifically look for, how this domain relates to other domains.

**Content mapping from user doc to control entries:**

| Control Domain | User Doc Section | Key Requirements |
|---|---|---|
| Logical Access | Logical access row | Centralized identity, RBAC, provisioning, review, deprovisioning |
| Privileged Access and MFA | Privileged access and MFA row | Separate privileged roles, least privilege, MFA for admin/prod |
| Change Management | Change management row | Peer review, testing, approval, emergency flow, release traceability |
| Logging and Monitoring | Logging and monitoring row | Centralized logs, alert routing, threat monitoring, escalation |
| Vulnerability Management | Vulnerability management row | Scanning, patching, pen testing, remediation tracking |
| Incident Response | Incident response row | Roles, documentation, tabletop/test, postmortem |
| Vendor Management | Vendor management row | Register, risk rating, due diligence, annual review, SOC reports |
| Asset Inventory | Asset inventory row | Systems, data stores, endpoints, privileged contexts |
| Encryption and Secrets | Encryption and secrets row | Transit/rest encryption, secure secrets, key rotation |
| Backup and Availability | Backup and availability row | Frequency, retention, failure monitoring, restore testing |
| Data Handling | Data handling row | Classification, disposal, test-data restrictions, confidentiality agreements |
| Privacy | Privacy row | Notice, rights requests, consent, privacy training |

### Verification

- [ ] `npx astro build` completes with zero errors (Zod validation passes for all 12 control files)
- [ ] Controls & Evidence page renders with 12 ControlCard components in correct order
- [ ] Each card shows domain name, description, requirements list, evidence table, and criteria tags
- [ ] Card grid is responsive: 1-column on mobile, 2-column on desktop
- [ ] Evidence naming convention section renders at the bottom of the page
- [ ] Tables within cards don't overflow their containers on mobile

## Phase Summary

- **Changes:** Created `src/content/config.ts` with controls Zod schema. Wrote 12 control domain Markdown files in `src/content/controls/`. Created `src/components/ControlCard.astro` (domain heading, criteria tags, requirements list, evidence table). Built `src/pages/controls-evidence.astro` with intro callout, control card grid, and evidence naming convention section.
- **Commit:** `Phase 03: Controls and Evidence — content collection, 12 control domains, ControlCard component, and evidence page`
