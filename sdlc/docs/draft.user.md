# SOC 2 Readiness Service Requirements for a Non-CPA Consultant

## Executive Summary

A non-CPA consultant can credibly sell and deliver **SOC 2 readiness, gap analysis, remediation planning, control design, evidence preparation, policy drafting, project management, and audit support**, but should **not** claim to perform the independent examination, issue a SOC 2 report, provide an auditor’s opinion, or “certify” a company. That boundary is not just marketing hygiene; it follows the way the AICPA defines the SOC suite as assurance services CPAs may provide, and it aligns with how major audit firms distinguish optional readiness work from formal Type 1 and Type 2 examinations that include an auditor opinion. citeturn2search2turn3search16turn11view2turn31view0turn31view4

For the target market—small and mid-sized SaaS, AI, data, developer-tooling, and B2B software firms—the service should be built around six outcomes: **defensible scope**, **correct Trust Services Criteria selection**, **control inventory and ownership**, **practical remediation backlog**, **repeatable evidence operations**, and **auditor-ready documentation**. Authoritative and market-facing guidance converges on the same pattern: scope and criteria selection come first, then gap assessment, then remediation and evidence collection, followed by formal audit activity with a CPA firm. citeturn11view2turn11view4turn31view4turn31view2

The strongest first offering is a **Readiness Sprint** that produces five minimum viable outputs: a scoped system boundary, recommended Type 1 or Type 2 path, control set mapped to applicable criteria, evidence request plan, and prioritized remediation roadmap. Cherry Bekaert explicitly describes readiness deliverables as mapped controls, health status, and identified gaps; Vanta and Secureframe emphasize the core documentation set of management assertion, system description, controls matrix, plus supporting policies and evidence. citeturn11view4turn5view1turn6view0

The areas that predictably create the most friction for startups are **scope definition, access lifecycle evidence, vendor/subservice oversight, change management discipline, backup/restore proof, and consistent evidence collection**. Those patterns show up both in auditor guidance and in compliance-platform evidence examples: access reviews need sign-off and proof of changes, offboarding needs timestamped revocation evidence, vendor management needs inventory and annual review artifacts, and change management needs peer review, testing, and approval proof. citeturn12view0turn13view0turn15view0turn15view3turn15view4turn14view1turn32search16

AI and data company specialization is a **credible differentiator**, but it should be positioned as an **optional advisory layer on top of standard SOC 2 readiness**, not as a distinct SOC 2 standard. NIST’s AI RMF, NIST’s generative-AI SSDF profile, OWASP’s LLM/GenAI risk guidance, and official data-lineage documentation support adding advisory modules for prompt injection risk, sensitive information disclosure, excessive autonomy, model/provider supply-chain risk, data lineage, and human oversight for high-risk actions. citeturn26view0turn26view2turn26view1turn26view3turn28search12turn27search0

Market pricing is noisy, but public benchmarks are directionally useful. Published guidance places readiness assessments roughly around **$10,000–$17,000**, audit prep and consultant/software costs in an additional **low five-figure to mid-five-figure** range, and ongoing compliance support commonly in the **low-thousands per month**. A launch-ready non-CPA offering should therefore package into a tightly scoped sprint, a time-boxed remediation program, an audit-support retainer, and an ongoing continuous-compliance retainer. citeturn8search0turn30search2turn31view1turn30search4turn30search12turn30search0

This report is structured as research raw material for a later user requirements document, consistent with the uploaded conversation-formatting note. fileciteturn0file0

## Authoritative Boundaries and Commercial Positioning

### What the service can safely offer

The cleanest positioning is: **“SOC 2 readiness and audit support for technology companies.”** The service can safely offer scope workshops, readiness assessments, gap analyses, control mapping, policy and procedure drafting, evidence-plan design, repository setup, remediation program management, mock request lists, internal testing, control-owner coordination, and support working with a licensed CPA firm. That is consistent with the AICPA’s framing of the Trust Services Criteria as usable in attestation **or consulting engagements**, with Schellman’s description of readiness as an internal, gap-identification exercise, and with EY’s description of readiness work as reviewing existing controls, evaluating documentation, and issuing actionable recommendations. citeturn3search2turn11view2turn11view3

### What the service should not claim

The service should not market itself as **SOC 2 certification**, should not say **“we certify you,”** should not issue or imply an **auditor opinion**, and should not promise **guaranteed audit success**. Major sources are consistent that the formal report comes from an independent CPA-led audit. Secureframe states that getting a SOC 2 report requires an audit by a third-party CPA or AICPA-certified firm, while Vanta states SOC 2 reports are issued by independent CPA firms after the audit. Schellman also draws the bright line: Type 1 and Type 2 reports contain the auditor’s opinion; readiness work does not. citeturn31view0turn31view4turn11view2

### Recommended market-facing disclaimer language

The service description should include these limitations as explicit requirements:

| Recommended disclaimer | Why it matters |
|---|---|
| “We provide SOC 2 readiness, remediation, evidence preparation, and audit support. We do not issue SOC 2 reports or provide attestations.” | Formal reports are CPA/auditor outputs. citeturn2search2turn31view0turn31view4 |
| “Any formal SOC 2 examination must be performed by an independent licensed CPA firm.” | Keeps the assurance boundary clear. citeturn3search16turn31view0turn31view4 |
| “Management remains responsible for defining scope, operating controls, and making management assertions.” | Scope and system description are management responsibilities even when advisors help. citeturn12view1turn11view4turn5view1 |
| “We coordinate with auditors, but we do not act as the auditor and do not guarantee report outcomes.” | Auditor judgment, evidence sufficiency, and exceptions remain independent audit matters. citeturn1view3turn11view2turn31view2 |
| “Where privacy, employment, or customer-contract issues arise, legal counsel may be required in addition to readiness support.” | SOC 2 can reach privacy commitments, HR artifacts, and customer data-handling obligations. citeturn11view3turn5view1turn6view0 |

### Why the buyer spends money on this service

For the stated customer segment, the commercial driver is usually not abstract compliance maturity; it is **enterprise sales enablement and procurement friction reduction**. PwC notes SOC 2’s role in vendor management, oversight, governance, and risk management. Vanta and Secureframe both frame SOC 2 as a baseline expectation that helps organizations withstand customer scrutiny and accelerate trust with prospects. citeturn11view1turn31view4turn7search10

## Scope and Readiness Requirements

### Scope definition requirements

A SOC 2 readiness service needs a repeatable scoping method because scope drives almost every downstream requirement: selected criteria, required controls, evidence requests, testing burden, timeline, and cost. Authoritative and audit-firm guidance consistently says scope should cover the **service(s) provided**, the **system supporting them**, the related **infrastructure, software, data, people, processes, and policies**, plus **subservice organization responsibilities**. KPMG frames the examination around whether the system description is accurate and whether controls meet service commitments and system requirements; Vanta’s system-description guidance requires coverage of system components, criteria disclosure, subservice controls, and customer commitments; IS Partners summarizes scope as services, systems, people, processes, and policies. citeturn11view0turn5view1turn12view1

A serviceable requirements baseline for scope definition is shown below.

| Scope dimension | User requirement the service should satisfy | Notes |
|---|---|---|
| Products and services | The service shall identify which product lines, service lines, or customer-facing environments are actually in scope. | Scope should be anchored to the services user entities consume, not the whole company by default. citeturn11view4turn12view1 |
| Systems and applications | The service shall inventory production systems, admin systems, code repositories, ticketing systems, identity systems, and customer-support systems relevant to the scoped service. | System components include infrastructure, software tools, processes, data, and personnel. citeturn5view1turn12view1 |
| Infrastructure | The service shall identify cloud accounts, clusters, VPC/VNet projects, data stores, and observability components that support the scoped service. | Infrastructure belongs in the system description and evidence plan. citeturn5view1turn11view0 |
| Customer data | The service shall define what customer data types are processed, where they live, how they move, and which environments contain them. | Criteria selection and confidentiality/privacy scope depend heavily on this. citeturn11view1turn5view1 |
| Internal tools | The service shall determine which internal tools are “in scope by dependency,” even if customers never touch them directly. | Git repositories, IAM, HRIS, ticketing, support tools, and backup systems frequently become evidence sources. citeturn15view4turn13view0turn15view3 |
| Vendors and subservice organizations | The service shall classify relevant vendors, determine carve-out vs inclusive treatment, and document monitoring controls for carved-out providers. | Carve-out is common, but requires vendor monitoring and CUEC awareness. citeturn12view0turn12view1 |

### Trust Services Criteria selection

Every SOC 2 report includes **Security/Common Criteria**. The other categories—**Availability, Processing Integrity, Confidentiality, and Privacy**—should be selected only when they align to the service commitments, customer expectations, and actual data-handling model of the business. PwC, Vanta, and multiple auditor sources all state that Security is mandatory and the remaining categories are optional based on the service provided and related commitments. citeturn11view1turn5view1turn12view1

A practical selection logic for the readiness service should therefore be:

| Criterion | Include when | Typical target customers |
|---|---|---|
| Security | Always. | Everyone pursuing SOC 2. citeturn11view1turn5view1 |
| Availability | The company makes uptime, resilience, failover, backup, or DR commitments that customers care about. | SaaS, infrastructure, developer tooling, data platforms. citeturn11view1turn5view1 |
| Processing Integrity | Accurate, complete, timely, or authorized processing is core to the product promise. | Analytics, data pipelines, fintech workflows, ETL platforms. citeturn11view1turn11view3 |
| Confidentiality | The service stores or processes confidential business information, secrets, or protected customer data. | B2B SaaS, AI/data platforms, consulting firms handling client data. citeturn11view1turn5view1 |
| Privacy | The service processes personal information in ways tied to privacy notices, consent, or rights-handling obligations. | Consumer-facing or privacy-intensive products; B2B products with meaningful PII workflows. citeturn11view3turn5view1 |

### Type 1 versus Type 2 scoping and timelines

A Type 1 examination evaluates whether controls are suitably designed **as of a point in time**. A Type 2 examination evaluates both design and **operating effectiveness over a period**. AICPA conference guidance, KPMG, Vanta, and Cherry Bekaert all align on that distinction. In practice, the observation period for Type 2 is commonly **3–12 months**; Cherry Bekaert notes the AICPA does not specify a minimum period, but three months is common in first-time practice, while mature programs often move to annual cycles. citeturn1view3turn11view0turn31view2turn11view4

The decision rule for a first engagement should therefore be:

| Path | Best fit | Implication for the service |
|---|---|---|
| Type 1 first | The customer needs near-term deal support, has controls mostly implemented, but lacks operating history. | Optimize for scope, design adequacy, core policy pack, and “point-in-time” evidence. citeturn11view4turn31view2 |
| Type 2 directly | The customer already has operational discipline and can tolerate a longer runway for stronger buyer assurance. | Build an observation-period evidence calendar and exception-management loop from day one. citeturn31view2turn11view0 |
| Type 1 followed by Type 2 | The most practical path for many early-stage companies. | Use Type 1 to validate design, then turn exceptions and gaps into the Type 2 operating plan. citeturn31view2turn11view4 |

### Readiness assessment checklist

A high-quality readiness assessment should test, at minimum, whether the organization has: documented policies; mapped controls; evidence-ready access management; provable cloud configurations; logging and monitoring coverage; change-management discipline; incident response documentation and testing; vendor inventory and review processes; risk assessment artifacts; data classification and confidentiality handling; backup/restore and business continuity records; onboarding/offboarding controls; security training; and secure SDLC evidence. EY describes readiness work as reviewing existing controls, documentation, and gaps; Vanta and Secureframe describe the project as scoped controls, policies, documentation, and evidence preparation; Drata’s evidence examples show the kinds of artifacts auditors later expect in these domains. citeturn11view3turn31view4turn6view0turn15view4turn13view0turn14view1turn15view0

The service should therefore require a readiness checklist that answers these questions before any audit begins:

- Are in-scope systems, environments, and vendors explicitly documented? citeturn12view1turn12view0
- Are applicable Trust Services Criteria selected and justified? citeturn11view1turn5view1
- Is there a controls matrix with control ID, criterion mapping, owner, and risk level? citeturn5view1
- Can the company produce evidence for access provisioning, access review, offboarding, code review, change approval, incident handling, backup monitoring, and vendor review? citeturn15view3turn13view0turn13view5turn14view1turn15view0
- Are high-risk gaps translated into remediation items with owners and due dates? citeturn11view2turn11view4
- Is there a repository, naming convention, and evidence cadence that can survive a Type 2 observation window? This naming convention is a recommended operating practice rather than an AICPA-prescribed format. The need for centralized, organized documentation is well-supported, even though the exact folder and naming design is not standardized. citeturn5view1turn6view0turn16search10

### Recommended intake and readiness sprint timeline

For a small or mid-sized technology company, the most practical first project is a **two- to four-week readiness sprint** that decides scope, produces the control baseline, and creates the remediation/evidence machine. That is directionally consistent with public readiness timelines from Schellman, Cherry Bekaert, and EY, even though exact timing varies by maturity and customer responsiveness. citeturn11view2turn11view4turn10search8

```mermaid
gantt
    title Illustrative SOC 2 intake and readiness sprint
    dateFormat  YYYY-MM-DD
    axisFormat  %b %d

    section Intake
    NDA, stakeholder map, document request           :a1, 2026-06-01, 2d
    Scoping interviews and system boundary draft     :a2, after a1, 4d

    section Assessment
    TSC selection and Type 1/Type 2 recommendation   :b1, after a2, 2d
    Current-state control walkthroughs               :b2, after b1, 4d
    Evidence sampling and repository review          :b3, after b2, 3d

    section Outputs
    Controls matrix and gap register                 :c1, after b3, 4d
    Policy/document backlog and evidence calendar    :c2, after c1, 3d
    Executive readout and remediation roadmap        :c3, after c2, 2d

    section Follow-on
    Remediation implementation                       :d1, after c3, 30d
    Type 2 observation period if chosen             :d2, after d1, 90d
```

## Control, Evidence, and Documentation Requirements

### Control design requirements

A readiness service should convert the Trust Services Criteria into a practical control architecture with named owners and testable evidence. At a minimum, the design should cover:

| Control domain | Minimum design requirement | Supporting basis |
|---|---|---|
| Logical access | Centralized identity, role-based access, documented provisioning, periodic review, prompt deprovisioning. | Access provisioning, access review, admin listing, and offboarding evidence are repeatedly requested. citeturn15view3turn13view0turn15view0 |
| Privileged access and MFA | Separate privileged roles, least privilege, MFA for administrative and production-sensitive access. | Security/common criteria expectations and official IAM docs support this as a baseline security control. citeturn11view1turn19search3turn20search1turn22search0 |
| Change management | Peer review, testing, approval before production, emergency-change flow, release traceability. | Drata explicitly lists PR/ticket/test/approval evidence for software changes and releases. citeturn15view4turn13view5 |
| Logging and monitoring | Centralized audit/log locations, alert routing, monitoring for threats and capacity, incident escalation path. | Official cloud and platform docs plus Drata examples support logs, threat detection, and alerting as evidence sources. citeturn14view1turn19search1turn19search2turn23search3 |
| Vulnerability management | Vulnerability scanning, patching/upgrade process, penetration testing, tracked remediation. | Drata expects penetration test reports, remediation tracking, and automated OS security updates. citeturn15view2turn13view5 |
| Incident response | Defined roles and responsibilities, incident documentation, annual or periodic tabletop/test, postmortem process. | Explicitly supported by Drata evidence examples. citeturn13view5 |
| Vendor management | Vendor register, risk rating, pre-engagement due diligence, annual review for critical vendors, reliance on vendor SOC reports/questionnaires. | Drata vendor evidence and Schellman’s subservice guidance. citeturn15view0turn12view0turn32search9 |
| Asset inventory | Accurate inventory of systems, data stores, endpoints, and privileged/admin contexts. | Asset inventory appears as a specific evidence/control area. citeturn15view2 |
| Encryption and secrets | Encryption in transit and at rest where applicable, secure secret storage, key rotation process where risk warrants it. | Drata examples include secure secret storage and cryptographic key rotation; cloud platforms also provide audit evidence. citeturn15view0turn15view2 |
| Backup and availability | Backup frequency, retention configuration, monitoring for failures, restore testing, capacity and availability monitoring. | Drata provides explicit backup configuration, failure alerting, and restore-test evidence examples. citeturn14view1 |
| Data handling | Data classification, customer-data disposal, test-data restrictions in lower environments, confidentiality agreements. | Drata examples cover data deletion, test-data handling, and confidentiality agreements. citeturn13view1turn15view1 |
| Privacy | If Privacy is in scope, procedures for notice, rights requests, consent handling, and privacy training. | Privacy evidencing appears in Drata and EY/Vanta documentation. citeturn14view4turn11view3turn5view1 |

### Sample evidence inventory

The table below is a recommended evidence starter inventory. The specific artifacts are drawn from public auditor/vendor examples; the owner/frequency fields are recommended operating choices for the service.

| Control example | Artifact examples | Typical owner | Frequency | Notes |
|---|---|---|---|---|
| User access review | User/permission export, review sign-off, remediation ticket, updated access list | Security lead or IT admin | Quarterly preferred; annual minimum | Drata notes quarterly is common and annual is generally expected at minimum. citeturn13view0 |
| Access provisioning | Access request ticket, approver record, system-owner approval | IT admin or app owner | Event-driven | Should cover new hires, transfers, and privilege changes. citeturn15view3 |
| Offboarding | Offboarding checklist, disable timestamps, badge/device return | HR + IT | Event-driven | Revocation timing should match policy. citeturn13view1turn15view3 |
| Code review / branch protection | Branch protection screenshots, PR with approval, CI results | Engineering manager | Per repository change; settings reviewed at least annually | Used to show bypass prevention and review discipline. citeturn15view4 |
| Change release approval | Ticket/PR, test evidence, approval for deployment, emergency-change approval | Engineering / DevOps | Per release | Emergency changes still need documented review. citeturn13view5 |
| Penetration testing and remediation | Pen test report, remediation tickets, risk acceptance decisions | Security lead | At least annually or after major change | Auditors look at both findings and follow-through. citeturn15view2 |
| Backup monitoring and restore | Backup config screenshot, failed-backup alert, restore-test report | SRE / platform owner | Monitoring continuous; restore test at least annually | Restore test should validate completeness and accuracy. citeturn14view1 |
| Incident handling | Incident ticket, RCA/postmortem, roles/responsibilities document, tabletop/test record | Security lead / incident manager | Per incident; tabletop/test at least annually | Strong evidence for both process existence and operation. citeturn13view5 |
| Vendor review | Vendor register, risk rating, contract, SOC report or questionnaire, review notes | Ops / Security / Legal | Critical vendors at least annually | Especially important if vendors are carved out subservice organizations. citeturn15view0turn12view0 |
| Risk assessment | Risk register, treatment plan, annual review notes | Security lead / COO | At least annually and on significant change | Drives control selection and remediation priorities. citeturn15view2 |
| Security and privacy training | Training content, LMS completion records, secure coding training evidence | HR + Security + Engineering | At least annually | Secure coding and privacy training may require separate evidence. citeturn15view1turn14view4 |

### Evidence format, storage, retention, and naming conventions

SOC 2 does not prescribe one canonical folder structure or filename format in public guidance, but public readiness guidance repeatedly emphasizes that documentation and evidence must be **organized, centralized, and easy for auditors to trace**. Vanta and Secureframe both stress centralized documentation and evidence workflows, while Drata’s evidence catalog shows the importance of matching artifacts to specific control expectations. citeturn5view1turn6view0turn16search10turn5view0

A pragmatic service requirement is therefore:

- The service shall define a controlled evidence repository that supports **access control, version history, reviewer status, and immutable exportability** where possible. This is a recommended practice rather than an AICPA-prescribed technical requirement. citeturn5view1turn16search10
- The service shall define a standard naming convention, for example: `ControlID_System_ArtifactType_YYYY-MM-DD_Period_Owner_v#`. This convention is proposed for operational discipline, not mandated by the standard. citeturn5view1turn6view0
- The service shall define evidence cadence by control: event-driven, monthly, quarterly, annual, or observation-window continuous. citeturn13view0turn14view1turn15view0
- The service shall retain evidence needed for the current audit cycle and enough prior context to respond to historical auditor questions and renewal preparation. Exact retention duration should be aligned with customer policy and auditor preference because public sources emphasize annual renewal cycles but do not prescribe a universal retention period. citeturn31view4turn31view1

### Documentation templates and minimum content

A first-version service should ship with a narrowly curated template library rather than an oversized “policy dump.” Secureframe’s policy inventory is a useful public baseline, and Vanta’s documentation guidance clarifies the core audit documents that sit above the policy set. citeturn6view0turn5view1

| Document | Minimal content the template should include |
|---|---|
| Management assertion support pack | Scope summary, report type, criteria in scope, management responsibilities, source document checklist. citeturn5view1 |
| System description template | Company overview, system overview, service commitments and system requirements, system components, incidents, criteria disclosure, control environment, user-entity and subservice controls, criteria exceptions, and system changes for Type 2. citeturn5view1 |
| Controls matrix | Control ID, criterion reference, description, owner, evidence source, frequency, risk level, status. citeturn5view1 |
| Information security policy | Purpose, roles, governance model, baseline security expectations, annual review cadence. citeturn6view0 |
| Access control policy | Access approval, least privilege, MFA, privileged access, review cadence, termination SLAs. citeturn6view0turn15view3 |
| Acceptable use policy | Device and system use rules, removable media, password/credential expectations, return of assets. citeturn6view0 |
| Change management policy | Change classes, review/testing/approval rules, emergency changes, release records, rollback expectations. citeturn6view0turn32search16 |
| Incident response plan | Incident definitions, roles, escalation, communications, evidence capture, postmortem, testing cadence. citeturn6view0turn13view5 |
| Vendor management policy | Vendor inventory, risk rating, due diligence, annual reviews, contract/security requirements, carve-out dependencies. citeturn6view0turn15view0turn12view0 |
| Risk management policy | Risk-identification method, scoring, ownership, treatment, review cadence, fraud-risk consideration. citeturn6view0turn15view2 |
| Data classification and handling policy | Classification levels, handling rules, storage, transmission, disposal, test-data restrictions. citeturn6view0turn13view1 |
| Backup / BC / DR policy | Backup frequency, retention, restore testing, continuity roles, recovery assumptions. citeturn6view0turn14view1 |
| Logging and monitoring policy | In-scope logs, retention strategy, alert routing, review expectations, monitoring exceptions. citeturn6view0turn14view4 |
| Secure SDLC policy | PR review, testing, secrets handling, vulnerability scanning, SAST/dependency checks, release control. citeturn6view0turn15view4turn14view4 |
| Privacy procedure pack if Privacy is in scope | Notice commitments, DSAR handling, identity verification, consent logic, privacy training. citeturn11view3turn14view4turn15view3 |

## AI and Data Company Advisory Modules

SOC 2 itself does **not** create a separate “AI controls” regime. The formal criteria are still the AICPA Trust Services Criteria. But an AI/data-focused readiness service can add a credible advisory layer because public AI-risk frameworks identify risks that standard startup control sets often miss: prompt injection, sensitive information disclosure, model/data poisoning, supply-chain vulnerabilities, excessive agency, and the need for clearly defined human-AI roles and oversight. citeturn26view0turn26view2turn26view1turn26view3turn28search7turn28search16

The disciplined positioning is therefore: **standard SOC 2 readiness first; AI/data-specific hardening second.** That keeps the audit boundary honest while making the service more valuable to AI product teams and data-heavy SaaS companies. citeturn26view0turn11view1

### Recommended optional AI/data advisory modules

| Advisory module | Why it is credible | What the service should add |
|---|---|---|
| Training/inference data governance | NIST AI RMF and NIST’s GenAI profile emphasize AI-specific risk management; data lineage is an established governance concept in official cloud documentation. citeturn26view0turn26view2turn27search0 | Dataset inventory, lineage map, approved data sources, retention/deletion rules, production-data-use approvals. |
| RAG and vector-store controls | OWASP 2025 highlights vector and embedding weaknesses, sensitive information disclosure, and prompt injection. citeturn26view3turn28search12 | Retrieval source allowlists, embedding-store access controls, chunk/source traceability, redaction controls, test prompts for injection resistance. |
| Prompt / response / model-operation logging | This is an inference from NIST/OWASP risk guidance rather than an explicit SOC 2 requirement. Logging supports investigation, oversight, and abuse detection. citeturn26view1turn28search16turn28search14 | Prompt/response telemetry policy, redaction rules, retention rules, abuse-event review workflow, log access restrictions. |
| Human review and agent approval gates | NIST AI RMF emphasizes defined human roles; OWASP recommends human approval for high-risk actions and HITL for privileged operations. citeturn28search7turn28search16turn28search12turn28search17 | Approval gates for destructive actions, system-prompt changes, customer-data exports, external tool execution, and automated account changes. |
| Model/provider vendor risk | OWASP explicitly calls out supply-chain vulnerabilities; cloud/vendor guidance emphasizes IAM and data-exfiltration controls. citeturn26view1turn26view3turn26view4 | Provider register, DPA review, training-on-customer-data review, subprocessors inventory, failover/provider exit plan. |
| AI-assisted SDLC controls | NIST’s GenAI SSDF profile extends secure-development practices into AI model development. citeturn26view2 | Rules for use of coding copilots, review of AI-generated code, secrets scanning, provenance and approval of model artifacts. |
| Warehouse and analytics governance | Official lineage and audit-log docs support governance of high-value data estates. citeturn27search0turn19search1turn19search17 | Database-role review, query/audit logs for sensitive datasets, break-glass controls, tagging of critical data assets. |

### Standard SOC 2 controls versus optional AI/data enhancements

A useful requirement for the final service definition is to distinguish the two clearly:

- **Standard SOC 2 readiness controls**: access, change management, incident response, risk management, vendor management, backup/restore, monitoring, confidentiality, privacy where applicable. citeturn11view1turn6view0turn15view0turn14view1
- **Optional AI/data advisory enhancements**: lineage, prompt/response telemetry, retrieval governance, model/provider review, agent approval gates, AI-assisted SDLC controls. These are justified by AI-risk frameworks and buyer concerns, but they are not separate AICPA TSC categories. citeturn26view0turn26view2turn26view3turn28search12

## Service Design, Roles, Tooling, Pricing, and Staffing

### Service packages and minimum deliverables

The package structure below is a practical synthesis of public readiness phases, documentation expectations, and evidence workflows.

| Package | Recommended duration | Minimum deliverables |
|---|---|---|
| Readiness Sprint | 2–4 weeks | Intake pack, scoped system boundary, TSC recommendation, Type 1 vs Type 2 recommendation, control inventory, gap analysis, evidence plan, policy backlog, executive readout. Supported by common readiness phases and deliverables from Schellman, Cherry Bekaert, and Vanta. citeturn11view2turn11view4turn31view4 |
| Remediation Program | 1–4 months | Prioritized backlog, owner matrix, policy and procedure set, evidence repository, remediation tracking, control implementation support, internal quality review. Public guidance shows remediation commonly follows readiness and may take 1–6 months depending on maturity. citeturn11view4turn31view2 |
| Audit Support | Active during audit fieldwork and report drafting | Request tracker, evidence QA, auditor coordination, control-owner coaching, draft-response management, exception follow-up. This aligns to the audit interaction model described in public timelines and evidence workflows. citeturn31view2turn5view1 |
| Continuous Compliance Support | Monthly or quarterly | Evidence calendar, quarterly access-review support, vendor review support, annual training refresh, policy review cycle, renewal readiness. Market guidance consistently frames SOC 2 as annual and continuous rather than one-time. citeturn31view1turn31view4turn30search11 |

### User roles, workflows, and RACI

A launch-ready service should define a simple but explicit RACI, because auditors ultimately trace evidence to real owners and real operating routines.

| Workstream | Founder / CEO | CTO / VP Eng | Security / Compliance lead | Ops / COO | HR | Eng managers / SRE | Auditor |
|---|---|---|---|---|---|---|---|
| Approve scope and goals | A | C | R | C | I | I | I |
| Select TSC and report path | A | C | R | C | I | I | C |
| Control design and mapping | I | A | R | C | C | R | C |
| Policy adoption | A | C | R | R | C | I | I |
| Access review and offboarding evidence | I | C | R | I | R | C | I |
| SDLC / change evidence | I | A | C | I | I | R | I |
| Vendor management evidence | I | C | R | A | I | I | I |
| Audit request coordination | I | C | A/R | C | C | C | R |

This ownership model is supported by the way public readiness guidance discusses stakeholder interviews, internal coordination, and control owners, even if the exact role titles differ by company. citeturn11view4turn11view2turn5view1

### Tools evaluation

#### Compliance automation platforms

| Tool | Good fit | Cautions |
|---|---|---|
| Vanta | Strong for documentation workflows, readiness checklists, scoping, and centralized evidence collection. citeturn5view1turn31view2turn31view4 | Can encourage checkbox behavior if the control narrative and owner discipline are weak. |
| Drata | Strong evidence depth, control monitoring, and explicit example artifacts for unmonitored controls. citeturn16search9turn5view0 | Still requires real processes; unmapped/manual controls can remain labor-intensive. |
| Secureframe | Broad “all-in-one” framing with policy, training, vendor management, and automation benefits. citeturn16search6turn16search10turn6view0 | Teams can over-index on the tool instead of tailoring scope and controls to the business. |
| Sprinto | Good fit for continuous monitoring and cloud-native startup workflows. citeturn16search7turn29search20 | Public material is more marketing-oriented than audit-method detail; verify control depth against actual scope. |
| Thoropass | Differentiated where the buyer wants platform + guided audit/readiness collaboration in one motion. citeturn17search10turn17search6 | Buyers must clearly separate advisory support from the formal independent audit role in messaging and contracts. |
| OneTrust Certification Automation / Tugboat Logic lineage | Good fit where SOC 2 readiness sits inside broader privacy, governance, vendor-risk, or AI-governance programs. Tugboat Logic was rebranded within OneTrust. citeturn17search3turn17search7turn17search11turn17search0 | Often better for broader GRC/privacy-led buyers than for the leanest first-time startup sprint. |
| Strike Graph | Useful for tailoring a lighter-weight startup path and giving smaller teams a focused compliance workspace. citeturn17search1turn17search8 | Evaluate carefully if the customer also needs mature TPRM/privacy/governance modules. |

#### Operational systems as evidence sources

| Tool category | What it is good for in a SOC 2 readiness service | Main limitation |
|---|---|---|
| Jira / Confluence | Strong for remediation backlog, approvals, change tickets, knowledge base, and audit logs. citeturn18search0turn21search1turn21search13 | Audit-log depth and retention vary by plan; not a purpose-built evidence repository. |
| Linear | Good for lean remediation tracking; supports SAML, SCIM, audit logs, and admin controls. citeturn24view1turn20search6turn20search21 | Security/admin features are concentrated in higher tiers and are less expansive than heavyweight ITSM/GRC tools. |
| GitHub / GitLab | Excellent source for branch protections, PR approvals, and CI evidence. GitHub branch protection is a direct fit for change-control evidence. citeturn15view4 | Needs disciplined repository settings and release traceability to be audit-useful. |
| Google Workspace / Microsoft 365 | Good for policy publishing, training communications, admin and audit logs, and identity-adjacent evidence. citeturn22search3turn18search7turn18search3 | Audit/investigation depth varies by edition and admin role. |
| AWS / Azure / GCP | Primary sources for control evidence on logging, IAM changes, backup configuration, and infrastructure activity. citeturn19search2turn23search3turn19search1 | Raw logs alone are not enough; teams still need scoped control narratives and reviewer sign-off. |
| Okta / Auth0 / Entra ID | Best source for MFA, provisioning/deprovisioning, activity logs, access review campaigns, and identity governance. citeturn22search0turn22search1turn22search2turn20search1turn19search3 | Feature depth varies by product tier and tenant configuration. |
| Slack | Useful for communication evidence, incident coordination channels, and enterprise audit logs. citeturn20search3turn20search7 | Enterprise-grade audit visibility is limited compared with dedicated ITSM or SIEM evidence. |
| Notion | Useful for policy drafting and operational checklists; enterprise offerings include SAML, SCIM, audit-log and admin controls. citeturn23search1turn24view0turn24view2 | Works best as a documentation hub, not as the sole evidence-control system. |

### Suggested pricing and packaging ranges

Public pricing is inconsistent and heavily influenced by scope, company size, tool spend, and whether audit fees are bundled. Still, published signals are good enough to set initial ranges. Secureframe places professional readiness assessments at roughly **$10,000–$17,000**. Vanta notes policy/control/training prep can add another **$10,000** on top of audit cost; total achievement cost can range from **$10,000 to $80,000+**. Drata estimates Type 1 audits commonly around **$7,500–$15,000** for small-to-midsize companies and Type 2 audits **$12,000 to $100,000+**, with total compliance costs often adding **$20,000–$80,000** beyond the audit. Public consultant pricing sources also place ongoing compliance support roughly in the **$2,000–$5,000 per month** range. citeturn8search0turn31view1turn30search12turn30search0turn30search4

A commercial packaging model for this non-CPA service can therefore start here:

| Package | Suggested launch range | Pricing logic |
|---|---|---|
| Readiness Sprint | **$8,000–$20,000** fixed fee | Anchored to public readiness-assessment benchmarks. citeturn8search0turn30search2 |
| Remediation Program | **$20,000–$60,000** project or **$8,000–$20,000/month** for 2–4 months | Anchored to public compliance-prep and consultant/software spend ranges. citeturn30search4turn30search1turn30search12 |
| Audit Support | **$5,000–$20,000** per audit cycle | Positioned below formal audit fees and tied to evidence/request volume. citeturn30search12turn29search16 |
| Continuous Compliance | **$2,000–$6,000/month** | Anchored to public ongoing-compliance guidance and annual maintenance ranges. citeturn30search0turn30search4 |

These are **market-norm estimates, not standards**. They should be presented as starting ranges for small/mid tech firms with moderate scope.

### Staffing and skillset requirements

A service ready to launch credibly should assume at least these roles, whether held by one person or fractional specialists:

| Skillset | Why it is needed |
|---|---|
| Principal readiness lead with SOC 2/GRC fluency | Owns scoping, criteria mapping, customer advisory, and executive communication. |
| Cloud / DevOps / IAM practitioner | Converts control requirements into workable AWS/Azure/GCP, IdP, and SDLC evidence patterns. |
| Program manager / operator | Runs request lists, owner follow-up, evidence calendar, auditor coordination, and status reporting. |
| Policy/documentation specialist | Produces concise policy/procedure sets that match actual practice. |
| HR / vendor-risk / privacy support access | Needed for onboarding/offboarding, training, contracts, vendor due diligence, and Privacy TSC edge cases. |
| AI/data governance specialist for add-on module | Valuable for lineage, warehouse access, RAG, agent workflows, and model-vendor review. |

This staffing model follows directly from the control domains and evidence categories that public guidance surfaces. citeturn11view4turn15view0turn15view3turn14view1turn26view2

### First version versus later maturity

A pragmatic launch sequence is:

| First version | Later maturity |
|---|---|
| Readiness Sprint, controls matrix, evidence inventory, standard policy pack, remediation backlog, audit-support tracker, manual evidence repository support. | Deeper automation integrations, multi-framework mappings, continuous control health dashboard, security questionnaire support, AI/data advisory modules, trust-center/sales enablement reporting. |
| Manual + tool-agnostic by design. | Optimized playbooks for specific platforms like Vanta, Drata, Secureframe, Jira, GitHub, Okta, AWS. |
| Executive summary + engineering remediation plan. | Quarterly board-ready reporting, risk/KPI dashboarding, annual renewal operating model. |

The first version should be intentionally narrow because public guidance repeatedly shows that the main failure mode is not lack of tooling; it is lack of scope clarity, ownership clarity, and evidence discipline. citeturn11view2turn11view4turn31view4turn16search10

## Launch Acceptance Criteria and Prioritized Sources

### Prioritized acceptance criteria and launch-readiness metrics

A launch-ready offering should satisfy the following criteria before it is sold broadly.

#### Critical

- The service has **public-facing language and SOW language** that clearly states it provides readiness/remediation/support, not attestation or certification. citeturn2search2turn11view2turn31view0
- The service has a **repeatable intake workflow** with templates for scope interviews, system inventory, vendor inventory, and TSC selection. citeturn11view2turn11view4turn12view1
- The service can produce a **controls matrix** mapped to selected criteria, with owner, evidence source, and frequency. citeturn5view1turn11view4
- The service includes a **minimum policy/procedure library** covering the commonly requested documents. citeturn6view0
- The service includes a **sample evidence inventory and repository standard** that works for both manual and automated workflows. citeturn5view1turn5view0turn16search10
- The service can support both **Type 1 and Type 2 preparation paths** and explain tradeoffs in buyer language. citeturn11view0turn31view2turn11view4

#### Important

- The service has a **tool-agnostic workflow** plus optional platform-specific playbooks for at least one major automation platform and one fully manual workflow. citeturn16search10turn16search9turn16search6
- The service has a **RACI model** for founder, CTO, security lead, ops, HR, and control owners. citeturn11view4turn5view1
- The service has a **sales-usable progress artifact**: readiness status summary, target report path, and remaining milestones. Buyer-facing trust enablement is a major business driver. citeturn11view1turn7search10
- The service has a documented **auditor-coordination workflow** that preserves independence while reducing customer thrash. citeturn31view2turn11view2

#### Desirable

- The service has an **AI/data advisory add-on** with scope questions, lineage checklist, provider-risk review, and human-approval control patterns. citeturn26view0turn26view2turn26view3turn27search0
- The service can export a **quarterly control-health dashboard** for renewal and customer-security-review workflows. citeturn30search11turn31view4

### Suggested launch metrics

The following metrics are recommended operating targets for proving the service is ready to sell and deliver:

| Metric | Suggested launch target |
|---|---|
| Time from kickoff to scoped readiness report | **10–20 business days** for a standard startup scope |
| Coverage of template library versus core policy set | **At least 12 core templates ready** |
| Controls matrix completeness in first sprint | **100% of scoped controls assigned an owner and evidence source** |
| Evidence inventory completeness | **At least 90% of scoped controls mapped to at least one primary artifact type** |
| Executive-readout deliverability | **One board/leadership summary deck and one engineering backlog export per engagement** |
| Audit-support turnaround SLA | **Respond to auditor request triage within one business day during fieldwork** |
| Tool support | **At least one fully manual workflow plus one supported automation-platform workflow at launch** |

These metrics are recommendations derived from the public phases, evidencing expectations, and recurring customer pain points documented in the sources above. citeturn11view2turn11view4turn5view1turn5view0

### Open questions and limitations

Public sources are strong on **scope, criteria, audit boundaries, timelines, policies, and common evidence**, but weaker on **precise market pricing** for non-CPA boutique readiness services. The pricing section above should therefore be treated as a **market-informed estimate**, not a standard. citeturn8search0turn30search4turn30search12

The AICPA’s detailed Trust Services Criteria text and implementation guidance are partly distributed as downloadable resources and not fully exposed in public HTML. The report therefore relies on the most authoritative publicly accessible summaries from AICPA, major CPA firms, and reputable compliance vendors rather than quoting the full proprietary criteria text. citeturn1view2turn3search2

AI/data-specific controls in this report are intentionally framed as **advisory enhancements**. They are supported by NIST and OWASP AI-security guidance, but they are not a formal new SOC 2 criterion set. citeturn26view0turn26view2turn26view3

### Prioritized sources

The following sources carried the most weight in this analysis:

- **AICPA SOC Suite overview** — defines SOC as services CPAs may provide and anchors the assurance boundary. citeturn2search2turn3search16
- **Schellman readiness assessment guidance** — best public explanation of readiness vs. Type 1/Type 2 and the lack of an auditor opinion in readiness work. citeturn11view2
- **KPMG and PwC SOC 2 pages** — strong on scope, service commitments/system requirements, and mandatory security plus optional criteria. citeturn11view0turn11view1
- **Cherry Bekaert SOC 2 examination timeline** — especially useful for practical readiness deliverables, remediation phases, and Type 2 observation-period realities. citeturn11view4
- **Vanta documentation and checklist pages** — strongest public source on system description contents, controls matrix fields, four-phase implementation path, and Type 1/Type 2 timelines. citeturn5view1turn31view2turn31view4
- **Secureframe policy and requirements pages** — useful public baseline for the minimum policy library and audit boundary messaging. citeturn6view0turn31view0
- **Drata evidence examples** — best public artifact-level source for what auditors commonly request across access, change, vendor, incident, backup, and training controls. citeturn5view0turn13view0turn14view1turn15view0turn15view3turn15view4
- **NIST AI RMF and NIST SP 800-218A** — best primary sources for AI/data-specific advisory enhancements. citeturn26view0turn26view2
- **OWASP GenAI / LLM Top 10** — operationally useful source for prompt injection, sensitive data disclosure, vector weaknesses, supply chain risk, and human approval for high-risk actions. citeturn26view1turn26view3turn28search12turn28search14
- **Official platform docs for Atlassian, cloud providers, identity providers, Slack, Linear, and Notion** — useful for evaluating tool fit as evidence sources rather than compliance products. citeturn18search0turn21search1turn19search1turn19search2turn23search3turn22search0turn22search2turn20search3turn24view1turn24view0