---
ms.date: 2026-12-18
---

# License review prototype design notes

## Evidence basis

* The first-pass flow follows J2 in the approved LicenseCreator PRD: a reviewer opens a batch, examines a recommendation, records confirm/reject/needs-info, and may escalate.
* The primary prototype user is a license assessment reviewer. This remains an assumption until stakeholder observation or interviews validate it.
* The approved workshop context describes the data, use case, and acceptance criteria. It does not supply observed reviewer behavior.

## User flow

1. Entry: the reviewer sees a synthetic review batch and can search by synthetic key, label, or change type.
2. Lookup: selecting a synthetic user opens the recommendation detail.
3. Review: the user sees current and proposed values, change type, confidence, four-part rationale, evidence classes, and validation questions.
4. Decision: the reviewer chooses Confirm, Reject, or Needs info and can add a note.
5. Validation: Confirm can proceed without a note; Reject and Needs info require a note.
6. Completion: success is local and explicitly states that no tenant or external system changed.
7. Cancellation: the reviewer can keep editing or clear the unsaved decision.
8. Error: the prototype can arm a mock save failure to demonstrate recoverable error copy.

## Acceptance criteria

* Primary navigation and all actions are reachable by keyboard.
* The search input has a visible label and updates a text summary.
* Status and change type are written as text rather than color alone.
* Error and success states use plain language and appropriate live-region roles.
* At 200% text zoom or narrow width, the layout reflows to a single column.
* No real identifier, report value, price, catalog entitlement, or tenant status is represented.
* No authentication or authorization behavior is implied.

## Out of scope

* Production authentication or authorization guarantees
* Live tenant data or writes
* AI-generated recommendations
* Production performance, security, or regulatory guarantees
* Billing, activation, deployment, and publishing
* Final framework, component library, or license catalog decisions

## Prototype assumptions

* A batch-list and detail layout will make review decisions easier to inspect than one wide row.
* Text evidence classes and open questions are necessary to prevent a user from overlooking uncertainty.
* Stakeholders will need to validate the reading order, decision language, and handling of long rationale.

## Next stakeholder review

Show this flow to a license reviewer and a designated SME. Validate:

* Whether the batch is the correct entry point.
* Whether each evidence label is understandable.
* Whether the decision choices match the client's approval workflow.
* Whether the success and error copy is sufficient.
* Which information must remain visible at 200% zoom or with assistive technology.
