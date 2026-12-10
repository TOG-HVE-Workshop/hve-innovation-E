<!-- markdownlint-disable-file -->
# Security Plan: LicenseCreator MVP

Status: DRAFT, Phase 1 (Scoping) awaiting confirmation. AI-assisted; requires qualified security review.

- [ ] Reviewed and validated by a qualified human reviewer

* Entry mode: `from-prd`
* State: [state.json](state.json)
* Solution draft under review: [licensecreator-mvp-architecture-design.md](../../plans/2026-12-10/licensecreator-mvp-architecture-design.md)
* Implementation plan: [licensecreator-mvp-plan.md](../../plans/2026-12-10/licensecreator-mvp-plan.md)
* Data handling: aggregates and pseudonymous references only, per the session context's evidence boundary.

## Phase 1: Scoping (pending confirmation)

### System Summary

* A local Python engine reads identifiable Microsoft 365 usage exports and a client user list in place. It produces recommendations without changing anything and writes the key map and identifiable outputs to an ignored `out/` folder.
* A pseudonymized evidence pack is published by a human to a restricted SharePoint Online library, with access by batch through Entra ID groups. A read-only Microsoft 365 Copilot declarative agent grounds only on that library.
* There is no Azure, no tenant write path, and no agent actions (plan D1, D4).

### Technology and Deployment

* Tech stack: Python with `uv`, SharePoint Online, Microsoft 365 Copilot declarative agent (Agents Toolkit), Entra ID groups, Purview labels and retention, and an Excel workbook.
* Deployment model: hybrid. A local analyst workstation or Codespaces, plus the Microsoft 365 SaaS tenant. A sandbox tenant is used for P05.
* Highest data classification: confidential personal data in the evidence location. Pseudonymized but potentially re-identifiable data in Microsoft 365.
* Compliance context: the session evidence boundary, PA-08 restricted storage, and Agent Store validation guidelines (provisional). **No regulatory regime is identified.** This is an open question.

### AI/ML Component Detection

* `raiEnabled`: true
* `raiScope`: delegated (a retrieval-grounded agent)
* `raiTier`: standard
* Components: an LLM agent (Copilot declarative agent) and RAG retrieval (SharePoint knowledge source).
* A dedicated RAI Planner assessment (`from-security-plan`) is recommended after security planning completes.

### Proposed Operational Buckets, Mapped to Plan Phases

| Bucket | Components | Plan phases | Preliminary security surface (to analyze in Phases 2 to 4) |
|--------|------------|-------------|------------------------------------------------------------|
| data | Evidence exports, key map and salt, `out/` folder, pseudonymized pack, workbook | P01, P02, P03 | Evidence already in git history (PA-09); re-identification; salt custody; identifier leakage into the pack and handoffs |
| build | `src/licensecreator/` code, dependencies, fixtures, catalog data, agent package | P01, P02, P04 | Dependency and supply chain integrity; catalog tampering or staleness; identifiers in fixtures and commits |
| web/UI/reporting | Review Assistant agent, cards, workbook, escalation handoffs | P03, P04, P05 | Prompt injection through notes; ungrounded or fabricated citations; automation bias; handoff leakage |
| identity/auth | Entra ID batch groups, reviewer identities, test identities, admin approvals | P03, P05, P06 | Over-broad group membership; folder versus library isolation (AQ1); sandbox test identities |
| infrastructure | SharePoint library and site configuration, sandbox tenant, sensitivity labels | P03, P05, P06 | Oversharing (PA-13); sharing links; label and retention coverage; sandbox and production separation |
| devops/platform-ops | Manual pack upload, agent install and admin approval, pilot runbook | P05, P06 | Uncontrolled republishing; no change control on agent instructions; offboarding reviewers |
| messaging | None (no queues or eventing) | none | Not applicable. Escalation handoffs are sent by the reviewer through an unspecified channel, tracked under web/UI. |

Cross-cutting governance and security overlay: owner decisions PA-09, OQ-005, RAI-12, and the attachment of the PA validation record.

### Open Scoping Questions

* ❓ Q1: In your own words, what would be the worst outcome if this pilot were compromised or misused?
* ❓ Q2: Does the bucket list above match how you see the system? Is anything missing, such as a channel for sending handoffs?
* ❓ Q3: Do any regulatory or contractual privacy obligations apply to employee usage data in this engagement?
* ❓ Q4: Output location: `.copilot-tracking/security-plans/` is not among the session context's approved roots. Approve it, or name another root?
