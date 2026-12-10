<!-- markdownlint-disable-file -->
# Architecture Diagram: LicenseCreator MVP Architecture

Status: DRAFT for human review. The diagram is drawn from the architecture design plan, which is itself still pending human review. It shows the planned design; nothing is deployed.

- [ ] Reviewed and validated by a qualified human reviewer

* Date: 2026-12-10
* Source design: [licensecreator-mvp-architecture-design.md](licensecreator-mvp-architecture-design.md)
* Review record: [licensecreator-mvp-architecture-review.md](../../reviews/architecture/2026-12-10/licensecreator-mvp-architecture-review.md)
* Implementation plan: [licensecreator-mvp-plan.md](licensecreator-mvp-plan.md)
* Data handling: no names, UPNs, per-user rows, prices, or tenant identifiers appear in this diagram.

## Diagram

```mermaid
flowchart LR
    accTitle: LicenseCreator MVP architecture with trust boundaries
    accDescr: An analyst runs a local engine on identifiable exports inside the evidence boundary; a pseudonymized pack is published with data-owner approval to a restricted SharePoint library in the Microsoft 365 tenant, where a read-only Copilot agent answers reviewers with permission-trimmed retrieval; agent evaluations run in a separate synthetic sandbox tenant.

    analyst["License assessment analyst<br/>(role is an assumption, PRD A-001)"]
    reviewer["Client reviewer<br/>(IT, security, HR, finance, business owner)"]
    dataowner["Data owner<br/>(approves publishing, PA-08)"]
    batchowner["Batch owner role<br/>(names pending, OQ-005)"]
    learn["Microsoft Learn licensing pages<br/>(cited sources for the catalog)"]

    subgraph local["Trust boundary 1: local analyst environment (VS Code or Codespaces)"]
        subgraph evidence["Trust boundary 2: approved evidence location (identifiable data, git-ignored)"]
            exports["Usage exports and client user list<br/>(read in place)"]
            out["out/ folder<br/>key map and identifiable outputs"]
            salt["Pseudonymization salt<br/>(location unresolved, AQ4)"]
        end
        subgraph repo["src/licensecreator/ (repository, no identifiers)"]
            catalog["Dated catalog<br/>rules R1 to R9"]
            engine["Deterministic engine<br/>(Python, no model)"]
            renderer["Pack renderer"]
            agentpkg["Agent package<br/>(Agents Toolkit, no actions)"]
            evals["Evaluation harness"]
        end
        pack["Pseudonymized evidence pack<br/>cards, methodology, catalog, routing,<br/>review workbook"]
    end

    subgraph tenant["Trust boundary 3: Microsoft 365 tenant (pilot, gated in P06)"]
        entra["Entra ID<br/>per-batch security groups"]
        library["Restricted SharePoint library<br/>sensitivity label, retention, no external sharing<br/>(folder vs library isolation unresolved, AQ1)"]
        copilot["Microsoft 365 Copilot<br/>Review Assistant declarative agent<br/>(read-only, web grounding off: to confirm, AQ5)"]
    end

    subgraph sandbox["Trust boundary 4: sandbox tenant (synthetic data only, P05, approval pending)"]
        sblib["Synthetic library"]
        sbagent["Review Assistant agent<br/>installed for two test identities"]
    end

    analyst -->|runs| engine
    engine -->|reads| exports
    engine -->|applies| catalog
    catalog -.->|cites| learn
    engine -->|uses| salt
    engine -->|writes| out
    engine -->|feeds| renderer
    renderer -->|renders| pack
    pack -->|"manual upload after approval<br/>(human step, not automated)"| library
    dataowner -.->|approves| library
    analyst -->|installs with admin approval| copilot
    agentpkg -->|packaged into| copilot
    entra -->|trims access to| library
    reviewer -->|asks why| copilot
    copilot -->|"permission-trimmed retrieval<br/>(indexing delay is an assumption)"| library
    reviewer -->|records confirm, reject, needs-info| library
    copilot -->|drafts escalation handoff| reviewer
    reviewer -->|"sends handoff<br/>(channel unresolved)"| batchowner
    evals -.->|tests offline| engine
    evals -.->|tests| sbagent
    sbagent -->|retrieves| sblib
```

Key: solid arrows are data flows or actions, pointing from the actor to what it acts on. Dotted arrows are tests, approvals, and citations. Nested boxes are the documented trust boundaries.

## Trust Boundaries

| Boundary | Documented in | What crosses it |
|----------|---------------|-----------------|
| 1. Local analyst environment | Design plan, Solution Overview | The pseudonymized pack leaves by manual upload only |
| 2. Approved evidence location | Session context, Evidence Boundary; plan P01-T01, P02-T01 | Nothing identifiable leaves. The engine reads in place and writes only to `out/` |
| 3. Microsoft 365 tenant | Design plan P03, P04; PA-08, PA-13 | Pack in (owner-approved); reviewer questions and answers inside Copilot |
| 4. Sandbox tenant | Plan P05 Dependencies; design plan P05 | Synthetic data and the agent package only |

## Assumptions and Unresolved Details

These are labelled in the diagram and are not confirmed design:

* The analyst's role title (PRD A-001).
* Where the pseudonymization salt is kept (AQ4).
* Per-batch folders or per-batch libraries for isolation (AQ1).
* Whether web grounding can be turned off for the agent (AQ5).
* SharePoint indexing delay before reviewers are invited (design assumption A2).
* The channel reviewers use to send escalation handoffs (plan P04-T02; owner to confirm in P06-T01).
* Batch owner names (PRD OQ-005).
* Sandbox tenant availability and reviewer Copilot licensing (AQ2, AQ3). Not drawn, because they affect whether flows work, not which flows exist.

## Not Shown

The design does not include these, so they are left out rather than drawn as assumptions:

* Azure resources (none in the MVP).
* Work IQ, Foundry IQ, Fabric IQ, and Web IQ (not adopted for the MVP).
* Agent Store or Marketplace publication (assessment only, P06-T02).
