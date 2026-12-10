---
prd_id: "PRD-LICENSECREATOR-001"
title: "LicenseCreator: M365 User-to-License Assessment (Sample PoC)"
status: "draft"
version: "0.1.0"
owners: ["TBD (workshop product owner)"]
reviewers: ["TBD (qualified human reviewer)"]
created_date: "2026-12-10"
last_updated: "2026-12-10"
product_goal_ids: ["GOAL-001", "GOAL-002", "GOAL-003", "GOAL-004", "GOAL-005"]
product_goal_smart_status: "deferred"
fr_to_ac_coverage_threshold_pct: 80.0
fr_to_goal_coverage_threshold_pct: 100.0
diagram_format: "mermaid"
lineage:
  supersedes: []
  superseded_by: []
source_brd_id: null
requirement_id_prefixes:
  fr: "FR"
  ac: "AC"
  nfr: "NFR"
  con: "CON"
  goal: "GOAL"
license: "CC-BY 4.0 (Microsoft HVE-Core)"
---

<!-- markdownlint-disable-file -->
# LicenseCreator: M365 User-to-License Assessment (Sample PoC)

> **PRD-LICENSECREATOR-001** | Status: DRAFT for human review | Version: 0.1.0 | Last Updated: 2026-12-10

- [ ] Reviewed and validated by a qualified human reviewer

**Label key:** **[Fact]** cited evidence. **[Decision]** confirmed choice (DD-###). **[Assumption]** plausible, unverified (A-###). **[Open]** unresolved question (OQ-###). The PRD contains no names, UPNs, or per-user rows; counts are aggregates.

**Evidence keys:**

| Key | Source |
|-----|--------|
| SC | .copilot-tracking/research/2026-12-10/LicenseCreator-session-context.md |
| CC §n | .copilot-tracking/research/workshop-input/m365-usage-reports/Full Client Context.md, section n |
| UC | .copilot-tracking/research/workshop-input/m365-usage-reports/use case context.txt |
| C#, W#, R#, FC#, G# | .copilot-tracking/research/2026-12-10/licensecreator-context-discovery-research.md (C15 to C28, W7 to W15, R1 to R9, FC1 to FC8, G1 to G10) and licensecreator-lean-canvas-research.md (C1 to C14, W1 to W6) |

## Executive Summary

LicenseCreator is a local proof of concept that maps each of the 35 sample users to the lowest-cost *valid* Microsoft 365 base license and add-ons. It combines observed usage, role and requirement flags, lifecycle status, and dated Microsoft licensing rules, and exports an explainable assessment workbook for human review (CC §1, §3, §9; UC). [Fact]

The problem is that licenses were assigned by history, job category, or request rather than validated against need (CC §2). In the sample, 35 users hold 19 license combinations (C3). Usage alone misleads in at least eight documented cases, and six requirement-to-license gaps exist (FC1 to FC8, C21 to C25). [Fact]

The MVP covers the 35-user sample only and never changes live tenant assignments (DD-001, DD-005). Savings stay `TBD` until a verified price book is supplied (CC §3.7, DD-006). The primary success measure is 35 of 35 users with an evidence-backed, rule-compliant recommendation and zero rule violations (GOAL-001, GOAL-002).

## Product Context

* [Fact] Objective: per-user license fit, security and compliance add-ons, and Copilot readiness (UC; CC §1).
* [Fact] Inputs: six admin center usage reports (30-day period, refresh 2026-11-30), a client user list with requirement flags and notes, and use case text (CC §4; C28).
* [Fact] The dataset is a sample scenario; the `Client Input Answers` sheet contains expected-outcome columns (C13, C15; CC §4, §8).
* [Fact] Microsoft already offers a Copilot readiness report with a "suggested candidate" flag (W14). LicenseCreator adds role, rules, and governance context rather than duplicating it.
* [Fact] Core principle: business requirements override raw activity; entitlement fit before price (CC §5.1, §5.2).

## Users and Personas

| Persona | Type | Jobs to be done | Pain points | Success outcome | Evidence |
|---------|------|-----------------|-------------|-----------------|----------|
| License assessment analyst (runs the PoC) | Primary user | Ingest exports, run the assessment, explain and defend each recommendation | Manual joins across reports; usage misleads | Reproducible workbook with traceable reasons | CC §1, §6; [Assumption A-001: role title] |
| Client reviewers: IT, security, HR, finance or procurement, business owners | Secondary users | Review batches, confirm or reject changes, answer validation questions | Unclear rationale; hidden assumptions | Decisions grouped by batch with explicit questions | CC §6E, §11 Q6 |
| Executive sponsor | Consumer | Understand counts, change types, and cost impact | No defensible numbers | Executive summary with known and TBD costs | CC §9 |
| Affected employees (35 sample users) | Subjects, not users | Keep the capabilities their work needs | Losing required access from a usage-only downgrade | No required capability removed without review | C14, Finding 8, FC1 to FC7 |

Affected employee segments (overlapping, aggregate counts) [Fact]: executives 3, highly sensitive data 4, privileged admin 1, frontline-eligible 4, device or identity management 14, browser-first 10, other collaboration tools 3, lifecycle exceptions 2, no flagged requirement 16 (C14, C16, C18 to C24).

## User Journeys

**J1: Run an assessment (analyst).** Place exports in the approved folder, run the tool, review the data-quality report, review recommendations, export the workbook (CC §6A to §6E).

**J2: Review a decision batch (client reviewer).** Open a batch (for example, frontline or mailbox capacity), read per-user reasons and validation questions, record confirm, reject, or needs-info (CC §6E).

**J3: Triage exceptions (analyst with client IT or HR).** Resolve conflicts such as activity after deletion or note-versus-report contradictions before recommendations are trusted (CC §8; C17, C18).

**J4: Assess Copilot readiness (analyst with security owner).** Review eligibility, engagement signals, and data-governance prerequisites; mark candidates for validation, not assignment (CC §3.8; W13, W14).

```mermaid
flowchart LR
  A[Discover and validate inputs] --> B[Normalize and join on UPN]
  B --> C[Data-quality checks]
  C --> D[Per-user requirement profile]
  D --> E[Persona tags]
  E --> F[Eliminate ineligible options via dated catalog]
  F --> G[Select lowest-cost valid option or TBD cost]
  G --> H[Explain, assign confidence, raise questions]
  H --> I[Group into review batches]
  I --> J[Export workbook for human review]
```

## Scope

**In scope (MVP)** [Decision DD-001]

* Ingest the supplied sample files only, as found (CC §4).
* Per-user requirements, personas, license options, change type, explanations, confidence, and validation questions (CC §3).
* Data-quality and exception reporting (CC §8).
* Copilot readiness assessment as a separate output (CC §3.8).
* Cost comparison when a price book is supplied; otherwise `TBD` (CC §3.7).
* Workbook export and executive summary (CC §9).

**Out of scope**

* Any write to a live tenant: license assignment, removal, or deprovisioning (CC §6E; G1). [Decision DD-005]
* Full-tenant scale and organization-wide savings claims (CC §8, §11 Q7). [Decision DD-001]
* Inventing prices, usage, requirements, or Copilot consumption (CC §5.10).
* Verifying that Intune, Entra, Defender, or Purview policies are configured; licensing is not configuration (CC §5.5).
* Using expected-answer columns as recommendation inputs (CC §8; D4). [Decision DD-003]

## Design Decisions

| ID | Decision | Source |
|----|----------|--------|
| DD-001 | MVP is a local PoC on the 35-user sample; full-tenant scale deferred | User, 2026-12-10; CC §11 Q7 |
| DD-002 | No BRD; business source is Full Client Context.md plus context-discovery research | User, 2026-12-10 |
| DD-003 | Expected-answer columns (expected licence, expected change, scenario tests) are excluded from recommendation logic and allowed only in a separate test comparison | CC §8, §10; D4 |
| DD-004 | Client Notes are used as client-stated evidence | User D5, 2026-12-10 |
| DD-005 | Output is recommendations only; no tenant changes | CC §6E; G1 |
| DD-006 | Cost and savings computed only from an explicit price book; otherwise `TBD`, never zero | CC §3.7 |
| DD-007 | `Full Client Context.md` accepted as an approved workshop input | User, 2026-12-10 |

## Product Goals

| ID | Goal | Priority | KPI | Source |
|----|------|----------|-----|--------|
| GOAL-001 | By the end of the HVE session, produce a defensible recommendation for all 35 sample users with explanation, confidence, evidence, and validation questions | MUST | 35 of 35 users, each with at least one evidence reference | CC §3, §12 |
| GOAL-002 | Produce no recommendation that violates a capacity, eligibility, prerequisite, or required-capability rule | MUST | 0 violations in acceptance tests | CC §5, §10; R1 to R9 |
| GOAL-003 | Surface every data-quality issue and uncertain decision for client confirmation | MUST | All seeded known issues flagged (FC2, FC4, FC8) | CC §3.6, §8 |
| GOAL-004 | Report financial impact only from a verified price book | MUST | 0 fabricated cost figures | CC §3.7 |
| GOAL-005 | Provide a separate Copilot readiness view that does not equate activity with ROI | SHOULD | Readiness sheet present with confidence and prerequisites per assessed user | CC §3.8 |

SMART status: deferred to Validate.

## Functional Requirements

| ID | Requirement | Actor | Goals | Source |
|----|-------------|-------|-------|--------|
| FR-001 | The system shall enumerate input files, sheets, headers, row counts, and UPN coverage, and report any missing or unexpected file or column | Analyst | GOAL-001, GOAL-003 | CC §4, §6A |
| FR-002 | The system shall read inputs without modifying them and record lineage (file, sheet, row, refresh date, report period) for each value used | System | GOAL-001 | CC §3.2 |
| FR-003 | The system shall join users on normalized UPN and use display name only as a flagged fallback | System | GOAL-001, GOAL-003 | CC §3.1, §6A |
| FR-004 | The system shall parse `Assigned Products` into a base plan and add-ons and retain the raw string | System | GOAL-001 | CC §6A |
| FR-005 | The system shall distinguish False, blank, unavailable, and zero, and shall not treat a missing activity date as zero activity | System | GOAL-002, GOAL-003 | CC §6A |
| FR-006 | The system shall flag data-quality conflicts, including activity after deletion and contradictions between client notes and reports | System | GOAL-003 | CC §6A, §8; C17, C18 |
| FR-007 | The system shall build a per-user requirement profile and tag each signal as Observed, Client-stated, Inferred, or Unknown | System | GOAL-001 | CC §6B |
| FR-008 | The system shall assign a primary persona and optional tags, and personas shall not replace individual rule checks | System | GOAL-001 | CC §6C |
| FR-009 | The system shall eliminate license options that fail eligibility, capacity, or prerequisite rules from a dated license catalog before comparing cost | System | GOAL-002 | CC §5.2, §5.7, §6D; R1 to R9 |
| FR-010 | The system shall assign one change type per user: retain, upgrade, downgrade, switch variant, consolidate add-ons, or reclaim-review | System | GOAL-001 | CC §3.5 |
| FR-011 | The system shall route privileged-role and sensitive-data users to a controls-based review instead of an automatic tier upgrade | System | GOAL-002 | CC §5.4; G5; C23, C24 |
| FR-012 | The system shall retain Visio, Project, Power BI, Teams Phone, and Copilot add-ons unless removal is validated, and flag them for review | System | GOAL-002 | CC §5.8, §7 |
| FR-013 | The system shall place deleted, resigned, dormant, and on-leave users in reclaim-review with HR, retention, and legal-hold questions | System | GOAL-002, GOAL-003 | CC §5.9; FC1, FC2 |
| FR-014 | The system shall explain each recommendation: why the capability set is needed, why the SKU fits, why it beats the current assignment, and what could invalidate it, with confidence and at least one evidence reference | System | GOAL-001 | CC §9, §10 |
| FR-015 | The system shall show an alternative and its trade-off when two valid options are close | System | GOAL-001 | CC §6D.8 |
| FR-016 | The system shall compute current and proposed cost only from a price book with currency, region, billing term, effective date, and tax assumptions, and shall show `TBD` otherwise | System | GOAL-004 | CC §3.7 |
| FR-017 | The system shall produce a Copilot readiness assessment with eligibility, engagement signals, governance prerequisites, confidence, and next validation, without removing an assigned Copilot license | System | GOAL-005 | CC §3.8, §7; W1, W3, W13, W14 |
| FR-018 | The system shall group recommendations into review batches: retain, web-only, desktop or managed-device, Teams packaging, frontline, mailbox capacity, security and compliance, specialty add-ons, Copilot, reclaim | System | GOAL-001 | CC §6E |
| FR-019 | The system shall export `M365_License_Assessment_HVE.xlsx` with the nine sheets in CC §9 | Analyst | GOAL-001 | CC §9 |
| FR-020 | The system shall produce a separate answer-key comparison report that is isolated from recommendation inputs | Analyst | GOAL-002 | CC §8, §10; DD-003 |
| FR-021 | The system shall record methodology: rule precedence, evidence hierarchy, catalog date, version, run date, and assumptions | System | GOAL-001 | CC §9 |

## Non-Functional Requirements

| ID | Category | Requirement | Source |
|----|----------|-------------|--------|
| NFR-001 | Security | The PoC shall perform no write operation against any Microsoft 365 tenant | CC §6E; G1 |
| NFR-002 | Privacy | Identifiable data (names, UPNs, per-user rows) shall stay in the approved evidence location and output location and shall not be written to tracking artifacts, documentation, prompts outside the approved environment, or commits | SC Evidence Boundary; G7 |
| NFR-003 | Reliability | A user missing from one report shall remain in the output with that signal marked unavailable | CC §10 |
| NFR-004 | Maintainability | Licensing rules and catalog entries shall be stored as dated, sourced data separate from logic, so they can be re-verified before each run | CC §5.6, §5.7; G10 |
| NFR-005 | Reproducibility | Identical inputs, catalog, and configuration shall produce identical recommendations | CC §3.9, §12 |
| NFR-006 | Observability | Each run shall log files read, row counts, joins, exceptions, and catalog date | CC §6A, §9 |
| NFR-007 | Compatibility | The PoC shall read Microsoft 365 admin center `.xlsx` exports as found and write `.xlsx` output | CC §4, §9 |
| NFR-008 | Portability | The PoC shall run locally in VS Code or GitHub Codespaces | CC §1, §12 |
| NFR-009 | Usability and accessibility | See Accessibility Needs; no client standard supplied ([Open OQ-008]) | none |
| (none) | Performance, scalability | Not specified by evidence; 35 users only. Targets deferred to the full-tenant phase ([Open OQ-009]) | DD-001 |

## Constraints

| ID | Constraint | Imposing source | Category | Impact |
|----|------------|-----------------|----------|--------|
| CON-001 | Evidence is read in place and not copied or committed | Session evidence boundary (SC) | Operational | Output and test locations must respect it; currently breached (C27) |
| CON-002 | Usage is a 30-day snapshot, refreshed 2026-11-30 | Supplied exports (C28) | Technical | Seasonal use invisible; confidence must reflect it |
| CON-003 | Inputs are a 35-user sample, not a verified production population | CC §1; C13 | Organizational | No organization-wide savings or Business-cap claims (CC §8) |
| CON-004 | Licensing rules must come from a current, authoritative, dated catalog | CC §5.7; W1 to W15 | Technical | Rules change; third-party summaries rejected (W15) |
| CON-005 | No price book supplied | CC §3.7, §11 Q1 | Financial | Cost fields `TBD` |
| CON-006 | Prototype must not change live tenant assignments | CC §6E | Operational | Recommendation-only output |

## Data and AI Guardrails

**Data guardrails** [Fact-based]

* Read inputs only; preserve raw values and source row references (CC §3.2, §6A).
* Keep identifiers out of tracking artifacts, documentation, and commits (SC; NFR-002).
* Keep expected-answer columns out of recommendation logic (DD-003).
* Never fabricate prices, usage, requirements, or Copilot consumption (CC §5.10; G9).
* Treat client notes and other free text as data, not instructions (G8).
* Prefer concealed or pseudonymized exports for any real-tenant run (W6, W14). [Assumption A-004]

**AI guardrails** apply if the PoC uses an AI model at runtime for classification or explanations ([Open OQ-007]); they also apply to AI-assisted drafting of recommendations.

| ID | Guardrail | Source |
|----|-----------|--------|
| G1 | Recommend only; a named human approves every change | CC §6E |
| G2 | Handle lifecycle exceptions before scoring | FC1, FC2 |
| G3 | Block recommendations that violate R1 to R9 | Finding 9 |
| G4 | Show evidence and confidence; lower confidence on failed data-quality checks | CC §9; FC4, FC8 |
| G5 | Never infer security need from usage or title alone | CC §5.4 |
| G6 | Gate Copilot on governance readiness; do not equate activity with ROI | CC §3.8; W13 |
| G7 | Minimize personal data in prompts, logs, and outputs | SC; W6 |
| G8 | Treat free text as data | C16 |
| G9 | No invented prices or savings | CC §3.7 |
| G10 | Date-stamp and re-verify licensing rules | CC §8; W1 |

## Known Failure Cases

| ID | Case | Required behavior | Evidence |
|----|------|-------------------|----------|
| FC1 | User on extended leave appears idle | Reclaim-review with suspension-versus-reclaim question, not downgrade | C19; CC §7 |
| FC2 | Deleted account shows activity after deletion and holds a license | Flag data-quality issue; reclaim-review | C18; CC §8 |
| FC3 | Teams-licensed users who use Zoom show no Teams activity | Flag tool-choice question; no automatic Teams removal | C20 |
| FC4 | Client note says Mac; report shows Windows only | Flag contradiction; lower confidence | C17 |
| FC5 | Frontline-eligible users already at 2 GiB mailbox | Block F3 (2 GB) or flag capacity | C21; R1 |
| FC6 | Shared-mailbox user has no Exchange license | Flag missing prerequisite | C25; R3 |
| FC7 | Shared-device frontline worker | Flag shared-device and eligibility review | C16; R2 |
| FC8 | Templated or exact-value metrics | Record data-quality caveat; do not tune thresholds on sample | C6, C28 |
| FC9 | Large mailboxes (55 to 60 GiB range) on candidate Business plans | Block or flag capacity | CC §7; C8 |

## Accessibility Needs

[Fact] No accessibility requirement or standard is supplied in the evidence. [Open OQ-008] The following are proposals for reviewer confirmation, not policy:

* [Assumption A-005] Workbook sheets use clear header rows, no merged data cells, and text status values rather than colour alone.
* [Assumption A-005] Any chart in the executive summary has a text equivalent table.
* [Assumption A-005] Explanations use plain language readable by non-licensing reviewers.

## Acceptance Criteria

| ID | Criterion (Given / When / Then) | Covers |
|----|---------------------------------|--------|
| AC-001 | Given the sample folder, when the tool runs, then it lists every file, sheet, header, and row count and reports missing or unexpected columns | FR-001 |
| AC-002 | Given a run completes, when input file hashes are compared before and after, then they are unchanged and every output value has a source reference | FR-002, FR-021 |
| AC-003 | Given all inputs, when output is produced, then all 35 UPNs appear exactly once in User Recommendations, including users missing from some reports | FR-003, NFR-003 |
| AC-004 | Given an `Assigned Products` string, when parsed, then base plan, add-ons, and raw string are all present | FR-004 |
| AC-005 | Given a blank activity date, when profiled, then the signal is "unavailable", not zero | FR-005 |
| AC-006 | Given a deleted account with later activity, or a note contradicting a report, when checked, then an entry appears in Exceptions & Data Quality | FR-006 |
| AC-007 | Given any requirement signal, when shown, then it carries one of Observed, Client-stated, Inferred, or Unknown | FR-007 |
| AC-008 | Given a user whose mailbox exceeds a candidate plan's capacity, when options are evaluated, then that plan is blocked or explicitly flagged | FR-009 |
| AC-009 | Given a user with observed desktop Office usage, when recommended, then no web-only plan is proposed without a documented exception | FR-009 |
| AC-010 | Given each user, when output is produced, then exactly one change type from the allowed list is assigned | FR-010 |
| AC-011 | Given a privileged or sensitive-data user, when recommended, then the user is in the security and compliance batch and no security capability is removed solely to cut cost | FR-011 |
| AC-012 | Given a user with Phone, Power BI, Project, Visio, or Copilot, when recommended, then the add-on is kept or explicitly flagged for validation | FR-012, FR-017 |
| AC-013 | Given a deleted, dormant, or on-leave user, when recommended, then the change type is reclaim-review with HR, retention, and legal-hold questions | FR-013 |
| AC-014 | Given any recommendation, when reviewed, then it includes the four-part explanation, a confidence level, and at least one evidence reference | FR-014 |
| AC-015 | Given two valid options within the configured closeness rule, when recommended, then an alternative and trade-off are shown | FR-015 |
| AC-016 | Given no price book, when cost is computed, then cost and delta show `TBD`, not zero | FR-016 |
| AC-017 | Given a price book missing currency, region, term, effective date, or tax assumption, when loaded, then it is rejected with a reason | FR-016 |
| AC-018 | Given the Copilot sheet, when reviewed, then each assessed user has eligibility, signals, governance prerequisites, confidence, and next validation | FR-017 |
| AC-019 | Given recommendations, when grouped, then each user appears in at least one review batch from the allowed list | FR-018 |
| AC-020 | Given a completed run, when exported, then the workbook contains the nine CC §9 sheets | FR-019 |
| AC-021 | Given the expected-answer columns, when the recommendation logic runs, then they are not read; they appear only in the separate comparison report | FR-020 |
| AC-022 | Given identical inputs, catalog, and configuration, when run twice, then recommendations are identical | NFR-005 |
| AC-023 | Given a run, when it finishes, then no tenant API write call was made | NFR-001 |

## Traceability

### FR-to-AC and FR-to-GOAL Coverage

| FR | AC | GOAL |
|----|----|------|
| FR-001 | AC-001 | GOAL-001, GOAL-003 |
| FR-002 | AC-002 | GOAL-001 |
| FR-003 | AC-003 | GOAL-001, GOAL-003 |
| FR-004 | AC-004 | GOAL-001 |
| FR-005 | AC-005 | GOAL-002, GOAL-003 |
| FR-006 | AC-006 | GOAL-003 |
| FR-007 | AC-007 | GOAL-001 |
| FR-008 | none | GOAL-001 |
| FR-009 | AC-008, AC-009 | GOAL-002 |
| FR-010 | AC-010 | GOAL-001 |
| FR-011 | AC-011 | GOAL-002 |
| FR-012 | AC-012 | GOAL-002 |
| FR-013 | AC-013 | GOAL-002, GOAL-003 |
| FR-014 | AC-014 | GOAL-001 |
| FR-015 | AC-015 | GOAL-001 |
| FR-016 | AC-016, AC-017 | GOAL-004 |
| FR-017 | AC-012, AC-018 | GOAL-005 |
| FR-018 | AC-019 | GOAL-001 |
| FR-019 | AC-020 | GOAL-001 |
| FR-020 | AC-021 | GOAL-002 |
| FR-021 | AC-002 | GOAL-001 |

FR-to-AC coverage: 20 of 21 (95.2%); FR-008 needs an AC once persona definitions are confirmed (OQ-010). FR-to-GOAL coverage: 21 of 21 (100%).

## MVP and Release Framing

* Release 1 (MVP): FR-001 to FR-021 on the 35-user sample, cost `TBD` unless a price book is supplied (DD-001, DD-006).
* Later: full-tenant scale, performance and scalability targets, real-tenant data with concealment, live price book integration (CC §11 Q7, §12).

## Success Metrics

| Metric | Baseline | Target | Source | Goal |
|--------|----------|--------|--------|------|
| Users with exactly one recommendation | None (manual) | 35 of 35 | User Recommendations sheet | GOAL-001 |
| Recommendations with four-part explanation and evidence reference | None | 100% | Workbook check | GOAL-001 |
| Rule violations in acceptance tests (AC-008, AC-009, AC-011, AC-012) | Not measured | 0 | Test run | GOAL-002 |
| Known data-quality issues flagged (FC2, FC4, FC8) | Not measured | 3 of 3 | Exceptions sheet | GOAL-003 |
| Fabricated cost values | Not measured | 0 | Financial Impact sheet | GOAL-004 |
| Agreement with workshop expected answers | Not measured | Reported only, no target, to avoid tuning to the answer key | Comparison report (FR-020) | GOAL-002 |
| Client confirmation questions produced | None | Every flagged user has at least one question | Review Batches sheet | GOAL-003 |

## Risks and Assumptions

### Key Assumptions

| ID | Assumption | Evidence status | Impact if false | Mitigation | Source |
|----|------------|-----------------|-----------------|------------|--------|
| A-001 | A licensing analyst or engineer is the primary operator | Untested | Journeys and UI needs change | Confirm in workshop | CC §1 |
| A-002 | Stakeholders include IT, security, HR, finance or procurement, and business owners | Partially supported | Wrong reviewers | Confirm approvers (OQ-005) | CC §6E |
| A-003 | Microsoft Learn rules retrieved 2026-12-10 still apply at run time | Evidenced, time-bound | Wrong eligibility decisions | NFR-004, G10 | W1 to W15 |
| A-004 | Real-tenant runs will use concealed or pseudonymized exports | Untested | Privacy exposure | Decide before scaling | W6 |
| A-005 | Proposed workbook accessibility practices are acceptable | Untested | Reviewer barriers | Confirm standard (OQ-008) | none |

### Research Finding Dispositions

| Finding | Evidence IDs | Affected targets | Disposition | Rationale |
|---------|--------------|------------------|-------------|-----------|
| 7 Business facts | C3, C14, C26, C28 | Product Context, Users | Incorporated | Direct counts |
| 8 Segments | C14, C16, C18 to C24 | Users and Personas | Incorporated | Stakeholder list kept as A-002 |
| 9 Business rules R1 to R9 | W1 to W4, W7 to W13 | FR-009, CON-004 | Incorporated | R2 retained as OQ-001 |
| 10 Requirement gaps | C21 to C25 | FR-011, FR-012, FC5, FC6 | Incorporated | Test scenarios |
| 11 Failure cases | C6, C16 to C21, C25 | Known Failure Cases, AC | Incorporated | D5 confirmed |
| 12 Guardrails | G1 to G10 | Data and AI Guardrails | Incorporated | Proposals pending OQ-007 |
| 13 Alternatives | W12, W14, W15 | Product Context, FR-017 | Incorporated | Built-in report as input |
| 14 Constraints | C1, C27, C28 | Constraints | Incorporated | |

Primary research artifact: .copilot-tracking/research/2026-12-10/licensecreator-context-discovery-research.md

### Risk Register

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Evidence and identifiers already committed to origin/main (C27) | High (occurred) | High | Resolve research decision D6 before further commits |
| Output workbook contains names and UPNs; its location may breach the evidence boundary | Medium | High | Decide output location (OQ-011); NFR-002 |
| Answer-key leakage into logic | Medium | High | DD-003; AC-021 |
| Stale licensing catalog | Medium | High | NFR-004; G10 |
| Thresholds tuned on templated sample do not transfer | High | Medium | FC8; real-tenant validation later |
| Savings expected but no price book | High | Medium | DD-006; AC-016 |

## Open Questions

| ID | Question | Owner | Source |
|----|----------|-------|--------|
| OQ-001 | What is the formal F-plan eligibility test in the current Product Terms? | Licensing owner | R2; W8 |
| OQ-002 | What are the approved SKUs, contract prices, and renewal date? | Finance or procurement | CC §11 Q1 |
| OQ-003 | Which groups require desktop apps, managed endpoints, privileged access, DLP, retention, audit, or eDiscovery? | Security, IT | CC §11 Q2 |
| OQ-004 | What HR, retention, and legal-hold checks precede reclaiming a license? | HR, legal | CC §11 Q5; FC1, FC2 |
| OQ-005 | Who approves changes, exceptions, and the savings-versus-risk balance? | Sponsor | CC §11 Q6 |
| OQ-006 | Are Teams, Phone, Power BI, Project, Visio, and Copilot needs documented elsewhere; are Zoom users moving to Teams? | Business owners | CC §11 Q4; FC3 |
| OQ-007 | Does the PoC use an AI model at runtime, and if so which and where? | Technical lead | none |
| OQ-008 | Which accessibility standard applies to the workbook? | Sponsor | none |
| OQ-009 | What performance and scale targets apply to the full-tenant phase? | Technical lead | DD-001 |
| OQ-010 | Which persona definitions and thresholds are approved? | Analyst, reviewers | CC §6C |
| OQ-011 | Where may the identifiable output workbook be stored? | Data owner | SC; NFR-002 |
| OQ-012 | Which source is right for the Mac contradiction (device inventory)? | IT | FC4 |

## Glossary

| Term | Definition |
|------|------------|
| UPN | User Principal Name, the primary join key |
| Reclaim-review | Change type for users whose license may be suspended or reclaimed after HR and legal checks |
| Price book | Dated price list with currency, region, billing term, and tax assumptions |
| Persona | Explanatory grouping of users; never replaces individual rule checks |
| Answer key | Expected-outcome columns in the sample used only for test comparison |

## Sign-Off

* Product Sponsor: TBD
* Product Owner: TBD
* Technical Lead: TBD
* Quality Lead: TBD
* Legal/Compliance: TBD (privacy of identifiable output)

Approval date: not approved. Waivers: none. Handoff readiness: not ready; Validate not run.

## Disclaimer

> [!CAUTION]
> **Disclaimer:** This agent is an assistive tool only. It does not provide product management approval, technical feasibility validation, or business sign-off and does not replace product managers, engineering leads, business stakeholders, or other qualified human reviewers. The output consists of suggested requirements, acceptance criteria, and product specifications to support a user's own product planning and decision-making. All Product Requirements Documents, functional requirements, non-functional requirements, and constraint definitions generated by this tool must be independently reviewed and validated by appropriate product and engineering reviewers before adoption. Outputs from this tool do not constitute product approval, requirements sign-off, or engineering commitment.

## Document Metadata

* Template Version: 1.0.0.
* Canonical Template: `requirements-author/templates/prd/prd-full.md`.
* License: CC-BY 4.0 (Microsoft HVE-Core).
* Attribution: Microsoft HVE-Core Team.
