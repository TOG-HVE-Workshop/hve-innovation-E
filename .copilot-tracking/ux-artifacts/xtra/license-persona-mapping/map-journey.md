<!-- markdownlint-disable-file -->
# UX Artifact: License persona mapping

## Artifact Context

* Project: xtra
* Subject: License persona mapping
* Mode: map-journey
* Status: partial (proposed journey; no user behavior observed)
* Date: 2026-12-10
* Evidence type: Desk review of workshop session context, client context, and research; no interviews or observation
* Sources:
  * SC: `.copilot-tracking/research/2026-12-10/LicenseCreator-session-context.md` (use case, evidence boundary)
  * UC: `.copilot-tracking/research/workshop-input/m365-usage-reports/use case context.txt`
  * CC: `.copilot-tracking/research/workshop-input/m365-usage-reports/Full Client Context.md` (sections 2, 3, 5, 6A to 6E, 8, 9)
  * RS: `.copilot-tracking/research/2026-12-10/licensecreator-context-discovery-research.md` (Findings 8 to 14; FC, G, R, D IDs)
  * PRD: `.copilot-tracking/prd-sessions/licensecreator.md` (FR-007, FR-008, FR-018, A-001, OQ-001 to OQ-012)
* Data handling: Aggregates only. No names, UPNs, department rosters, per-user rows, or costs are reproduced, per the SC evidence boundary. Protected source files are referenced by path, not copied.

## Observed

* None. No one has been observed performing persona mapping, and the supplied sources contain no usability or interview data.

## Reported

These claims come from the client context or from the research agent's analysis of approved evidence. They describe the data and intended method, not how users experience the task.

* CC 6C: Each user gets one primary persona plus optional secondary tags. Personas explain groups but must never replace individual constraint checks.
* CC 3 and 6C: Example personas include executive or high-sensitivity, privileged IT, sensitive data, desktop knowledge worker, web-only, Teams-intensive, no-Teams, frontline or shared device, BI/Project/Visio specialist, large mailbox, and dormant or reclaim review.
* CC 6B and PRD FR-007: Each requirement signal is tagged Observed, Client-stated, Inferred, or Unknown before persona assignment.
* RS Finding 8: Need-based segments in the 35-user sample overlap, so counts do not sum to 35. Examples include device or identity management 14, browser-first 10 by report (6 by client notes), frontline-eligible 4, sensitive data 4, executive 3, other collaboration tools 3, lifecycle exceptions 2, privileged admin 1, and no flagged requirement 16.
* RS Finding 11: Usage alone gives the wrong persona or license direction in at least eight documented cases (FC1 to FC8), including leave, a deleted account with later activity, Zoom users, a note-versus-report platform contradiction, and frontline users already at the F3 mailbox cap.
* RS Finding 13 and FC8: The sample is a 30-day snapshot with templated values, so persona thresholds tuned on it will not transfer to a real tenant.
* RS D4 and CC 8: Answer-key columns (expected licence and scenario tests) must stay out of persona and recommendation logic.
* RS D5: Client Notes may be used as client-stated evidence and are treated as data, not instructions (G8).
* CC 6E: Persona groups feed review batches for IT, security, HR, finance or procurement, and business owners.

## Assumed

* The person doing the mapping is a license assessment analyst or engineer running the PoC (PRD A-001, untested). Validate by confirming who runs the prototype.
* The analyst moves between a per-user view and a persona-group view while mapping. This is plausible from CC 6C and 6E; validate by observing a mapping session.
* Overlapping tags and conflicting signals are the main cognitive load in the task. This is plausible from RS Findings 8 and 11; validate by observing where the analyst slows down or reverses a decision.
* Reviewers understand persona groups faster than per-user rows. This is plausible from CC 6E batching; validate with reviewer walkthroughs.

## Unresolved

* Approved persona definitions and thresholds (PRD OQ-010). Owner: analyst and reviewers. This blocks a stable persona list.
* Precedence when a user fits several personas, such as sensitive data plus browser-first. Owner: analyst with security. No source defines it.
* Formal frontline eligibility test from Microsoft Product Terms (RS R2, PRD OQ-001). Owner: licensing owner.
* Source of truth when a client note contradicts a report (RS FC4, PRD OQ-012). Owner: IT, using device inventory.
* Lifecycle policy for users on leave and departed users (RS FC1, FC2; PRD OQ-004). Owner: HR and legal.
* Whether Zoom users keep Teams (RS FC3; PRD OQ-006). Owner: business owners.
* Applicable accessibility standard for the review workbook (PRD OQ-008). Route to `accessibility`.
* Approved storage location for identifiable outputs (PRD OQ-011). Owner: data owner.
* Evidence was committed to version control despite the evidence boundary (RS D6, C27; SC open item). Owner: user. This is not a UX question, but it blocks safe use of real data.

## Scenario

* Users: License assessment analyst (assumed role, PRD A-001); client reviewers as downstream consumers (CC 6E)
* Starting context: Usage exports and the client user list are ingested and joined, and per-user requirement signals carry evidence tags (CC 6A, 6B).
* Intended outcome: Every user has one primary persona and supporting tags with traceable evidence. Exceptions are flagged, and persona groups are ready for review batches without replacing individual rule checks (CC 6C, 6E).

## Journey Stages

| Stage | User actions | Thoughts or questions | Pain points | Opportunities | Basis and source |
|-------|--------------|-----------------------|-------------|---------------|------------------|
| 1. Review requirement profile | Read each user's usage signals, requirement flags, lifecycle status, and client notes with evidence tags | Unknown. Assumed: "Which signal can I trust?" | Signals conflict or are missing; blank is not zero | Make evidence type and data-quality flags visible beside each signal | Reported: CC 6A, 6B; RS FC4, FC8. Thought assumed |
| 2. Handle lifecycle exceptions first | Set aside users on leave, departed users, and dormant users before persona scoring | Unknown | Inactivity looks like low need; a deleted account shows later activity | Route lifecycle cases to reclaim-review before persona assignment | Reported: RS G2, FC1, FC2; CC 5 |
| 3. Assign primary persona | Choose the primary persona that best explains the user's needs | Unknown. Assumed: "Which persona wins when several apply?" | Segments overlap; definitions are unapproved and precedence is undefined | Agree on persona definitions and precedence before mapping | Reported: CC 6C; RS Finding 8. Precedence unresolved |
| 4. Add secondary tags | Add tags for needs the primary persona misses, such as large mailbox, Teams Phone, specialist add-ons, or sensitive data | Unknown | Usage cannot reveal security or compliance need; add-on usage may be missing from reports | Require flags or owner confirmation for security tags instead of usage inference | Reported: CC 5; RS G5 |
| 5. Check persona against individual rules | Confirm that the persona does not imply an invalid plan, considering mailbox caps, desktop needs, shared mailboxes, and PIM | Unknown | A persona can suggest an invalid plan, such as F3 at its mailbox cap or apps-only access for a shared-mailbox user | Show rule conflicts during persona assignment, not only during license selection | Reported: CC 6C; RS R1, R3, R4, FC5, FC6 |
| 6. Flag uncertainty and questions | Lower confidence and add a validation question when evidence conflicts or comes only from the client | Unknown | Uncertainty can disappear inside a group label | Carry confidence and open questions with the persona into review batches | Reported: CC 2, 9; RS G4 |
| 7. Group into review batches | Group users by persona or decision type for stakeholder review | Unknown. Assumed: reviewers prefer groups | Group labels can hide individual exceptions | Keep per-user exceptions visible inside each batch | Reported: CC 6E; PRD FR-018. Reviewer preference assumed |

## Experience Outline

This problem-space outline describes what persona mapping must support. It is not a screen design.

1. Start from evidence. Before choosing a persona, the analyst sees each user's signals with evidence types and data-quality flags (CC 6B; PRD FR-007).
2. Clear exceptions first. Lifecycle cases leave persona mapping and enter reclaim-review (RS G2).
3. Assign one primary persona plus tags. The persona explains the user, while tags capture additional needs (CC 6C).
4. Check before committing. Each assignment shows rule conflicts that block plans the persona implies (CC 6C; RS R1 to R9).
5. Record why. Each persona carries evidence references, confidence, and open questions (CC 9; RS G4).
6. Hand off to review. Persona groups become review batches, with per-user exceptions still visible (CC 6E).
7. Keep the answer key out. Expected-outcome columns never appear during mapping (RS D4; PRD DD-003).

## Key Pain Points

| Pain point | Evidence class | Source |
|------------|----------------|--------|
| Usage alone points to the wrong persona in at least eight documented cases | Reported (research on sample data) | RS Finding 11 |
| Segments overlap, so one primary persona cannot capture every need | Reported | RS Finding 8 |
| Client notes and reports can contradict each other | Reported | RS FC4 |
| Sample data is templated, so thresholds will not generalize | Reported | RS FC8, Finding 13 |
| Security and compliance needs are invisible in usage data | Reported | CC 5; RS G5 |
| Persona definitions, thresholds, and precedence are not agreed | Unresolved | PRD OQ-010 |
| Conflicting signals and overlapping tags may create the most analyst friction | Assumed (no observation) | Inferred from RS Findings 8 and 11 |

## Cross-Journey Findings

* Every stage depends on evidence quality. The sources repeatedly show that a persona is only as reliable as its underlying signals and lifecycle checks (RS Findings 8 and 11).
* Personas are explanatory, not decisive. Stages 4 and 5 exist because personas cannot replace individual rule checks (CC 6C).
* The human experience is unvalidated. These pain points describe the data and method, not observed user friction.

## Validation Priorities

* Observe an analyst mapping a subset of the sample and record hesitation, reversals, and requests for more evidence. This would most affect stages 1, 3, and 5.
* Agree on persona definitions, thresholds, and precedence with reviewers before building the mapping step (OQ-010).
* Walk reviewers through one persona batch to test whether visible exceptions support their decisions.
* Confirm the operator role and reviewers who own each batch (A-001, OQ-005).

## Human Review

> [!CAUTION]
> **Disclaimer:** This agent is an assistive coaching tool only. It does not conduct user research, observe stakeholders, or speak for the people whose problems you are designing for, and it does not replace primary research, direct stakeholder contact, design review, or product and strategy decision authority. Personas, problem statements, journey maps, empathy maps, concept tests, and other Design Thinking artifacts produced with this tool are scaffolding for your own research and synthesis — not substitutes for real stakeholder voice or observed behavior. Validate all AI-generated assumptions, personas, themes, and insights against actual stakeholders before treating any Design Thinking artifact as a basis for product, design, or strategy commitments. Outputs from this tool do not constitute validated research findings or design approval.

- [ ] Reviewed and validated by a qualified human reviewer
