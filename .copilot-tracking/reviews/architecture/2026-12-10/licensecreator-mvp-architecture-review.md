<!-- markdownlint-disable-file -->
# Architecture Review Record: LicenseCreator MVP Review Assistant

Status: DRAFT for human review.

- [ ] Reviewed and validated by a qualified human reviewer

**Architecture design plan (detailed notes per phase, publication needs, and the Microsoft IQ assessment):** [.copilot-tracking/plans/2026-12-10/licensecreator-mvp-architecture-design.md](../../../plans/2026-12-10/licensecreator-mvp-architecture-design.md)

**Architecture diagram with trust boundaries:** [.copilot-tracking/plans/2026-12-10/licensecreator-mvp-architecture-diagram.md](../../../plans/2026-12-10/licensecreator-mvp-architecture-diagram.md)

## Review Identity and Confirmed Scope

* Review slug: `licensecreator-mvp`
* Review date: `2026-12-10`
* System or decision under review: the LicenseCreator MVP. A local deterministic engine, a pseudonymized evidence pack in a restricted SharePoint library, and a read-only Microsoft 365 Copilot declarative agent serve PRD journey J2. Architecture covers plan phases P01 to P06.
* Confirmed focus areas (user, 2026-12-10): Security, Reliability, Cost Optimization. The scale is the 35-user sample with an internal pilot. The output locations are the plans and reviews roots.
* Review participants and decision owners: the reviewer is an AI assistant. Decision owners are the user and sponsor, the data owner, security, the tenant admin, and the licensing owner.

## Evidence Sources and Research Artifacts

| Evidence ID | Source or artifact | Evidence state | Review use |
|-------------|--------------------|----------------|------------|
| E1 | .copilot-tracking/research/2026-12-10/LicenseCreator-session-context.md | verified (draft, pending human review) | Evidence boundary, output roots |
| E2 | .copilot-tracking/prd-sessions/licensecreator.md | verified (status draft; approval pending) | Requirements, constraints |
| E3 | .copilot-tracking/plans/2026-12-10/licensecreator-mvp-plan.md | verified (critique resolved) | Phases, decisions D1 to D5 |
| E4 | .copilot-tracking/dt/XTRA/experience-draft.md | verified (draft) | Harms, RAI and A11Y requirements |
| E5 | .copilot-tracking/ux-artifacts/xtra/license-persona-mapping/map-journey.md | unverified (validation record not attached) | PA-08, PA-13, PA-15 |
| E6 | Microsoft Learn, Agent capabilities and licensing models (retrieved 2026-12-10) | verified at retrieval; re-verify | Cost, licensing |
| E7 | Microsoft Learn, Optimize SharePoint knowledge sources; Declarative agent best practices (2026-12-10) | verified at retrieval | Security, permission trimming |
| E8 | Microsoft Learn, Agent Store validation guidelines; Certification policies 1140; Publish to organization (2026-12-10) | verified at retrieval; full content not assessed | Publication |
| E9 | Microsoft Learn, Foundry IQ, Work IQ, Fabric IQ overviews (2026-12-10) | verified at retrieval; Fabric IQ preview | Microsoft IQ assessment |
| E10 | Microsoft Q&A answer: SharePoint-grounded declarative agents fail without a Copilot license | unverified (lower authority) | Reliability |

## Context, Constraints, and Assumptions

| ID | Type | Statement | Evidence IDs | Status or owner |
|----|------|-----------|--------------|-----------------|
| CTX-1 | verified-context | Identifiable evidence must stay in the approved location, and the sample is already committed | E1, E3 | PA-09 owner decision open |
| CTX-2 | constraint | No tenant writes. The agent is read-only. | E2, E3 | Decided (D4) |
| CTX-3 | constraint | Sample only, internal pilot | E2, E3 | Decided (DD-001, D3) |
| CTX-4 | verified-context | Agents grounded on SharePoint need a Copilot license or pay-as-you-go | E6 | Verified 2026-12-10 |
| CTX-5 | verified-context | Copilot surfaces only content the user can access, so loose permissions cause oversharing | E7 | Verified |
| CTX-6 | assumption | SharePoint indexing delay for new pack files is acceptable for a pilot | none | Implementer to check |
| CTX-7 | assumption | Agents Toolkit validation runs without a tenant | none | Implementer |
| CTX-8 | assumption | Copilot platform protections against injection exist but are not relied on | none | Security |

## Pillar Findings and Non-Findings

| Focus area or pillar | Disposition | Evidence IDs | Finding, non-finding, or unassessed limit | Priority |
|----------------------|-------------|--------------|-------------------------------------------|----------|
| Security: evidence boundary | finding | E1, E3 | The existing exposure in history cannot be fixed technically. The design contains new data with keys, an ignored `out/` folder, and scans, but PA-09 must be decided first. | high |
| Security: permission-aware retrieval | finding | E5, E7 | Retrieval isolation depends entirely on SharePoint permissions. Per-batch folders with unique permissions are prone to errors. Per-batch libraries isolate better (AQ1). | high |
| Security: injection and output leakage | no-finding (mitigated by design) | E3, E4 | No actions, notes treated as data, handoff scans, and P05 injection tests. Residual risk is model behavior. | medium |
| Security: re-identification | finding | E3 | Pseudonymous cards can still identify people through unique department and title combinations. The design generalizes attributes. The data owner should review a sample card. | medium |
| Reliability: engine | no-finding | E2, E3 | Deterministic, missing signals marked unavailable, stops on a stale catalog. | low |
| Reliability: agent answers | finding | E3, E10 | Answers vary between runs, and grounding fails without licensing. Mitigated by stable IDs, escalation on unknowns, three runs per case, and a licensing check before evaluation. | medium |
| Reliability: indexing and publishing | finding | none | No step confirms the pack is indexed before reviewers are invited (CTX-6). Add a runbook check. | medium |
| Cost: compute | no-finding | E3 | The design has no Azure resources and no runtime model cost in the engine. | low |
| Cost: reviewer access | finding | E6 | Licensing is the cost driver: per-user Copilot licenses or pay-as-you-go. With no price book (DD-006), figures cannot be given. Reviewer count is unknown (AQ2). | high |
| Operational excellence (publication, supportability) | finding (outside focus; requested by the user) | E8 | A support owner, runbook, and change control are needed for the pilot. Agent Store and Marketplace have structural gaps: single tenant, sample data, no Partner Center evidence. | medium |
| Performance efficiency | unassessed | none | Not relevant at 35 users. Deferred to full tenant (OQ-009). | not-applicable |

## Options, Drivers, Trade-Offs, and Research Recommendation

### Decision Drivers

* Grounded, cited answers with no tenant writes (D1, D4)
* Permission-aware retrieval for each batch (PA-08, PA-13)
* Minimal operational surface for a workshop MVP
* No fabricated cost (DD-006)

### Candidate Options

| Option | Benefits | Trade-offs | Evidence IDs | Current disposition |
|--------|----------|------------|--------------|---------------------|
| Declarative agent on a SharePoint library | Inherits permission trimming and compliance; no hosting | Less control over retrieval; nondeterministic answers; licensing required | E6, E7 | selected |
| Custom engine agent on Azure with Foundry IQ retrieval | Full control and model choice | Hosting, identity, operations, cost, larger attack surface | E9 | viable later; deferred |
| Workbook only, with no agent | Lowest risk | Does not meet J2 | E3 | rejected (D1) |
| Work IQ broad grounding | Rich context; usage billing | Breaks "answer only from the pack"; scope creep | E9 | rejected for MVP |
| Fabric IQ ontology | Business semantics at scale | Preview; unnecessary for 35 users | E9 | deferred to full tenant |

### Research Recommendation

* Recommendation: keep the declarative agent over a restricted library with per-batch access. Run the engine locally with no Azure resources. Treat Microsoft IQ as having no MVP requirement.
* Evidence IDs: E3, E6, E7, E9
* Confidence: medium. Licensing and tenant feasibility are unverified.
* Rejected-alternative rationale: see Candidate Options.
* Unresolved trade-offs: folder versus library isolation (AQ1); licenses versus pay-as-you-go (AQ2).

## Reviewer Disposition

| Recommendation or field | Disposition | Rationale | Decision owner |
|-------------------------|-------------|-----------|----------------|
| Declarative agent over a restricted library | accepted | Matches D1 and D4 and existing plan P04 | User (confirmed D1) |
| No Azure resources for the MVP | accepted | Local engine; Microsoft 365-native grounding | User |
| Per-batch libraries instead of folders | deferred | Admin overhead against isolation | Security, SharePoint admin |
| Microsoft IQ adoption | deferred | No MVP need; revisit for licensing and full tenant | Sponsor |
| Commercial publication | deferred | Conflicts with D3; needs a sponsor decision | Sponsor |

## Recommendations and Priorities

| Priority | Recommendation | Evidence IDs | Owner | Next action |
|----------|----------------|--------------|-------|-------------|
| high | Decide PA-09 before any commit | E1, E3 | Repository owner, data owner | Record the decision |
| high | Choose the batch isolation model, then have security review the library design | E5, E7 | Security | Answer AQ1 in P03-T02 |
| high | Confirm the reviewer access model and the sandbox's Copilot grounding | E6, E10 | Tenant admin | Answer AQ2 and AQ3 |
| medium | Add a "pack indexed" readiness check to the pilot runbook | none | Implementer | Add to the P06-T01 checklist |
| medium | Confirm the agent manifest disables web grounding | E9 | Implementer | Answer AQ5 in P04-T01 |
| medium | Data owner reviews a sample card for re-identification | E3 | Data owner | Before the P05 upload |
| low | Name a support owner and runbook for the pilot | E8 | Sponsor | P06-T01 |

## Escalations and Human Decision Owners

| Escalation | Why human judgment is required | Decision owner | Required evidence or action |
|------------|--------------------------------|----------------|-----------------------------|
| PA-09 history exposure | Legal and privacy judgment | Repository owner, data owner | Recorded decision |
| Reviewer licensing spend | Budget beyond the estimate; no price book | Sponsor, finance | Reviewer count, price data |
| Commercial intent (Agent Store or Marketplace) | Business strategy; reverses D3 | Sponsor | A go or no-go decision |
| Employee notice and contest (RAI-12) | Organizational and ethical judgment | Sponsor | A recorded decision |

## ADR Links

| Significant decision | ADR path | Status | Authority note |
|----------------------|----------|--------|----------------|
| Declarative agent over a restricted SharePoint library, with no Azure for the MVP | `docs/decisions/2026-12-10-licensecreator-agent-architecture.md` | planned | The ADR and its human decision owner remain authoritative. |
| Batch isolation model (AQ1) | `docs/decisions/2026-12-10-licensecreator-batch-isolation.md` | planned (after AQ1) | The ADR and its human decision owner remain authoritative. |

## Limits and Unassessed Areas

* Microsoft Learn content was retrieved on 2026-12-10 by search excerpt. The full Agent Store guidelines and policy 1140 were not assessed.
* Tenant state, Partner Center state, reviewer licensing, and Purview licensing are unknown.
* Performance efficiency was not assessed (out of scope).
* Whether usage-based billing covers this agent's SharePoint grounding (AQ6) is unresolved.
