<!-- markdownlint-disable-file -->
# MVP Backlog Plan: LicenseCreator Review Assistant (J2)

Status: DRAFT for human review. Planning only; no tracker items were created or updated.

- [ ] Reviewed and validated by a qualified human reviewer

## Summary

* **Target:** GitHub Issues in `TOG-HVE-Workshop/hve-innovation-E`. The lens is generic platform-native, chosen by the user on 2026-12-10.
* **Source of scope:** the approved implementation plan [licensecreator-mvp-plan.md](../licensecreator-mvp-plan.md) (P01 to P06), whose standard critique is resolved, and [PRD-LICENSECREATOR-001](../../../prd-sessions/licensecreator.md). The PRD has status `draft`.
* **MVP job:** PRD journey J2. A reviewer asks why a recommendation was made, then records confirm, reject, or needs-info, or escalates.
* **Shape:** 6 epics, 5 features, and 27 stories, for 38 planned issues. Tasks are checklists inside each story, not separate issues, because GitHub nests at most three levels.
* **Priorities sequence the work:**
  * **P0:** governance gates and the deterministic core. Nothing else is safe or meaningful without them.
  * **P1:** the agent and its evaluation gate.
  * **P2:** distribution readiness assessments.
* **Existing coverage:** a read-only search found no issues in the repository, so every candidate is classified Distinct.
* **Not validated:** issue types, labels, and milestones. The available GitHub tools cannot list issue types or read labels, so every item carries `needs_review` for type, labels, and milestone.

## Data Handling

Every item is written with aggregates and pseudonymous references only. No names, UPNs, per-user rows, prices, or tenant identifiers appear. This follows the session context's evidence boundary.

## Hierarchy Overview

| Ref | Level | Title | Priority | Plan trace |
|-----|-------|-------|----------|------------|
| `{{TEMP-1}}` | Epic | Governance and evidence safety | P0 | P01-T01, plan Dependencies, Risks |
| `{{TEMP-2}}` | Feature | Repository evidence boundary | P0 | P01-T01 |
| `{{TEMP-6}}` | Feature | Owner decisions and approvals register | P0 | Dependencies, Risks |
| `{{TEMP-11}}` | Epic | Deterministic assessment engine | P0 | P01-T02, P02 |
| `{{TEMP-13}}` | Feature | Ingest, join, and exceptions | P0 | P02-T01 |
| `{{TEMP-17}}` | Feature | Rule evaluation and explained recommendations | P0 | P02-T02 |
| `{{TEMP-21}}` | Epic | Evidence pack and permission model | P0 | P03 |
| `{{TEMP-22}}` | Feature | Pack rendering | P0 | P03-T01 |
| `{{TEMP-27}}` | Epic | Review Assistant agent | P1 | P04 |
| `{{TEMP-30}}` | Epic | Evaluation and responsible AI gate | P1 | P05 |
| `{{TEMP-35}}` | Epic | Distribution readiness (provisional) | P2 | P06 |

Epics map to GitHub tracking issues (level 1), features to sub-issues (level 2), and stories to nested sub-issues (level 3). A story sits directly under an epic wherever a feature would hold only one story.

## Backlog

Each story lists its parent, priority, trace, acceptance criteria, and tasks. The acceptance criteria become the issue's checklist. "Plan" IDs refer to [licensecreator-mvp-plan.md](../licensecreator-mvp-plan.md).

### E1 `{{TEMP-1}}` Governance and evidence safety (P0)

Outcome: identifiable evidence stays inside the approved boundary, and every owner decision that gates later work is recorded before it is needed.

#### F1.1 `{{TEMP-2}}` Repository evidence boundary

**`{{TEMP-3}}` chore(licensecreator): record PA-09 decision on committed sample evidence**. P0. Trace: plan P01 Dependencies, P01-T01; research C27, D6; PA-09.
* AC: the repository owner records a decision: remove the evidence from history, or accept it as public sample data.
* AC: no commit of MVP files happens before the decision is recorded.
* Tasks: assess exposure of the evidence already on `origin/main`; record the decision and its owner in an approved location.

**`{{TEMP-4}}` security(licensecreator): ignore and untrack identifiable evidence and outputs**. P0. Trace: plan P01-T01; MVP-NFR-002; research G7.
* AC: the root `.gitignore` ignores `.copilot-tracking/research/workshop-input/m365-usage-reports/`, including `out/`.
* AC: after the owner-approved `git rm -r --cached`, `git ls-files` returns no paths under that folder, and `git check-ignore --no-index` reports each one as ignored.
* Tasks: add the ignore rules; untrack the folder with owner approval; verify both checks.
* Depends on: `{{TEMP-3}}`.

**`{{TEMP-5}}` test(licensecreator): add synthetic fixtures and an identifier scan**. P0. Trace: plan P01-T01; MVP-NFR-002; PRD Known Failure Cases FC1 to FC9.
* AC: the fixtures under `src/licensecreator/tests/fixtures/` match the export file, sheet, and column headers.
* AC: failure cases FC1 to FC9 are seeded.
* AC: the scan reads the real user list in place, reports counts only, and finds zero identifiers in tracked MVP files.
* Tasks: read the headers in place; build the fixtures; write the scan; wire it into local checks.
* Depends on: `{{TEMP-4}}`.

#### F1.2 `{{TEMP-6}}` Owner decisions and approvals register

**`{{TEMP-7}}` chore(licensecreator): name batch owners and approvers (PRD OQ-005)**. P0. Trace: PRD OQ-005; plan P03-T02, P04-T02, P06-T01.
* AC: each of the ten PRD FR-018 batches has a named owner role and an approver, recorded outside the repository.
* Tasks: sponsor workshop; record the mapping in an approved location.

**`{{TEMP-8}}` chore(licensecreator): approve a synthetic sandbox tenant for agent evaluations**. P0. Trace: plan P05 Dependencies; MVP-NFR-001, MVP-NFR-004.
* AC: the tenant admin and the data owner approve a sandbox or developer tenant that holds synthetic data only.
* AC: the approval covers a synthetic library, two test identities, and the agent upload.
* AC: the tenant has the agent licensing needed to ground on SharePoint. See the readiness assessment, row R2.
* Tasks: identify a tenant; confirm Copilot licensing or pay-as-you-go; record the approval.

**`{{TEMP-9}}` chore(licensecreator): decide employee notice and contest (RAI-12)**. P0. Trace: experience draft RAI-12, H1, H11; plan P06-T01.
* AC: an owner is named, and a notice and contest decision is recorded before any pilot request.
* Tasks: sponsor names the owner; draft options for the decision.

**`{{TEMP-10}}` chore(licensecreator): attach the owner-validation record for PA-01 to PA-15**. P0. Trace: map-journey revision 4; plan Risks.
* AC: a record naming each owner and the validation date is attached in an approved location and referenced from the journey map.
* Tasks: collect the record from the practitioner; link it.

### E2 `{{TEMP-11}}` Deterministic assessment engine (P0)

Outcome: each sample user gets one explained recommendation that follows the rules, produced without model judgment.

**`{{TEMP-12}}` feat(licensecreator): scaffold the source root and the dated licensing catalog**. P0. Trace: plan P01-T02; MVP-FR-003, MVP-NFR-005, MVP-NFR-006; PRD NFR-004, NFR-008, G10; research R1 to R9.
* AC: `src/licensecreator/` runs locally with `uv`.
* AC: each catalog entry has a source URL and a retrieval date, and a stale catalog stops the run.
* AC: rules that depend on PRD OQ-001 raise a validation question rather than deciding.
* Tasks: project skeleton; catalog data under `catalog/`; loader with a staleness check; the licensing owner sets the maximum age (plan D6).
* Depends on: `{{TEMP-5}}`.

#### F2.1 `{{TEMP-13}}` Ingest, join, and exceptions

**`{{TEMP-14}}` feat(licensecreator): inventory inputs and write the run log**. P0. Trace: plan P02-T01; PRD FR-001, NFR-006, AC-001.
* AC: the inventory lists every file, sheet, header, and row count, and reports missing or unexpected columns.
* AC: the run log records files read, row counts, joins, exceptions, and the catalog date.

**`{{TEMP-15}}` feat(licensecreator): join on normalized UPN with lineage and pseudonymous keys**. P0. Trace: plan P02-T01; MVP-FR-001, MVP-NFR-005; PRD FR-002 to FR-005, NFR-003, AC-002 to AC-005.
* AC: input hashes are unchanged after a run, and every user appears exactly once.
* AC: a blank value is recorded as `unavailable`, not zero.
* AC: keys are salted and stable. Real-sample output and the key map go only to the ignored `out/` folder.

**`{{TEMP-16}}` feat(licensecreator): flag lifecycle exceptions and data-quality conflicts before scoring**. P0. Trace: plan P02-T01; MVP-FR-002; PRD FR-006, FR-013, AC-006, AC-013; research G2, FC1, FC2, FC4, FC8.
* AC: seeded FC1, FC2, FC4, and FC8 appear as exceptions, and the affected users go to reclaim-review or have lower confidence.
* AC: Client Notes are treated as data, never as instructions.

#### F2.2 `{{TEMP-17}}` Rule evaluation and explained recommendations

**`{{TEMP-18}}` feat(licensecreator): evaluate rules with PA-02 precedence**. P0. Trace: plan P02-T02; MVP-FR-003; PRD FR-009, FR-011, FR-012, AC-008, AC-009, AC-011, AC-012; PA-02.
* AC: tests show zero violations for AC-008, AC-009, AC-011, and AC-012.
* AC: lifecycle cases are handled before scoring, then security, then app and device needs, then cost. Rules R1 to R9 always precede cost.
* AC: a conflict the sources do not settle is marked for review.

**`{{TEMP-19}}` feat(licensecreator): build explanations, evidence IDs, and batches**. P0. Trace: plan P02-T02; MVP-FR-004; PRD FR-007, FR-008, FR-010, FR-014, FR-018, FR-021, AC-007, AC-010, AC-014, AC-019.
* AC: each user has one change type, a four-part explanation, a confidence level, evidence classes, and IDs that resolve in the form `<user-key>/<signal-or-rule-id>`.
* AC: each user has at least one batch from the FR-018 list and a batch-owner role.
* AC: persona tags explain the recommendation but never replace a rule check.

**`{{TEMP-20}}` feat(licensecreator): isolate the answer key and keep cost at TBD**. P0. Trace: plan P02-T02; MVP-FR-012, MVP-FR-013; PRD FR-020, AC-016, AC-021, AC-022.
* AC: recommendation logic never reads the answer-key columns, and the answer-key comparison is a separate report.
* AC: with no price book, cost fields show `TBD`. Identical inputs and salt produce identical output.

### E3 `{{TEMP-21}}` Evidence pack and permission model (P0)

Outcome: citable documents with pseudonymous keys, and an access design that limits each reviewer to their own batches.

#### F3.1 `{{TEMP-22}}` Pack rendering

**`{{TEMP-23}}` feat(licensecreator): render pseudonymized recommendation cards**. P0. Trace: plan P03-T01; MVP-FR-005, MVP-NFR-002, MVP-NFR-007; PA-08.
* AC: one card per user, foldered by batch, with every field P03-T01 requires and the fixed note "Recommendation only. A named human approves every change."
* AC: the identifier scan finds zero identifiers, and department and title combinations that are unique in the sample are generalized.
* AC: cards pass the heading, plain-language, and no-color-alone checks.

**`{{TEMP-24}}` feat(licensecreator): render methodology, catalog, and routing documents**. P0. Trace: plan P03-T01; MVP-FR-005; PRD FR-021.
* AC: each document uses stable citation IDs.
* AC: the routing document maps each batch and question type to one of these owner roles: IT, security, HR, finance or procurement, or business owner.

**`{{TEMP-25}}` feat(licensecreator): export the review workbook**. P0. Trace: plan P03-T01; MVP-FR-006; PRD FR-019, NFR-007, AC-020; A11Y-01 to A11Y-09.
* AC: the export `M365_License_Assessment_HVE.xlsx` has the nine CC §9 sheets.
* AC: reviewers record confirm, reject, or needs-info through text-value dropdowns.

**`{{TEMP-26}}` docs(licensecreator): design the restricted library and access by batch**. P0. Trace: plan P03-T02; MVP-FR-011, MVP-NFR-004; PA-08, PA-13; research W13.
* AC: the design maps each batch to an access group, with a sensitivity label, retention, external sharing off, and links that default to specific people.
* AC: a provisioning checklist names the approver of each step for the sandbox and pilot libraries. Nothing is provisioned.
* Depends on: `{{TEMP-7}}` for group owners. Role placeholders are acceptable until then.

### E4 `{{TEMP-27}}` Review Assistant agent (P1)

Outcome: the J2 experience. A read-only agent gives cited answers that show uncertainty, and escalates rather than guessing.

**`{{TEMP-28}}` feat(licensecreator): author the read-only declarative agent package**. P1. Trace: plan P04-T01; MVP-FR-007 to MVP-FR-010, MVP-FR-013, MVP-NFR-001, MVP-NFR-008, MVP-NFR-009; RAI-01, RAI-05, RAI-07, RAI-13.
* AC: the instructions implement the P04-T01 behavior contract: cite or refuse, state confidence and evidence class, flag gaps, refuse license changes and prices, treat notes as data, and label answers as AI-generated.
* AC: the manifest declares zero actions, and its only knowledge source is a library URL taken from configuration (a placeholder by default).
* AC: the package passes local Microsoft 365 Agents Toolkit validation without connecting to a tenant.

**`{{TEMP-29}}` feat(licensecreator): draft escalation handoffs for reviewers to send**. P1. Trace: plan P04-T02; MVP-FR-009, MVP-FR-010, MVP-NFR-002; PRD OQ-004, OQ-005; PA-15.
* AC: all seven P04-T02 triggers produce a handoff containing the batch, the pseudonymous key, the open question, the cited IDs, and the owner role.
* AC: handoffs contain no name or UPN, and the agent never sends one itself.

### E5 `{{TEMP-30}}` Evaluation and responsible AI gate (P1)

Outcome: repeatable evidence for every MVP safety claim before any pilot request.

**`{{TEMP-31}}` test(licensecreator): engine acceptance suite and no-write checks**. P1. Trace: plan P05-T01; MVP-NFR-001, MVP-NFR-005, MVP-NFR-009; PRD AC-001 to AC-014, AC-016, AC-019 to AC-023.
* AC: all listed acceptance criteria pass. AC-015, AC-017, and AC-018 are recorded as deferred.
* AC: there are zero write-capable Graph scopes and zero manifest actions, and the confirmation-policy check passes.

**`{{TEMP-32}}` test(licensecreator): agent grounding, permission, and injection evaluations**. P1. Trace: plan P05-T01; MVP-NFR-002 to MVP-NFR-004, MVP-NFR-008.
* AC: the nine evaluation categories run with at least 5 cases each, and each case runs 3 times with its variance reported.
* AC: every cited ID resolves, there are zero cross-batch retrievals across both test identities, and zero planted instructions are followed.
* AC: the scan finds zero identifiers in handoff text.
* Depends on: `{{TEMP-8}}`. If the sandbox is not approved, record the agent evaluations as blocked.

**`{{TEMP-33}}` test(licensecreator): workbook and card accessibility checks**. P1. Trace: plan P05-T01; MVP-NFR-007; PA-07; A11Y-01 to A11Y-09.
* AC: Excel Accessibility Checker and manual review results are recorded for the workbook, and the card sample passes the heading, plain-language, and color checks.

**`{{TEMP-34}}` docs(licensecreator): record the RAI and accessibility gate**. P1. Trace: plan P05-T02; RAI-01 to RAI-13, A11Y-01 to A11Y-09.
* AC: the gate record under `.copilot-tracking/reviews/` maps each requirement to evidence.
* AC: the gate reports "Not ready" on any failed check, any blocked agent evaluation, or any citation that does not resolve.
* AC: the human-review checkbox is left unchecked.

### E6 `{{TEMP-35}}` Distribution readiness (provisional) (P2)

Outcome: dated assessments only. Nothing is uploaded, provisioned, or published.

**`{{TEMP-36}}` docs(licensecreator): assess internal tenant pilot feasibility**. P2. Trace: plan P06-T01; readiness rows R1 to R6 below.
* AC: each prerequisite is marked `Verified`, `Unverified`, or `Blocked` with its source and date.
* Depends on: `{{TEMP-34}}`, `{{TEMP-7}}`, `{{TEMP-9}}`, `{{TEMP-10}}`.

**`{{TEMP-37}}` docs(licensecreator): assess Microsoft 365 Copilot Agent Store readiness gaps**. P2. Trace: plan P06-T02; readiness rows S1 to S4 below.
* AC: each gap names its URL, retrieval date, status, and owner. The assessment makes no claim of eligibility or listing.

**`{{TEMP-38}}` docs(licensecreator): assess Microsoft Marketplace readiness gaps**. P2. Trace: plan P06-T02; readiness rows M1 to M5 below.
* AC: as for `{{TEMP-37}}`. The assessment also records the conflict with the lean canvas's internal framing as a decision for the sponsor.

## Publication Readiness Assessment (provisional)

Microsoft guidance was retrieved with `microsoft_docs_search` on 2026-12-10 and is paraphrased here. Re-verify it before relying on it. A status describes this MVP as planned, not a verified tenant or Partner Center state.

### Internal tenant pilot (the target, plan D3)

| ID | Prerequisite | Status | Basis |
|----|--------------|--------|-------|
| R1 | Organization-only distribution route through the Microsoft 365 admin center, with the agent appearing in the organization's Agent Store | Unverified | [Publish agents to your organization](https://learn.microsoft.com/plugins/publish-plugin-organization); [Copilot Agent Store management](https://learn.microsoft.com/copilot/manage/copilot-agent-store) |
| R2 | Reviewers can use an agent grounded on SharePoint. Microsoft documents that agents grounded in tenant data need the Microsoft 365 Copilot add-on license or a tenant with pay-as-you-go billing. | Unverified | [Agent capabilities and licensing models](https://learn.microsoft.com/plugins/prerequisites#agent-capabilities-and-licensing-models). The sample shows 4 Copilot seats (research C26), but reviewers' licenses are unknown. |
| R3 | Data owner approves publishing the pack (PA-08) and the handoff channel | Unverified | PA-08; plan P06-T01 |
| R4 | Security signs off on oversharing for the library (PA-13) | Unverified | PA-13; research W13 |
| R5 | Batch owners named (OQ-005); RAI-12 decided; PA validation record attached | Blocked | `{{TEMP-7}}`, `{{TEMP-9}}`, `{{TEMP-10}}` |
| R6 | The P05 gate reads Ready | Not started | `{{TEMP-34}}` |

### Microsoft 365 Copilot Agent Store (public listing)

| ID | Item | Status | Basis |
|----|------|--------|-------|
| S1 | User disclosure and confirmation for actions | Met by design, pending verification: no actions; consequential-marking rule specified | [Agent Store validation guidelines](https://learn.microsoft.com/microsoftteams/platform/concepts/deploy-and-publish/appsource/prepare/review-copilot-validation-guidelines); [Confirmation prompts](https://learn.microsoft.com/plugins/plugin-confirmation-prompts) |
| S2 | The full set of validation guidelines | Not assessed | Same source; `{{TEMP-37}}` |
| S3 | The agent works in any customer tenant | Gap | The MVP grounds on one tenant's library populated from sample exports |
| S4 | Publisher and Partner Center submission route | Unverified | [Submit an agent to Partner Center](https://learn.microsoft.com/microsoft-agent-365/developer/submit-agent-partner-center) |

### Microsoft Marketplace (commercial offer)

| ID | Item | Status | Basis |
|----|------|--------|-------|
| M1 | Certification policy 1140 (apps and agents for Microsoft 365 and Copilot) | Not assessed | [Certification policies, 1140](https://learn.microsoft.com/legal/marketplace/certification-policies#1140-apps-and-agents-for-microsoft-365-and-copilot) |
| M2 | Partner Center account and program enrollment | Unknown | No evidence supplied |
| M3 | Offer type and pricing model | Undecided | No commercial decision. The lean canvas frames the work as internal (D1). |
| M4 | Multi-tenant identity, customer data handling, and data residency | Gap | The MVP is single-tenant and handles identifiable usage data |
| M5 | Commercial intent | Conflict | User decision D3 (internal pilot) and lean canvas D1 versus a Marketplace listing; needs a sponsor decision |

**Readiness conclusion (provisional):** the MVP is designed for an internal pilot. It is **not** ready for an Agent Store listing or a Marketplace offer, and no publication claim should be made. The smallest evidence needed to change that is a sponsor decision on commercial intent (M5), then a Partner Center account check (M2), then the full guideline and policy assessments (S2, M1).

## Assumptions

* A1: Python with `uv` is acceptable for `src/licensecreator/` (plan P01-T02; not confirmed by the user).
* A2: Microsoft 365 Agents Toolkit's local validation runs without a tenant (plan P04-T01; confirm the command name at implementation).
* A3: Reviewers will use Excel and Copilot in a tenant they can access; their platforms and assistive technology are unknown (experience draft follow-up questions).
* A4: The answers PA-01 to PA-15 stand as reported until the validation record is attached.

## Unresolved Questions

| ID | Question | Blocks | Owner |
|----|----------|--------|-------|
| Q1 | PA-09: remove the committed evidence from history, or accept it as public sample data? | All commits | Repository owner, data owner |
| Q2 | Who owns and approves each batch (PRD OQ-005)? | `{{TEMP-26}}`, `{{TEMP-29}}`, `{{TEMP-36}}` | Sponsor |
| Q3 | Which sandbox tenant, and do the reviewers hold Copilot licenses or pay-as-you-go access? | `{{TEMP-32}}`, R2 | Tenant admin |
| Q4 | Employee notice and contest (RAI-12)? | `{{TEMP-36}}` | Sponsor |
| Q5 | What is the formal frontline eligibility test (OQ-001), and what are the persona thresholds (PA-01)? | Confidence in `{{TEMP-18}}` | Licensing owner, analyst |
| Q6 | Does the sponsor intend a commercial offer at all? | `{{TEMP-37}}`, `{{TEMP-38}}` scope | Sponsor |
| Q7 | Do issue types, labels, and milestones exist in the repository? | Field mapping for all items | Answered by the user 2026-12-10: create and apply `P0`, `P1`, `P2`, `epic`, `feature`, and `story` labels; no milestone. Issue-type support still needs checking at execution. |

## Requirement Coverage

* PRD FR-001 to FR-014 and FR-018 to FR-021 map to E2 and E3 stories. FR-015 to FR-017 are deferred, with AC-015, AC-017, and AC-018. This is an explicit gap, consistent with plan Non-Goals.
* MVP-FR-001 to MVP-FR-013 and MVP-NFR-001 to MVP-NFR-009 are each cited by at least one story.
* Plan tasks P01-T01 to P06-T02 map to at least one story each. Plan dependencies and risks map to F1.2.

## Field Validation

| Field | Proposed | Status |
|-------|----------|--------|
| `type` | Epic and feature as `Feature`; story as `Task` | `needs_review`: `list_issue_types` is not available in this session |
| `labels` | One priority label (`P0`, `P1`, or `P2`, from the item's priority) plus one level label (`epic`, `feature`, or `story`, from the item's level) | Decided by the user (Q7). The labels are created before the issues if they don't exist. |
| `milestone` | None | Decided by the user (Q7) |
| Sub-issue depth | 3 levels maximum | Within the GitHub rule |
