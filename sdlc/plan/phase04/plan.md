---
phase: 04
title: "AI & Data Company Differentiator"
depends_on: "Phase 03"
goal: "Content collection for advisory modules and AI & Data Companies page. Site's unique positioning for AI/data companies is live."
source_pdr_sections: ["2.4", "4.8"]
source_user_stories: ["US-005", "US-015"]
status: "open"
---

# Phase 04: AI & Data Company Differentiator

## Tasks

| No | Status | Started (PST) | Completed (PST) | Description |
|----|--------|---------------|------------------|-------------|
| 04.1 | Completed | 2026-05-22 10:54 PM | 2026-05-22 10:55 PM | Add advisory collection Zod schema to `src/content/config.ts`: module_name, order, why_credible, additions[] |
| 04.2 | Completed | 2026-05-22 10:55 PM | 2026-05-22 10:57 PM | Write 7 Markdown content files in `src/content/advisory/` — one per advisory module, with frontmatter matching schema and body content distilled from user doc |
| 04.3 | Completed | 2026-05-22 10:57 PM | 2026-05-22 10:58 PM | Create `src/components/AdvisoryCard.astro` — renders module name heading, credibility basis subtitle, bulleted additions list |
| 04.4 | Completed | 2026-05-22 10:58 PM | 2026-05-22 10:59 PM | Build `ai-data.astro` page: intro explaining "standard SOC 2 first, AI hardening second" positioning, AdvisoryCard grid querying advisory collection sorted by order, section distinguishing standard controls vs AI/data enhancements |
| 04.5 | Completed | 2026-05-22 10:59 PM | 2026-05-22 10:59 PM | Verify all 7 advisory files pass Zod validation via `astro build` |
| 04.6 | Completed | 2026-05-22 10:59 PM | 2026-05-22 11:00 PM | Stage and commit all Phase 04 changes |

## Context

### Files to Create or Modify

- `src/content/config.ts` — add advisory collection schema (extends existing file from Phase 03)
- `src/content/advisory/training-inference-data-governance.md` — advisory module content
- `src/content/advisory/rag-vector-store-controls.md` — advisory module content
- `src/content/advisory/prompt-response-logging.md` — advisory module content
- `src/content/advisory/human-review-agent-gates.md` — advisory module content
- `src/content/advisory/model-provider-vendor-risk.md` — advisory module content
- `src/content/advisory/ai-assisted-sdlc.md` — advisory module content
- `src/content/advisory/warehouse-analytics-governance.md` — advisory module content
- `src/components/AdvisoryCard.astro` — new component for rendering advisory module cards
- `src/pages/ai-data.astro` — replace placeholder with full content page

### Data Model

```typescript
// Addition to src/content/config.ts
const advisorySchema = z.object({
  module_name: z.string(),
  order: z.number(),
  why_credible: z.string(),
  additions: z.array(z.string()),
});

// Updated collections export
export const collections = {
  controls: defineCollection({ type: 'content', schema: controlSchema }),
  advisory: defineCollection({ type: 'content', schema: advisorySchema }),
};
```

**7 advisory entries (in order):**

| Order | Slug | Module Name |
|-------|------|-------------|
| 1 | training-inference-data-governance | Training/Inference Data Governance |
| 2 | rag-vector-store-controls | RAG and Vector-Store Controls |
| 3 | prompt-response-logging | Prompt/Response/Model-Operation Logging |
| 4 | human-review-agent-gates | Human Review and Agent Approval Gates |
| 5 | model-provider-vendor-risk | Model/Provider Vendor Risk |
| 6 | ai-assisted-sdlc | AI-Assisted SDLC Controls |
| 7 | warehouse-analytics-governance | Warehouse and Analytics Governance |

### Key Patterns and Imports

```astro
// src/components/AdvisoryCard.astro
---
interface Props {
  module_name: string;
  why_credible: string;
  additions: string[];
}

const { module_name, why_credible, additions } = Astro.props;
---
<article class="card advisory-card">
  <h3>{module_name}</h3>
  <p class="credibility">{why_credible}</p>
  <h4>What This Module Adds</h4>
  <ul>
    {additions.map(item => <li>{item}</li>)}
  </ul>
</article>
```

```astro
// src/pages/ai-data.astro
---
import BaseLayout from '../components/BaseLayout.astro';
import AdvisoryCard from '../components/AdvisoryCard.astro';
import { getCollection } from 'astro:content';

const advisory = (await getCollection('advisory')).sort((a, b) => a.data.order - b.data.order);
---
<BaseLayout title="AI & Data Companies" description="AI and data-specific SOC 2 advisory modules">
  <!-- intro: "standard SOC 2 first, AI hardening second" -->
  <!-- standard vs AI distinction section -->
  <div class="card-grid">
    {advisory.map(mod => (
      <AdvisoryCard
        module_name={mod.data.module_name}
        why_credible={mod.data.why_credible}
        additions={mod.data.additions}
      />
    ))}
  </div>
</BaseLayout>
```

**Example advisory content file frontmatter:**

```yaml
# src/content/advisory/training-inference-data-governance.md
---
module_name: "Training/Inference Data Governance"
order: 1
why_credible: "NIST AI RMF and NIST's GenAI profile emphasize AI-specific risk management; data lineage is an established governance concept."
additions:
  - "Dataset inventory with lineage map"
  - "Approved data sources registry"
  - "Retention and deletion rules for training data"
  - "Production-data-use approval workflows"
---

Additional context about training and inference data governance...
```

### Design Notes

- **Key positioning:** "Standard SOC 2 readiness first; AI/data-specific hardening second." This is the disciplined framing from the user doc. SOC 2 does NOT create a separate "AI controls" regime. The advisory modules are an optional enhancement on top of mandatory TSC controls.
- **Intro section** should explain:
  - AI and data companies face risks that standard startup control sets often miss: prompt injection, sensitive information disclosure, model/data poisoning, supply-chain vulnerabilities, excessive agency
  - These risks are documented in NIST AI RMF, NIST GenAI SSDF profile, and OWASP GenAI/LLM Top 10
  - The advisory modules are justified by these frameworks but are NOT separate AICPA TSC categories
- **Standard vs AI distinction section** — two-column or two-section layout:
  - **Standard SOC 2 readiness controls:** access, change management, incident response, risk management, vendor management, backup/restore, monitoring, confidentiality, privacy
  - **Optional AI/data advisory enhancements:** lineage, prompt/response telemetry, retrieval governance, model/provider review, agent approval gates, AI-assisted SDLC controls
- **Credibility basis** (`why_credible`) should be styled as a subtitle or callout — it explains why each module is a legitimate advisory offering
- Content is distilled from user doc "Recommended optional AI/data advisory modules" table

**Content mapping for each module:**

| Module | Why Credible | Additions |
|--------|-------------|-----------|
| Training/Inference Data Governance | NIST AI RMF, GenAI profile, data lineage docs | Dataset inventory, lineage map, approved sources, retention/deletion rules, prod-data-use approvals |
| RAG and Vector-Store Controls | OWASP 2025: vector/embedding weaknesses, prompt injection | Source allowlists, embedding access controls, chunk traceability, redaction, injection test prompts |
| Prompt/Response Logging | NIST/OWASP risk guidance (inference, not explicit SOC 2 req) | Telemetry policy, redaction rules, retention, abuse-event review, log access restrictions |
| Human Review and Agent Gates | NIST AI RMF: defined human roles; OWASP: approval for high-risk | Gates for destructive actions, system-prompt changes, data exports, external tool exec, automated account changes |
| Model/Provider Vendor Risk | OWASP supply-chain vulnerabilities; cloud/vendor IAM guidance | Provider register, DPA review, training-on-customer-data review, subprocessors, failover/exit plan |
| AI-Assisted SDLC Controls | NIST GenAI SSDF profile: AI in secure development | Coding copilot rules, AI-generated code review, secrets scanning, model artifact provenance |
| Warehouse and Analytics Governance | Official lineage and audit-log docs | DB-role review, query/audit logs, break-glass controls, critical data tagging |

### Verification

- [ ] `npx astro build` completes with zero errors (Zod validation passes for all 7 advisory files and existing 12 control files)
- [ ] AI & Data page renders with intro section, standard-vs-AI distinction, and 7 AdvisoryCard components in order
- [ ] Each card shows module name, credibility basis, and additions list
- [ ] Card grid is responsive: 1-column on mobile, 2-column on desktop
- [ ] The distinction between mandatory SOC 2 controls and optional AI/data enhancements is visually clear

## Phase Summary

- **Changes:** Added advisory Zod schema to `src/content/config.ts`. Wrote 7 advisory module Markdown files in `src/content/advisory/`. Created `src/components/AdvisoryCard.astro` (module name, credibility callout, additions list). Built `src/pages/ai-data.astro` with "standard first, AI second" positioning, standard vs AI distinction grid, advisory card grid, and CTA.
- **Commit:** `Phase 04: AI & Data Company Differentiator — advisory collection, 7 modules, AdvisoryCard component, and AI/data page`
