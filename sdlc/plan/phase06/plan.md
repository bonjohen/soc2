---
phase: 06
title: "Tools Landscape"
depends_on: "Phase 05"
goal: "Content collection for tool evaluations and Tools Landscape page with compliance and operational categories."
source_pdr_sections: ["2.3", "4.7"]
source_user_stories: ["US-009", "US-015"]
status: "open"
---

# Phase 06: Tools Landscape

## Tasks

| No | Status | Started (PST) | Completed (PST) | Description |
|----|--------|---------------|------------------|-------------|
| 06.1 | Completed | 2026-05-22 11:09 PM | 2026-05-22 11:10 PM | Add tools collection Zod schema to `src/content/config.ts`: name, category (compliance|operational), good_fit, cautions |
| 06.2 | Completed | 2026-05-22 11:10 PM | 2026-05-22 11:13 PM | Write ~15 Markdown content files in `src/content/tools/` |
| 06.3 | Completed | 2026-05-22 11:13 PM | 2026-05-22 11:14 PM | Create `src/components/ToolCard.astro` |
| 06.4 | Completed | 2026-05-22 11:14 PM | 2026-05-22 11:15 PM | Build `tools.astro` page |
| 06.5 | Completed | 2026-05-22 11:15 PM | 2026-05-22 11:15 PM | Verify all tool files pass Zod validation via `astro build` |
| 06.6 | Completed | 2026-05-22 11:15 PM | 2026-05-22 11:16 PM | Stage and commit all Phase 06 changes |

## Context

### Files to Create or Modify

- `src/content/config.ts` — add tools collection schema (extends existing file)
- `src/content/tools/vanta.md` — tool evaluation
- `src/content/tools/drata.md` — tool evaluation
- `src/content/tools/secureframe.md` — tool evaluation
- `src/content/tools/sprinto.md` — tool evaluation
- `src/content/tools/thoropass.md` — tool evaluation
- `src/content/tools/onetrust.md` — tool evaluation
- `src/content/tools/strike-graph.md` — tool evaluation
- `src/content/tools/jira-confluence.md` — tool evaluation
- `src/content/tools/linear.md` — tool evaluation
- `src/content/tools/github-gitlab.md` — tool evaluation
- `src/content/tools/google-microsoft-365.md` — tool evaluation
- `src/content/tools/aws-azure-gcp.md` — tool evaluation
- `src/content/tools/okta-auth0-entra.md` — tool evaluation
- `src/content/tools/slack.md` — tool evaluation
- `src/content/tools/notion.md` — tool evaluation
- `src/components/ToolCard.astro` — new component for tool evaluation cards
- `src/pages/tools.astro` — replace placeholder with full content page

### Data Model

```typescript
// Addition to src/content/config.ts
const toolSchema = z.object({
  name: z.string(),
  category: z.enum(['compliance', 'operational']),
  good_fit: z.string(),
  cautions: z.string(),
});

// Updated collections export (now includes controls, advisory, services, tools)
export const collections = {
  controls: defineCollection({ type: 'content', schema: controlSchema }),
  advisory: defineCollection({ type: 'content', schema: advisorySchema }),
  services: defineCollection({ type: 'content', schema: serviceSchema }),
  tools: defineCollection({ type: 'content', schema: toolSchema }),
};
```

**Tool entries (15 total):**

**Compliance Automation Platforms (7):**

| Slug | Name | Good Fit | Cautions |
|------|------|----------|----------|
| vanta | Vanta | Strong for documentation workflows, readiness checklists, scoping, and centralized evidence collection | Can encourage checkbox behavior if control narrative and owner discipline are weak |
| drata | Drata | Strong evidence depth, control monitoring, and explicit example artifacts for unmonitored controls | Still requires real processes; unmapped/manual controls can remain labor-intensive |
| secureframe | Secureframe | Broad all-in-one framing with policy, training, vendor management, and automation benefits | Teams can over-index on the tool instead of tailoring scope and controls to the business |
| sprinto | Sprinto | Good fit for continuous monitoring and cloud-native startup workflows | Public material is more marketing-oriented than audit-method detail; verify control depth |
| thoropass | Thoropass | Differentiated where buyer wants platform + guided audit/readiness collaboration in one motion | Must clearly separate advisory support from the formal independent audit role |
| onetrust | OneTrust | Good fit where SOC 2 sits inside broader privacy, governance, vendor-risk, or AI-governance programs | Often better for broader GRC/privacy-led buyers than for leanest first-time startup sprint |
| strike-graph | Strike Graph | Useful for tailoring a lighter-weight startup path and giving smaller teams a focused workspace | Evaluate carefully if customer also needs mature TPRM/privacy/governance modules |

**Operational Systems as Evidence Sources (8):**

| Slug | Name | Good Fit | Cautions |
|------|------|----------|----------|
| jira-confluence | Jira / Confluence | Strong for remediation backlog, approvals, change tickets, knowledge base, and audit logs | Audit-log depth and retention vary by plan; not a purpose-built evidence repository |
| linear | Linear | Good for lean remediation tracking; supports SAML, SCIM, audit logs, and admin controls | Security/admin features are concentrated in higher tiers |
| github-gitlab | GitHub / GitLab | Excellent source for branch protections, PR approvals, and CI evidence | Needs disciplined repository settings and release traceability |
| google-microsoft-365 | Google Workspace / Microsoft 365 | Good for policy publishing, training communications, admin and audit logs, and identity-adjacent evidence | Audit/investigation depth varies by edition and admin role |
| aws-azure-gcp | AWS / Azure / GCP | Primary sources for control evidence on logging, IAM changes, backup configuration, and infrastructure activity | Raw logs alone are not enough; teams still need scoped control narratives and reviewer sign-off |
| okta-auth0-entra | Okta / Auth0 / Entra ID | Best source for MFA, provisioning/deprovisioning, activity logs, access review campaigns, and identity governance | Feature depth varies by product tier and tenant configuration |
| slack | Slack | Useful for communication evidence, incident coordination channels, and enterprise audit logs | Enterprise-grade audit visibility is limited compared with dedicated ITSM or SIEM |
| notion | Notion | Useful for policy drafting and operational checklists; enterprise offerings include SAML, SCIM, audit-log and admin controls | Works best as a documentation hub, not as the sole evidence-control system |

### Key Patterns and Imports

```astro
// src/components/ToolCard.astro
---
interface Props {
  name: string;
  category: 'compliance' | 'operational';
  good_fit: string;
  cautions: string;
}

const { name, category, good_fit, cautions } = Astro.props;
---
<article class="card tool-card">
  <div class="tool-header">
    <h3>{name}</h3>
    <span class={`badge badge-${category}`}>
      {category === 'compliance' ? 'Compliance Platform' : 'Operational System'}
    </span>
  </div>
  <div class="good-fit">
    <h4>Good Fit</h4>
    <p>{good_fit}</p>
  </div>
  <div class="callout cautions">
    <h4>Cautions</h4>
    <p>{cautions}</p>
  </div>
</article>
```

```astro
// src/pages/tools.astro
---
import BaseLayout from '../components/BaseLayout.astro';
import ToolCard from '../components/ToolCard.astro';
import { getCollection } from 'astro:content';

const allTools = await getCollection('tools');
const compliance = allTools.filter(t => t.data.category === 'compliance');
const operational = allTools.filter(t => t.data.category === 'operational');
---
<BaseLayout title="Tools Landscape" description="Compliance platforms and operational systems for SOC 2 evidence">
  <!-- intro -->
  <section>
    <h2>Compliance Automation Platforms</h2>
    <div class="card-grid">
      {compliance.map(tool => (
        <ToolCard name={tool.data.name} category={tool.data.category}
          good_fit={tool.data.good_fit} cautions={tool.data.cautions} />
      ))}
    </div>
  </section>
  <section>
    <h2>Operational Systems as Evidence Sources</h2>
    <div class="card-grid">
      {operational.map(tool => (
        <ToolCard name={tool.data.name} category={tool.data.category}
          good_fit={tool.data.good_fit} cautions={tool.data.cautions} />
      ))}
    </div>
  </section>
</BaseLayout>
```

**Example tool content file:**

```yaml
# src/content/tools/vanta.md
---
name: "Vanta"
category: "compliance"
good_fit: "Strong for documentation workflows, readiness checklists, scoping, and centralized evidence collection."
cautions: "Can encourage checkbox behavior if the control narrative and owner discipline are weak."
---

Additional context about Vanta as a compliance platform...
```

### Design Notes

- **Category badges** should be styled differently for compliance vs operational: use different background colors (e.g., compliance = accent blue, operational = green or teal) so visitors can visually distinguish the two categories at a glance.
- **Cautions callout** within each ToolCard should use the callout pattern (left-border accent, muted background) to visually distinguish cautions from the "good fit" text.
- **Page is split into two sections** — not a single mixed grid. Compliance platforms come first, then operational systems. This matches the user doc structure.
- **Intro section** should explain: this page evaluates tools from two perspectives — dedicated compliance automation platforms that manage the SOC 2 process, and operational systems that serve as evidence sources during audits. The evaluations are tool-agnostic guidance, not endorsements.
- Tool content comes from user doc "Tools evaluation" section: "Compliance automation platforms" table and "Operational systems as evidence sources" table.
- Body content in each Markdown file can expand on the frontmatter with more detail from the user doc.

### Verification

- [ ] `npx astro build` completes with zero errors (Zod validation passes for all 15 tool files + all prior collections)
- [ ] Tools page renders with two sections: "Compliance Automation Platforms" (7 cards) and "Operational Systems as Evidence Sources" (8 cards)
- [ ] Each card shows tool name, category badge, good-fit text, and cautions callout
- [ ] Category badges are visually distinct between compliance and operational
- [ ] Card grid is responsive at mobile widths
- [ ] Intro section provides context for the evaluations

## Phase Summary

- **Changes:** Added tools Zod schema to `src/content/config.ts`. Wrote 15 tool evaluation Markdown files in `src/content/tools/` (7 compliance, 8 operational). Created `src/components/ToolCard.astro`. Built `src/pages/tools.astro` with compliance and operational sections.
- **Commit:** `Phase 06: Tools Landscape — tools collection, 15 evaluations, ToolCard component, and tools page`
