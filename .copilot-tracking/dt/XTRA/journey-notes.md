---
title: "XTRA journey notes"
description: "Proposed LicenseCreator assessment journey and open decisions."
---

## Evidence record

* Date: 2026-12-10
* Evidence type: Draft PRD journey and requirement review
* Source: [LicenseCreator PRD](../../prd-sessions/licensecreator.md), version 0.1.0
* Status: Reported proposals and decisions; user behavior remains unobserved

## Proposed user flow

Reported in PRD J1 through J4; this sequence is a proposed PoC journey, not
validated behavior:

1. The analyst supplies sample exports and runs an assessment.
2. The analyst reviews data-quality issues and investigates conflicts.
3. Reviewers examine grouped recommendations, their evidence, and validation
   questions, then record a response.
4. The analyst exports a workbook for human review; Copilot readiness is
   assessed separately.

The [journey map](../../ux-artifacts/xtra/license-assessment/map-journey.md)
records stage-specific evidence and validation priorities.

## Pain points and risks

* Reported: Manual report joins and reliance on usage alone can obscure
  requirements.
* Reported: Missing or contradictory data can make recommendations uncertain.
* Assumed: Reviewers may struggle to coordinate exceptions and approvals;
  observe the process before treating this as a user finding.

## Decisions and open questions

* Reported: The draft limits the PoC to the sample and recommendations only;
  no live tenant changes are in scope (PRD DD-001 and DD-005).
* Reported: Cost remains `TBD` without a verified price book (PRD DD-006).
* Open question: Who is authorized to approve changes and resolve exceptions
  (PRD OQ-005)?
* Open question: Which accessibility standard and approved output location apply
  (PRD OQ-008 and OQ-011)? Decided by owner-validated PA-07 and PA-08.
* Reported, 2026-12-10: The practitioner reported owner validation of
  answers PA-01 to PA-15. They are recorded with the gaps that remain open in the
  [persona-mapping experience draft](../../ux-artifacts/xtra/license-persona-mapping/map-journey.md).

* Proposed, 2026-12-10: The [experience draft](experience-draft.md) plans the
  flow and screens it for responsible AI harms, requirements, and mitigations.
  Pending human review.

## Sketches

The `screens` folder is reserved for lo-fi sketches or annotated mockups.
No sketch or Figma link has been supplied or validated. Do not copy protected
data into future artifacts; reference an approved source location instead.
