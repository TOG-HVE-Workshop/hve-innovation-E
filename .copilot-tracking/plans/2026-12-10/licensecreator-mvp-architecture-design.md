<!-- markdownlint-disable-file -->
# Architecture Design Plan: LicenseCreator MVP (Review Assistant for J2)

Status: DRAFT for human review. These are architecture notes only: nothing is implemented, deployed, or published.

- [ ] Reviewed and validated by a qualified human reviewer

* Created: 2026-12-10
* Updated: 2026-12-18
* Aligned to: [licensecreator-mvp-plan.md](licensecreator-mvp-plan.md), phases P01 to P06
* Review record: [licensecreator-mvp-architecture-review.md](../../reviews/architecture/2026-12-10/licensecreator-mvp-architecture-review.md)
* Architecture diagram with trust boundaries: [licensecreator-mvp-architecture-diagram.md](licensecreator-mvp-architecture-diagram.md)
* Confirmed scope: the 35-user sample and an internal pilot only (PRD DD-001, plan D3). Emphasis on the Security, Reliability, and Cost Optimization pillars. Operational Excellence is covered for publication and supportability. Performance Efficiency is noted only.
* Data handling: aggregates and pseudonymous references only, per the session context's evidence boundary.

Labels used throughout: **[Fact]** cites a supplied artifact or Microsoft Learn page retrieved 2026-12-10. **[Decision]** is a confirmed user decision. **[Assumption]** is plausible but unverified. **[Open]** is an unresolved question.

## Solution Overview

The MVP has two trust zones joined by one controlled publishing step.

* **Local zone:** the analyst's machine, in VS Code or Codespaces. The deterministic engine reads the identifiable sample in place, writes the key map and identifiable outputs only to the ignored evidence `out/` folder, and renders a pseudonymized evidence pack. [Decision D1, D5; PRD NFR-008]
* **Microsoft 365 zone:** a restricted SharePoint library holds the pack, split by batch, and is permission-trimmed by Entra ID groups. A read-only declarative agent in Microsoft 365 Copilot grounds only on that library. [Decision D1, D4; PA-08]
* **Publishing step:** a human, with data-owner approval, uploads the pack and installs the agent. Until P05 and P06 gates pass, that means the synthetic sandbox only. [Plan P05, P06]

```mermaid
flowchart LR
    accTitle: LicenseCreator MVP logical architecture
    accDescr: The engine runs locally on sample exports and a dated catalog, renders a pseudonymized pack that a human publishes to a restricted SharePoint library, and a read-only Copilot declarative agent retrieves permission-trimmed cards for reviewers.
    subgraph local["Local analyst environment"]
        exports["Sample exports (evidence location, read in place)"]
        catalog["Dated catalog R1 to R9"]
        engine["Deterministic engine (Python)"]
        out["Ignored out/ folder: key map, identifiable outputs"]
        pack["Pseudonymized pack + workbook"]
    end
    subgraph m365["Microsoft 365 tenant"]
        lib["Restricted SharePoint library, per-batch Entra groups, sensitivity label"]
        agent["Review Assistant declarative agent, no actions"]
    end
    reviewer["Reviewer"]
    engine -->|reads| exports
    engine -->|applies| catalog
    engine -->|writes| out
    engine -->|renders| pack
    pack -->|human upload, owner-approved| lib
    reviewer -->|asks| agent
    agent -->|permission-trimmed retrieval| lib
    reviewer -->|records decision in| pack
```

**No Azure resources are needed for the MVP.** [Decision, derived from D1, D3, and PRD NFR-008] The engine runs locally, and grounding, permission enforcement, and hosting are Microsoft 365 platform capabilities. Azure hosting is a later-stage option (see the full-tenant note below).

## Phase Notes

### P01: Guardrails and foundations

* **Approach:** enforce the evidence boundary in the repository with an ignore rule and owner-approved untracking, synthetic fixtures, and an identifier scan. Keep licensing rules as dated, sourced data.
* **Trade-offs:**
  * Keeping rules as data rather than in code. It adds a loader and a staleness check, but rules can be re-verified without code changes (PRD NFR-004, G10).
  * Synthetic fixtures rather than the real sample in tests. They need hand-built structure, but no identifiers enter the repository.
* **Cloud architecture:** none.
* **Well-Architected:**
  * **Security:** this is a boundary control. The existing exposure (C27) needs the owner's PA-09 decision. No technical control fixes history.
  * **Reliability:** a stale catalog stops the run. Failing safely is preferred to a silently invalid recommendation.
  * **Cost:** negligible.

### P02: Deterministic assessment engine

* **Approach:** pure Python, reading input without modifying it, joining on normalized UPN, assigning salted pseudonymous keys, and evaluating rules in PA-02 precedence order. No model is used at runtime. [Decision D1]
* **Trade-offs:**
  * Deterministic rules rather than model-assisted classification. You get reproducibility (NFR-005), testability, and zero inference cost, but thresholds left undefined by PA-01 lower confidence instead of being "learned".
  * A salted key rather than a hash of the UPN. You need to manage the salt, but keys resist dictionary re-identification.
* **Cloud architecture:** none. The salt and key map stay local in the ignored `out/` folder. **[Open]** Where is the salt kept between runs (local secret store or owner-held file)?
* **Well-Architected:**
  * **Reliability:** deterministic output, and a missing signal is marked `unavailable` (PRD NFR-003).
  * **Security:** the answer key is isolated (DD-003), and notes are treated as data (G8).
  * **Cost:** no runtime cost.

### P03: Evidence pack and permission model

* **Approach:** one Markdown or `.docx` card per user, foldered by batch, plus methodology, catalog, and routing documents, all published to a restricted SharePoint library. Access to each batch folder goes to an Entra security group owned by that batch's owner role. [PA-08, PA-13]
* **Trade-offs:**
  * **Access by folder or library:**
    * Per-batch folders with unique permissions in one library are simpler, but break permission inheritance and are easier to misconfigure.
    * One library per batch gives cleaner isolation and more admin overhead (10 batches).
    * **[Open]** Which to use is a decision for the security and SharePoint admin. The design states both and recommends per-batch libraries if the admin overhead is acceptable.
  * **Pseudonymous cards rather than named cards.** Reviewers cannot identify a user from the card alone. Using the key map stays an offline step owned by the analyst. This deliberately reduces convenience.
  * **Card granularity:** one file per user gives precise citations and permission trimming at file level, but means 35 or more files to index.
* **Cloud architecture:** a SharePoint Online site with restricted membership, external sharing off, sharing links defaulting to specific people, and a sensitivity label and retention policy from Purview applied to the library. [PA-08, PA-13; Learn: Optimize SharePoint knowledge sources]
* **Well-Architected:**
  * **Security:** permission-aware retrieval depends entirely on correct SharePoint permissions. Microsoft documents that Copilot surfaces only what users can access and that loose permissions lead to oversharing. [Fact]
  * **Reliability [Assumption]:** newly uploaded files may take time to be indexed for Copilot retrieval. The pilot runbook should include a "pack is indexed" check before reviewers are invited.
  * **Cost:** the library uses existing SharePoint storage, so cost is negligible. Sensitivity labels and retention depend on the tenant's Purview licensing. **[Open]**

### P04: Review Assistant agent

* **Approach:** a declarative agent for Microsoft 365 Copilot, built with Microsoft 365 Agents Toolkit, using a SharePoint knowledge capability scoped to the library URL, with no API or MCP actions. [Decision D4; Learn: Declarative agent best practices]
* **Trade-offs:**

  | Option | Benefits | Costs | Disposition |
  |--------|----------|-------|-------------|
  | Declarative agent (selected) | Runs in Copilot's orchestrator; inherits permission trimming and Microsoft 365 compliance; no hosting; smallest surface | Less control over retrieval and prompts; answer behavior is nondeterministic; needs Copilot licensing or pay-as-you-go for tenant grounding | Selected for the MVP |
  | Custom engine agent (Azure-hosted, for example with Foundry IQ for retrieval) | Full control over retrieval, citations, and evaluation; model choice | Azure hosting, identity, operations, and cost; larger security surface; more to certify | Deferred |
  | No agent, workbook only | Lowest risk | Does not meet J2's "ask why" | Rejected by the user (D1) |

* **Cloud architecture:** Microsoft 365 Copilot orchestrator plus the agent package (app manifest, declarative agent manifest, and icons). Entra ID handles user identity. No backend service exists.
* **Well-Architected:**
  * **Security:**
    * The agent has no actions, so there is no write path (NFR-001).
    * Injection is mitigated by instructions plus P05 tests. Instructions alone are not a guarantee. **[Assumption]** Copilot's platform protections against injection apply but are not relied on.
  * **Reliability:**
    * Answers vary between runs. Mitigations are stable citation IDs, the "unknown → escalate" behavior, and three runs per evaluation case.
    * Grounding failures (no answer, or "Sorry, I wasn't able to respond") are possible when licensing is missing. A Microsoft Q&A answer reports this for unlicensed test accounts. [Fact, lower authority]
  * **Cost:**
    * Microsoft documents that agents grounded in tenant data (SharePoint, Graph) need the Microsoft 365 Copilot add-on license or a tenant with pay-as-you-go billing. [Fact; Learn: Agent capabilities and licensing models]
    * The cost driver is therefore reviewer licensing, not compute. See the cost comparison below.

### P05: Evaluation and responsible AI gates

* **Approach:**
  * Engine tests run offline in the local zone.
  * Agent evaluations run in an owner-approved sandbox tenant with a synthetic library, two test identities, and the agent installed for those identities only.
* **Trade-offs:**
  * A separate sandbox tenant rather than a restricted site in the production tenant. Isolation is strong, but licensing and setup may duplicate. **[Open]** Is a developer or sandbox tenant with Copilot or pay-as-you-go available?
  * Recorded transcripts are kept only in ignored output, which limits shared review but keeps the boundary.
* **Cloud architecture:** the sandbox tenant mirrors P03 and P04 using synthetic data only.
* **Well-Architected:**
  * **Security:** permission-trimming tests with two identities, injection tests, and identifier scans of handoffs.
  * **Reliability:** variance across three runs per case, and the gate reads "Not ready" if agent evaluations are blocked.
  * **Cost:** sandbox licensing or pay-as-you-go consumption. **[Open]**

### P06: Distribution readiness (provisional)

* **Approach:** assessments only, covered in the publication section below.
* **Cloud architecture:** the pilot target is the same tenant pattern as P03 and P04, in the production tenant, and needs every owner approval.
* **Well-Architected:** **Operational Excellence**, meaning supportability, ownership, and change control for the agent and catalog, is the main concern.

## Cost Comparison (Cost Optimization focus)

| Cost element | MVP pilot | Evidence |
|--------------|-----------|----------|
| Engine compute | None (local) | Plan P02 |
| SharePoint storage | Within existing quota | [Assumption] |
| Reviewer access to a SharePoint-grounded agent | Each reviewer needs a Microsoft 365 Copilot license, or the tenant enables pay-as-you-go | [Fact] Learn: licensing models; reviewer licenses unknown |
| Purview labels and retention | Depends on the tenant's existing licensing | [Open] |
| Azure | None | Design decision; Azure is deferred |

Trade-off: pay-as-you-go suits a small, short pilot with a few reviewers, while per-user licenses suit sustained use. **[Open]** Reviewer count, pilot duration, and price data. No price book exists (DD-006), so no figures are given.

## Publication Needs: Agent Store and Marketplace

The Marketplace and Agent Store are possible future distribution channels, not MVP targets. This section records only the product boundary and integration assumptions needed for solution review. It does not assess eligibility or readiness. The current Microsoft guidance, Partner Center state, and tenant feasibility remain unverified and must be checked during [P06-T02](licensecreator-mvp-plan.md).

**Provisional Marketplace model:** use a SaaS offer with Microsoft 365 app integration as the working hypothesis for a future commercial product. This is not a confirmed product or commercial decision. The MVP has no hosted service or customer-deployed Azure infrastructure, so an Azure Managed Application is not the current assumption. The sponsor must confirm or replace this model before any publication planning.

**Potential companion experience:** the read-only Review Assistant declarative agent could be a Microsoft 365 Copilot companion for reviewers. It is not a required MVP distribution deliverable, and its availability through the Agent Store is unverified.

| Boundary or contract | MVP design and limit |
|----------------------|----------------------|
| **Product boundary** | LicenseCreator is the local deterministic assessment engine and pack/workbook generator. The potential Microsoft 365 companion is a separately installed, read-only agent in the customer's tenant. Marketplace and Agent Store are distribution channels, not runtime components. No hosted SaaS product is designed in this plan. |
| **API and integration** | No API, Graph integration, MCP action, or external service connects the MVP components. The handoff is a human-approved pseudonymized evidence pack containing stable evidence IDs for citations. Any future service API, schema, versioning, and error contract remain undecided. |
| **Identity** | The analyst uses the local environment. Entra ID authenticates reviewers to Microsoft 365 Copilot and SharePoint. The MVP defines no application or service identity. Identity, consent, and tenant-onboarding requirements for a future SaaS offer are unresolved. |
| **Permissions** | SharePoint access controls and Entra groups scope reviewers to authorized batches; retrieval must respect those permissions. The isolation pattern, named batch owners, and SharePoint administration are unresolved. No permission boundary is claimed until P05 tests and required owner approvals pass. |
| **Data** | Identifiable source exports and the pseudonymization key remain in the approved evidence location and local processing boundary. Only the approved pseudonymized pack may cross into the restricted SharePoint library. No raw exports, key map, or user identifiers are sent to the agent. The data schema, residency, retention, and tenant-isolation contract for a future commercial service are unresolved. |
| **Deployment and support** | The MVP has no customer-deployed Azure resources, production tenant changes, or publication. A future commercial deployment, support owner, and operational responsibilities have not been selected. |

| Assumption or unresolved decision | Owner | Route |
|----------------------------------|-------|-------|
| SaaS with Microsoft 365 app integration remains the preferred Marketplace working model; sponsor confirmation is required. | Sponsor | P06-T02 |
| The Review Assistant may be a companion experience, subject to tenant policy and current Agent Store requirements. | Product owner, tenant admin | P06-T01, P06-T02 |
| A commercial path needs a defined customer-tenant identity, API or file contract, permissions, isolation, data residency, and support boundary. | Sponsor, technical lead, security, tenant admin | Future product decision; assess only the gaps in P06-T02 |
| The internal pilot remains the only target until the sponsor approves a scope change. | Sponsor | D3; P06-T01 |

Offer validation, pricing and monetization, Partner Center configuration, package preparation, certification, and rollout are deferred to the [Partner Workshop Publishing Follow-Up](../../../docs/getting-started/partner-workshop-publishing.md). No publication or eligibility claim is made here.

## Microsoft IQ Assessment

Microsoft Learn describes Microsoft IQ as an enterprise intelligence layer made up of Work IQ, Foundry IQ, Fabric IQ, and Web IQ. [Fact, retrieved 2026-12-10; Fabric IQ is labeled preview]

| IQ workload | What it provides | Relevance to the MVP | Disposition |
|-------------|------------------|----------------------|-------------|
| **Work IQ** | Permission-aware context from Microsoft 365 work data (email, meetings, files, chats) for agents, through A2A, MCP, and REST. Usage is independent of Copilot licensing and billed by usage. [Fact] | The agent deliberately grounds **only** on the curated pack. Broad Work IQ context could pull in reviewers' unrelated mail or chats and dilute citations. However, usage-based billing could be a licensing path for reviewers. **[Open]** Does Work IQ's billing model apply to a declarative agent's SharePoint grounding? Unverified. | Not adopted for the MVP. Revisit the licensing angle in P06-T01. |
| **Foundry IQ** | Knowledge retrieval APIs across Azure, SharePoint, OneLake, and the web, with permission-aware access. [Fact] | This is the retrieval layer for a **custom engine agent** alternative. It gives more control over retrieval and evaluation, at the cost of Azure hosting. | Deferred. A candidate for a later hosted or commercial design. |
| **Fabric IQ** | Business semantics (ontologies, semantic models) over OneLake and Power BI. [Fact; preview] | For a **full-tenant** stage, a license and usage ontology (User, SKU, Capability, Rule) could replace the engine's ad hoc joins and feed analytics. There is no need at 35 users. | Out of scope. Note it for the full-tenant phase (PRD OQ-009). |
| **Web IQ** | Web context | Could conflict with the "answer only from the pack" contract | Not adopted. Web grounding should be off for the agent. **[Open]** Confirm the declarative agent manifest disables web search. |

Conclusion: Microsoft IQ creates **no new MVP requirement**. Two implications deserve tracking:

1. **Licensing:** whether usage-based IQ billing changes reviewer access costs (an Open question).
2. **Later architecture:** Foundry IQ and Fabric IQ are the natural building blocks if the product becomes a hosted, full-tenant, or commercial service.

## Full-Tenant Note (out of scope, for orientation only)

Not designed here (DD-001). Likely changes at full-tenant scale:

* Exports obtained via Graph reports API with concealment.
* An engine hosted in Azure with managed identity.
* Pack generation per tenant.
* A possible Fabric IQ ontology.
* Performance targets (OQ-009).

## Assumptions

* A1: Agents Toolkit local validation runs without a tenant.
* A2: SharePoint indexing delay for new files is short enough for a pilot runbook check.
* A4: The reviewers' tenant has Purview labeling.
* A5: Copilot's platform protections against injection exist but are not relied on.

## Open Questions

| ID | Question | Owner | Affects |
|----|----------|-------|---------|
| AQ1 | Batch isolation: per-batch libraries or per-batch folders with unique permissions? | Security, SharePoint admin | P03-T02 |
| AQ2 | Reviewer access: Copilot licenses or pay-as-you-go? How many reviewers, and for how long? | Tenant admin, sponsor | P04, P05, P06-T01 |
| AQ3 | Is a sandbox tenant with Copilot grounding available? | Technical lead | P05 |
| AQ4 | Where is the pseudonymization salt kept? | Data owner | P02-T01 |
| AQ5 | Can the declarative agent disable web grounding? | Implementer | P04-T01 |
| AQ6 | Does usage-based IQ or Copilot billing cover SharePoint grounding for this agent? | Licensing owner | Cost |
| AQ7 | Does the sponsor confirm SaaS with Microsoft 365 app integration as the provisional Marketplace model, or select a different model? | Sponsor | P06-T02 |
| AQ8 | Is Purview labeling and retention licensing available in the tenant? | Security | P03-T02 |
| AQ9 | What customer-tenant identity, API or file contract, permissions, isolation, and data-residency boundaries would a commercial product require? | Sponsor, technical lead, security, tenant admin | Future product decision; P06-T02 records only known gaps |
| AQ10 | Can the Review Assistant be offered as a companion experience under current tenant policy and Agent Store guidance? | Product owner, tenant admin | P06-T01, P06-T02 |

## Sources

* [licensecreator-mvp-plan.md](licensecreator-mvp-plan.md), [licensecreator-mvp-backlog/issues-plan.md](licensecreator-mvp-backlog/issues-plan.md)
* [LicenseCreator-session-context.md](../../research/2026-12-10/LicenseCreator-session-context.md), [PRD-LICENSECREATOR-001](../../prd-sessions/licensecreator.md), [experience-draft.md](../../dt/XTRA/experience-draft.md), [map-journey.md](../../ux-artifacts/xtra/license-persona-mapping/map-journey.md), [context research](../../research/2026-12-10/licensecreator-context-discovery-research.md)
* Microsoft Learn, retrieved 2026-12-10 (re-verify before relying on these):
  * [Agent capabilities and licensing models](https://learn.microsoft.com/plugins/prerequisites#agent-capabilities-and-licensing-models)
  * [Declarative agent best practices](https://learn.microsoft.com/plugins/declarative-agent-best-practices)
  * [Optimize SharePoint knowledge sources](https://learn.microsoft.com/copilot/employee-self-service/declarative-agent-optimize-sharepoint)
  * [Confirmation prompts](https://learn.microsoft.com/plugins/plugin-confirmation-prompts)
  * [Publish agents to your organization](https://learn.microsoft.com/plugins/publish-plugin-organization)
  * [Copilot Agent Store management](https://learn.microsoft.com/copilot/manage/copilot-agent-store)
  * [Agent Store validation guidelines](https://learn.microsoft.com/microsoftteams/platform/concepts/deploy-and-publish/appsource/prepare/review-copilot-validation-guidelines)
  * [Certification policies 1140](https://learn.microsoft.com/legal/marketplace/certification-policies#1140-apps-and-agents-for-microsoft-365-and-copilot)
  * [SaaS offer: Microsoft 365 app integration](https://learn.microsoft.com/partner-center/marketplace-offers/create-new-saas-offer#configure-microsoft-365-app-integration)
  * [What is Foundry IQ?](https://learn.microsoft.com/azure/foundry/agents/concepts/what-is-foundry-iq)
  * [Work IQ overview](https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/)
  * [What is Fabric IQ?](https://learn.microsoft.com/fabric/iq/overview)
