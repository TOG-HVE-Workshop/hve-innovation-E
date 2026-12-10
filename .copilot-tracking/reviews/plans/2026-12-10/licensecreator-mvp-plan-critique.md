<!-- markdownlint-disable-file -->
# RPI Plan Critique: LicenseCreator first MVP

## Metadata

* Task ID: licensecreator-mvp
* Critique date: 2026-12-10
* Plan: .copilot-tracking/plans/2026-12-10/licensecreator-mvp-plan.md
* Critique execution: Complete
* Critique depth: standard
* Depth provenance: default
* Critique type: initial
* Earlier critique: not applicable

## Inputs and Criterion Boundary

* Task context and caller requirements: A lightweight first-MVP plan for one user job (J2). Required qualities: grounded, cited answers; permission-aware retrieval; visible uncertainty; human escalation; confirmation before external actions; and provisional Marketplace and Agent Store readiness. No implementation or publishing.
* Research and evidence considered: .copilot-tracking/research/2026-12-10/LicenseCreator-session-context.md, .copilot-tracking/prd-sessions/licensecreator.md, .copilot-tracking/research/2026-12-10/licensecreator-context-discovery-research.md, .copilot-tracking/dt/XTRA/experience-draft.md, .copilot-tracking/ux-artifacts/xtra/license-persona-mapping/map-journey.md, .copilot-tracking/research/workshop-input/leancanvas.md
* Decisions, dependencies, task Goals, and task Requirements considered: D1 to D6, phases P01 to P06, and tasks P01-T01 to P06-T02.
* Assessment boundary: Supplied plan and evidence only. Lenses did not browse Microsoft Learn.

## Lens Assessments

| Lens | Scope | Reasoning effort and source | Status | Candidates |
|------|-------|-----------------------------|--------|------------|
| Coverage | Whole plan | low (selected) | Complete | 8 adopted; 1 partly rejected: its claim that plan FR-014 is missing misreads In Scope, which cites PRD FR-001 to FR-014 |
| Evidence | Whole plan | medium (selected) | Complete | 12 adopted; 0 rejected |
| Executability | Whole plan | medium (selected) | Complete | 12 adopted, plus 1 outside-lens item adopted as PC-016 |
| Risk | Whole plan | medium (selected) | Complete | 6 adopted; 0 rejected |

## Coverage Assessment

| Requirement, research, phase, or task ID | Coverage | Evidence or concern |
|------------------------------------------|----------|---------------------|
| PRD FR-001 to FR-014, FR-018 to FR-021 | Covered | Each is cited by P02 or P03 tasks |
| PRD AC-015, AC-017, AC-018 | Partial | They belong to deferred FRs but are swept into the P05-T01 gate (PC-004) |
| PRD AC-023, plan NFR-001 | Missing | No task verifies the absence of tenant writes (PC-004) |
| Confirmation before external actions | Partial | The rule is specified but not tested (PC-005) |
| NFR-004 permission trimming | Partial | It cannot run before the gated library exists (PC-003) |
| A11Y-01 to A11Y-09 | Partial | No task produces the evidence (PC-008) |

## Verdict

* Verdict: Revise
* Rationale: Five High findings block a clean implementation. The repository check for P01 cannot pass, no gate stops commits while PA-09 is open, the P05 tenant work and the P06 gating contradict each other, the acceptance set includes deferred criteria, and the confirmation rule is claimed as tested but never tested. All five can be fixed directly by the planner.

## Findings

### PC-001 [High]: The ignore check cannot pass for evidence files that are already tracked

* Related IDs: P01-T01, NFR-002, research C27
* Evidence: plan P01-T01 Requirements. `git ls-files` lists the evidence under `.copilot-tracking/research/workshop-input/m365-usage-reports/`, and `git check-ignore` does not report files that git already tracks.
* Concern: Adding an ignore rule does not untrack those files, so the acceptance check fails or reports a false pass.
* Impact: The evidence stays tracked.
* Smallest useful change: Add an owner-approved untracking step (`git rm -r --cached`) and verify it with `git ls-files` returning nothing, plus `git check-ignore --no-index`.
* Action owner: planning parent
* Exact resolving evidence: P01-T01 Requirements include the untracking step and the corrected check.
* Decision route: direct planner correction

### PC-002 [High]: The PA-09 history decision does not block commits

* Related IDs: P01-T01, Dependencies, PA-09, research D6
* Evidence: In the plan, PA-09 appears only in the Risks table and Follow-Up Items. map-journey PA-09 is marked "action pending".
* Concern: Nothing in the plan stops a commit before the owner decides.
* Impact: Every commit made before that decision adds to the exposure.
* Smallest useful change: Add a P01-T01 requirement and a Dependencies entry: no commit until the owner records a PA-09 decision.
* Action owner: planning parent
* Exact resolving evidence: The gate appears in P01-T01 and in Dependencies.
* Decision route: direct planner correction

### PC-003 [High]: P05 needs tenant changes that the plan gates only in P06

* Related IDs: P03-T02, P04-T01, P05-T01, P06, NFR-001, NFR-004
* Evidence: P05-T01 requires two test identities and agent evaluations, and P03-T02 says nothing is provisioned. The Executive Summary says the library is provisioned only in P06. P04-T01 needs a library URL that does not exist yet.
* Concern: Uploading to a sandbox and creating test identities are tenant changes, but no approver or gate covers them. NFR-004 cannot run before P06.
* Impact: Either the P05 gate fails, or someone makes a tenant change without approval.
* Smallest useful change: Add an owner-approved, synthetic-only sandbox precondition to P05-T01 that covers the library, test identities, and agent upload. Narrow NFR-001 to the production or pilot tenant. Add a rule for a placeholder library URL.
* Action owner: planning parent
* Exact resolving evidence: The P05-T01 precondition, the revised NFR-001 wording, and the P04-T01 placeholder rule.
* Decision route: direct planner correction

### PC-004 [High]: The P05 acceptance set includes deferred criteria and omits the no-write check

* Related IDs: P05-T01, P02-T02, PRD AC-015 to AC-018, AC-023, NFR-001
* Evidence: P05-T01 cites "AC-001 to AC-023". The plan defers PRD FR-015 to FR-017, which AC-015, AC-017, and AC-018 test. No task cites AC-016 or AC-023, and no task checks NFR-001.
* Concern: The gate cannot pass as written, and the no-tenant-write promise goes unverified.
* Impact: An acceptance failure, or a gap reported as covered.
* Smallest useful change: List the in-scope ACs explicitly, mark AC-015, AC-017, and AC-018 as deferred, cite AC-016 in P02-T02, and add NFR-001 and AC-023 to P05-T01. Fix the Executive Summary's FR range.
* Action owner: planning parent
* Exact resolving evidence: The P05-T01 and P02-T02 Requirements and the Executive Summary text.
* Decision route: direct planner correction

### PC-005 [High]: The confirmation rule is claimed as tested, but nothing tests it

* Related IDs: Executive Summary, D4, NFR-009, P04-T01, P05-T01
* Evidence: The plan says the rule is "specified and tested now", but no P05 evaluation case covers it.
* Concern: Confirmation before external actions, which the user explicitly asked for, has no acceptance condition.
* Impact: A direction the user confirmed is not verified.
* Smallest useful change: Add a P05-T01 check that every write operation in the manifest and its documentation is marked consequential, and make that check NFR-009's measure.
* Action owner: planning parent
* Exact resolving evidence: The P05-T01 check and the revised NFR-009 wording.
* Decision route: direct planner correction

### PC-006 [Medium]: Plan requirement IDs collide with PRD IDs

* Related IDs: plan FR and NFR catalogs; all task Requirements
* Evidence: Plan FR-011, NFR-004, and NFR-007 to NFR-009 reuse PRD IDs that mean different things.
* Concern: Traceability is ambiguous.
* Impact: A reader can check a task against the wrong requirement.
* Smallest useful change: Prefix the plan's own IDs, for example `MVP-FR-nnn` and `MVP-NFR-nnn`.
* Action owner: planning parent
* Exact resolving evidence: No bare plan-local FR or NFR IDs remain.
* Decision route: direct planner correction

### PC-007 [Medium]: Workbook, inventory, and run-log requirements are only cited by reference

* Related IDs: P02-T01, P03-T01, PRD FR-001, FR-019, NFR-006, NFR-007, AC-001, AC-020
* Evidence: The task bullets do not state the inventory, the run log, the workbook name, the nine sheets, or the `.xlsx` format.
* Concern: These conditions cannot be checked from the tasks.
* Impact: Rework at review.
* Smallest useful change: Add checkable bullets to P02-T01 and P03-T01.
* Action owner: planning parent
* Exact resolving evidence: The bullets are present.
* Decision route: direct planner correction

### PC-008 [Medium]: No task produces the accessibility evidence, and workbook criteria are applied to cards

* Related IDs: P03-T01, P05-T01, P05-T02, A11Y-01 to A11Y-09, NFR-007
* Evidence: P05-T02 maps A11Y items to "evidence from P05-T01", which has no accessibility checks. A11Y-01 to A11Y-05 are specific to workbooks.
* Concern: The gate record cites evidence that does not exist.
* Impact: A false gate.
* Smallest useful change: Add accessibility checks to P05-T01, scope A11Y-01 to A11Y-09 to the workbook, and add card checks (headings, plain language, no color-only meaning).
* Action owner: planning parent
* Exact resolving evidence: The P05-T01 accessibility case and the scoped P03-T01 wording.
* Decision route: direct planner correction

### PC-009 [Medium]: Microsoft Learn claims have no retrieval record

* Related IDs: P04-T01, P06-T02, NFR-009, Sources
* Evidence: The research Evidence Log covers W1 to W15 only. `x-openai-isConsequential`, `readOnlyHint`, guideline 7.3, and policy 1140 have no record.
* Concern: Technical claims rest on sources the supplied evidence does not record.
* Impact: A decision could change if a claim is wrong.
* Smallest useful change: Record the planning-time retrieval, with URL, date, and paraphrase, in Sources, and mark each claim to be re-verified at implementation.
* Action owner: planning parent
* Exact resolving evidence: A Sources sub-list records each retrieved claim.
* Decision route: direct planner correction

### PC-010 [Medium]: The precedence order is misattributed to PA-02

* Related IDs: P02-T02, PA-02, research G2, R1 to R9
* Evidence: PA-02 says security first, then app and device needs, then cost. Its gap column adds that lifecycle cases come before scoring and that eligibility and capacity rules come before cost.
* Concern: The plan places eligibility ahead of security and cites PA-02 for that order, which PA-02 does not state.
* Impact: It changes which rule wins in a conflict.
* Smallest useful change: Restate the order exactly as PA-02 and its gap column give it.
* Action owner: planning parent
* Exact resolving evidence: The P02-T02 Requirements text.
* Decision route: direct planner correction

### PC-011 [Medium]: The PA owner-validation record is not attached

* Related IDs: PA-01 to PA-15; Sources; P02-T02, P03-T02, P04-T02
* Evidence: map-journey says "validation record not attached".
* Concern: The plan treats the PA answers as owner-validated.
* Impact: Decisions could rest on unvalidated answers.
* Smallest useful change: Label the answers as practitioner-reported and add a Risks row.
* Action owner: planning parent
* Exact resolving evidence: The Sources label and the Risks row.
* Decision route: direct planner correction

### PC-012 [Medium]: Cards and handoffs leave the evidence boundary without a cited authority or a scan

* Related IDs: P03-T01, P04-T02, MVP-NFR-002, PA-08, session context Evidence Boundary
* Evidence: The session boundary excludes per-person assignments from production artifacts, but P03-T01 does not cite PA-08. Escalation handoffs are not included in the identifier scan.
* Concern: Cards and handoffs could leave the boundary without authority or checks.
* Impact: Privacy exposure.
* Smallest useful change: Cite PA-08 and data-owner approval in P03-T01, extend the identifier scan to handoff text, and name the channel for sending handoffs.
* Action owner: planning parent
* Exact resolving evidence: The P03-T01, P04-T02, and P05-T01 bullets.
* Decision route: direct planner correction

### PC-013 [Medium]: The RAI-12 employee notice has no owner and does not gate the pilot

* Related IDs: P05-T02, P06-T01, RAI-12, H1, H11
* Evidence: The experience draft says "Unresolved; owner needed".
* Concern: A pilot could proceed without a decision on notice and contest.
* Impact: A harm to affected employees with no mitigation.
* Smallest useful change: Add RAI-12 as a P06-T01 prerequisite and add a Risks row.
* Action owner: planning parent
* Exact resolving evidence: The P06-T01 bullet and the Risks row.
* Decision route: direct planner correction

### PC-014 [Medium]: The key map, the user key, the scan source, the routing document, and the evidence-class enum have no owner

* Related IDs: P01-T01, P02-T01, P02-T02, P03-T01, P04-T02
* Evidence: The key-map path is not named, no task generates the user key, the scan has no identifier list, P03 does not render the routing document, and the evidence classes are first defined in P04.
* Concern: Contracts that tasks depend on are unassigned.
* Impact: Implementation stalls or is reworked.
* Smallest useful change: Assign each item to a task.
* Action owner: planning parent
* Exact resolving evidence: The task bullets.
* Decision route: direct planner correction

### PC-015 [Medium]: Agent package validation is unnamed and contradicts the Dependencies section

* Related IDs: P04-T01, Dependencies
* Evidence: P04-T01 says "validated locally only", while Dependencies says a tenant is needed to build.
* Concern: There is no check a reviewer can run.
* Impact: The task cannot be verified.
* Smallest useful change: Name a local schema validation step and state that a tenant is needed only for P05.
* Action owner: planning parent
* Exact resolving evidence: The P04-T01 Details and the Dependencies text.
* Decision route: direct planner correction

### PC-016 [Medium]: Outputs from runs on the identifiable sample go to an unapproved location

* Related IDs: P01-T01, P02-T01, MVP-NFR-002, session context
* Evidence: Outputs go to `src/licensecreator/out/`, which is not an approved root for identifiable data.
* Concern: Identifiable output lands outside the boundary.
* Impact: Privacy exposure.
* Smallest useful change: Write real-sample outputs and the key map under an ignored subfolder of the approved evidence location.
* Action owner: planning parent
* Exact resolving evidence: The P01-T01 and P02-T01 paths.
* Decision route: direct planner correction

### PC-017 [Medium]: The evaluation budget and gate rule are missing, and the fixture header source is wrong

* Related IDs: P05-T01, P05-T02, P01-T01
* Evidence: The plan sets no repeat count, no minimum number of cases per category, and no gate outcome rule. PRD FR-001 does not list column headers.
* Concern: The gate is subjective, and the fixtures have no valid source.
* Impact: Inconsistent results.
* Smallest useful change: Set a repeat count, minimum cases, and a not-ready rule. Source fixture headers from the exports, read in place.
* Action owner: planning parent
* Exact resolving evidence: The P05 and P01-T01 bullets.
* Decision route: direct planner correction

### PC-018 [Low]: Minor citation and wording errors

* Related IDs: P01-T01 (FC9 cited to Finding 11; the ".gitignore exists" wording; fixture directory ordering); Executive Summary and D2 (J2 is "confirm, reject, needs-info"); Sources (W15 is a rejected third-party source); P02-T02 (the batch list is not given)
* Evidence: The lens returns cited above.
* Concern: These are demonstrated minor errors.
* Impact: They mislead readers.
* Smallest useful change: Correct each one.
* Action owner: planning parent
* Exact resolving evidence: The corrected text.
* Decision route: direct planner correction

## Strengths and Residual Risk

* The decisions trace through the phases; the read-only design holds; publication claims are labeled provisional; and the plan cites PRD FR, AC, and guardrail IDs accurately.

## Questions or Blocking Evidence Gaps

* None that block planning. Sandbox availability, named batch owners, and reviewer entitlement remain implementation-time blockers.

## Limitations

* Lenses did not browse Microsoft Learn. The lean canvas research, the journey notes, and the raw exports were outside some lenses' supplied sets.

## Recommended Next Action

* Highest-impact finding: PC-003
* Action owner: planning parent
* Smallest next action: Apply the direct revisions for PC-001 to PC-018.
* User response required: no
