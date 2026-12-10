<!-- markdownlint-disable-file -->
# UX Artifact: License persona mapping

## Artifact Context

* Project: xtra
* Subject: License persona mapping
* Mode: map-journey
* Status: partial (proposed journey; no user behavior observed). Revision 2 adds Copilot, Teams, and Outlook experience fit and validation research; pending human review.
* Date: 2026-12-10
* Evidence type: Desk review of workshop session context, client context, research, and public Microsoft documentation; no interviews or observation
* Sources:
  * SC: `.copilot-tracking/research/2026-12-10/LicenseCreator-session-context.md` (use case, evidence boundary)
  * UC: `.copilot-tracking/research/workshop-input/m365-usage-reports/use case context.txt`
  * CC: `.copilot-tracking/research/workshop-input/m365-usage-reports/Full Client Context.md` (sections 2, 3, 5, 6A to 6E, 8, 9)
  * RS: `.copilot-tracking/research/2026-12-10/licensecreator-context-discovery-research.md` (Findings 8 to 14; FC, G, R, D IDs)
  * PRD: `.copilot-tracking/prd-sessions/licensecreator.md` (FR-007, FR-008, FR-017, FR-018, A-001, OQ-001 to OQ-012)
  * LC: `.copilot-tracking/research/2026-12-10/licensecreator-lean-canvas-research.md` (C3 to C10, W1, W3)
  * ML1: Microsoft Learn, [What is Microsoft Copilot?](https://learn.microsoft.com/copilot/plan/copilot-overview), retrieved 2026-12-10 (paraphrased; feature and licensing details change and must be re-verified)
* Data handling: Aggregates only. No names, UPNs, department rosters, per-user rows, or costs are reproduced, per the SC evidence boundary. Protected source files are referenced by path, not copied.

## Observed

* None. No one has been observed performing persona mapping, and the supplied sources contain no usability or interview data.
* None for Copilot. No Copilot usage report, Teams or Outlook Copilot telemetry, or observation of Copilot use was supplied (RS risk table; FR-017).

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
* UC and CC 3: The use case asks for Copilot readiness based on application engagement, work patterns, and AI-driven productivity opportunities, without equating activity with ROI.
* RS C26: Four Copilot seats exist: three executives and one marketing user.
* LC C10 (low confidence): All four holders use desktop apps, are Teams-active, and organize meetings; 14 non-holders match that profile. Teams meeting values are templated (LC C6), so this is a weak proxy.
* LC C4: 27 of 33 Teams-licensed users show Teams activity; 2 users have no Teams license.
* RS C20: Two Teams-licensed users use Zoom, and one user has no Teams by design.
* RS C16: One client note mentions Copilot use in PowerPoint. This is the only reported Copilot use in the evidence, and it is not about Teams or Outlook.
* LC C5 and RS Finding 8: Ten users are web or mobile only; four are frontline-eligible.
* RS R7, W1, W3: Every base plan present qualifies for Copilot; mailbox-grounded experiences require an Exchange Online mailbox.
* RS C25: One user relies on a shared mailbox without their own Exchange license.
* RS R8, W13, G6: Copilot follows existing permissions, so overshared content can surface. Readiness depends on data governance.
* RS W14: Microsoft's Copilot readiness report already provides eligibility, app readiness, and a suggested-candidate flag.
* ML1: Microsoft documents Copilot in Teams for meeting summaries, transcripts, and action items. Copilot in Outlook can draft emails, summarize threads, and suggest clarity and tone changes. The Premium add-on grounds responses in the user's email, meetings, calendar, files, and organizational relationships. Basic chat mainly uses web data plus explicitly provided or open content. These are product capabilities, not evidence of benefit for these users.

## Assumed

* The person doing the mapping is a license assessment analyst or engineer running the PoC (PRD A-001, untested). Validate by confirming who runs the prototype.
* The analyst moves between a per-user view and a persona-group view while mapping. This is plausible from CC 6C and 6E; validate by observing a mapping session.
* Overlapping tags and conflicting signals are the main cognitive load in the task. This is plausible from RS Findings 8 and 11; validate by observing where the analyst slows down or reverses a decision.
* Reviewers understand persona groups faster than per-user rows. This is plausible from CC 6E batching; validate with reviewer walkthroughs.
* Meeting-heavy Teams users could spend less effort on meeting follow-up with Copilot recaps. This is plausible from ML1 and LC C10, but meeting load is unverified (LC C6).
* Email-intensive users could catch up on threads and draft replies faster in Outlook. This is plausible from ML1, but the research contains no aggregate email-workload analysis; large mailboxes (LC C8) indicate storage, not workload.
* Executives and cross-functional roles could benefit from work-grounded answers across email, meetings, and files. This is plausible from ML1 and RS C26, but it is unproven and depends on governance (RS G6).
* Current Copilot holders use Copilot in Teams or Outlook. No source confirms this; only PowerPoint use is reported (RS C16).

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
* Which Copilot tier (Chat, Basic, or Premium) each user would receive, and which Teams and Outlook features that tier enables in this tenant (ML1, G10). Owner: licensing owner.
* Whether the four holders use Copilot in Teams or Outlook, and how much (RS risk table: no Copilot usage report). Owner: IT, through a concealed usage or readiness report export.
* Whether Zoom users are moving to Teams, which determines whether Teams-based Copilot features fit their workflow (PRD OQ-006). Owner: business owners.
* Whether oversharing remediation is complete for sensitive-data and executive users before broader Copilot use (RS W13, G6). Owner: security.
* Success targets for any Copilot pilot. Owner: sponsor. Do not set them from this sample.
* Whether reviewers should receive LicenseCreator review batches through Teams or Outlook. The PoC exports a workbook (PRD FR-019), and no evidence supports integration. Owner: product owner.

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
| 4. Add secondary tags | Add tags for needs the primary persona misses, such as large mailbox, Teams Phone, specialist add-ons, sensitive data, or Copilot readiness candidate | Unknown | Usage cannot reveal security or compliance need; add-on usage may be missing from reports; Copilot engagement proxy is weak (LC C6, C10) | Require flags or owner confirmation for security tags; treat Copilot readiness as a validation tag, not a license decision | Reported: CC 5, 6E; RS G5, G6; PRD FR-017 |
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

## Copilot, Teams, and Outlook Experience Fit

> [!IMPORTANT]
> Added in revision 2 (2026-12-10). This section is pending human review. It covers employees assessed by LicenseCreator, not the analyst. No row states a demonstrated benefit; each is a hypothesis to validate.

### Supported findings

* Microsoft documents Copilot capabilities in Teams meetings and Outlook mail; Premium grounds responses in the user's own work data (ML1).
* Every base plan in the sample qualifies for Copilot, so the open question is readiness and fit, not eligibility (RS R7; LC W1, W3).
* Teams is already part of most users' work: 27 of 33 Teams-licensed users are active (LC C4).
* Some users work outside Teams or Outlook: two use Zoom, one has no Teams by design, and one lacks their own mailbox (RS C20, C25).
* Copilot use is reported only for PowerPoint, for one user (RS C16).
* Governance gates any benefit: Copilot surfaces whatever a user can already access (RS W13, G6).

### Potential experiences and workflow fit

| Experience | Existing workflow it would sit in | Who it might fit | Supported | Not supported or blocking | Class |
|------------|-----------------------------------|------------------|-----------|---------------------------|-------|
| Teams meeting recap, transcript, and action items | Users already meet in Teams; Copilot works inside the meeting and its recap | Teams-active meeting organizers, including current holders (LC C4, C10) | Capability (ML1); Teams activity (LC C4) | Meeting volume is templated (LC C6); unsuitable for Zoom or no-Teams users (RS C20) | Assumed benefit |
| Outlook thread summary and drafting | Users already read and reply to mail in Outlook | Users with heavy mail workloads; not yet identified | Capability (ML1); mailbox prerequisite known (RS R7) | No email-workload analysis; shared-mailbox user has no own mailbox (RS C25) | Assumed benefit; Unresolved users |
| Work-grounded chat across mail, meetings, and files | Preparing for meetings or decisions that span sources | Executives and cross-functional roles (RS C26) | Premium capability (ML1); executives hold seats (RS C26) | Sensitive content may surface without remediation (RS W13); no usage evidence | Assumed benefit; governance-gated |
| Copilot Chat in Teams or Outlook for web, mobile, or frontline users | Mobile or browser work, sometimes on shared devices | Ten web or mobile-only users and four frontline-eligible users (LC C5; RS Finding 8) | Chat availability in Teams and Outlook (ML1) | Shared devices, small mailboxes, and task patterns are unstudied (RS FC5, FC7) | Unresolved |
| Existing PowerPoint use | Presentation work | One reported user (RS C16) | Reported use | Teams and Outlook use is unknown; benefit is unmeasured | Reported use; benefit Unresolved |

## Proposed Validation Research

> [!IMPORTANT]
> Added in revision 2 (2026-12-10). This section is pending human review. Recruitment involves real people: keep identities and per-user data in the approved evidence location, use concealed report exports (RS G7), and obtain participant consent before observation.

### Participants

* All four current Copilot holders, because they are the only users who can show actual Copilot behavior (RS C26)
* A subset of the 14 engagement-matched non-holders, treated as a low-confidence pool (LC C10)
* Contrast users: Zoom users, the no-Teams user, and web, mobile, or frontline users (RS C20; LC C5)
* Sensitive-data users with their security owner, for governance questions only (RS C24, G6)
* Reviewers from IT, security, HR, finance or procurement, and business owners who would decide Copilot assignments (CC 6E)

### Questions

* Which recurring Teams meeting and Outlook tasks consume the most time or rework for these roles?
* Do current holders use Copilot in Teams or Outlook, for which tasks, and how often?
* How much do users edit Copilot output before reusing or sending it?
* Where does Copilot fail to fit, such as Zoom meetings, shared devices, shared mailboxes, or mobile-only work?
* What content could surface to users that should not, and is remediation complete?
* Which tier and features would each candidate actually receive in this tenant?
* What evidence would reviewers need to approve, defer, or decline a Copilot seat?

### Methods

| Method | Purpose | Participants | Evidence produced |
|--------|---------|--------------|-------------------|
| Export the Copilot readiness and usage reports with names concealed | Replace the weak engagement proxy with Microsoft's signals | Admin data only (RS W14) | Aggregate eligibility, candidate flags, and feature usage |
| Contextual inquiry with screen-share | Observe real Teams meeting follow-up and Outlook triage with and without Copilot | Current holders; selected non-holders | Observed task steps, pain points, and workarounds |
| Two-week diary study | Capture task frequency and Copilot use in normal work | Current holders and a small pilot group | Reported frequency, tasks, and output reuse |
| Semi-structured interviews | Explain why Teams or Outlook features do or do not fit | Contrast users and frontline users | Reported fit and barriers |
| Data-access governance review before any pilot | Confirm oversharing risk is addressed | Security owner; sensitive-data users | Governance readiness decision |
| Reviewer walkthrough of a Copilot readiness batch | Test whether evidence supports a decision | Reviewers | Observed decision confidence and open questions |

### Evidence of success

The sponsor sets thresholds before the study (see Unresolved). Success is evidence, not a claimed benefit:

* Observed: participants complete a named Teams or Outlook task using Copilot output with limited correction, compared with their current method.
* Observed: Copilot use recurs across the study period in usage report aggregates, not just once after onboarding.
* Reported: participants name specific tasks that Copilot fits and those it does not.
* Observed: no unexpected sensitive content appears during the pilot, as confirmed by security.
* Observed: reviewers can approve, defer, or decline each candidate with stated reasons and fewer open questions.
* Benefits remain unconfirmed if evidence shows only activity. Activity is not ROI (CC 3).

## Revision Log

| Revision | Date | Change | Review status |
|----------|------|--------|---------------|
| 1 | 2026-12-10 | Created persona-mapping journey, experience outline, and pain points | Pending human review |
| 2 | 2026-12-10 | Added Copilot, Teams, and Outlook evidence to evidence sections; added Copilot readiness tag to stage 4; added experience-fit and validation-research sections | Pending human review |

## Human Review

> [!CAUTION]
> **Disclaimer:** This agent is an assistive coaching tool only. It does not conduct user research, observe stakeholders, or speak for the people whose problems you are designing for, and it does not replace primary research, direct stakeholder contact, design review, or product and strategy decision authority. Personas, problem statements, journey maps, empathy maps, concept tests, and other Design Thinking artifacts produced with this tool are scaffolding for your own research and synthesis — not substitutes for real stakeholder voice or observed behavior. Validate all AI-generated assumptions, personas, themes, and insights against actual stakeholders before treating any Design Thinking artifact as a basis for product, design, or strategy commitments. Outputs from this tool do not constitute validated research findings or design approval.

- [ ] Reviewed and validated by a qualified human reviewer
