# HVE Workshop Context: Microsoft 365 User-to-License Optimization

## 1. Executive context
This High Value Engineering (HVE) workshop will prototype an evidence-based Microsoft 365 licensing assessment workflow in Visual Studio / VS Code. The client wants to map each employee to the most appropriate Microsoft 365 base license and necessary add-ons using actual application engagement, role, department, device and security requirements, mailbox/storage needs, and total cost. The aim is **not** simply to downgrade everyone: it is to find the lowest-cost *valid* entitlement combination that preserves required productivity, security, compliance, and operational capabilities.

This scenario follows the same approach used for the Nickel Asia Corporation (NAC) license renewal assessment, but the supplied workshop inputs are a **35-user sample** in the Northwind PH example tenant, not a verified production-wide population. The client expects explainable user-level recommendations, persona groupings, quantified financial impact when pricing is provided, and a separate assessment of Microsoft 365 Copilot suitability.

## 2. Business problem
Licenses have often been assigned by historic practice, broad job category, or individual requests, rather than continually validated against current needs. As a result:
- Users may have costly enterprise suites despite only needing browser-based applications.
- Some users genuinely require higher tiers due to mailbox capacity, desktop applications, device management, privileged identity, information protection, or compliance.
- Standalone add-ons may overlap with suite capabilities; the right decision depends on **combined cost and entitlements**, not base SKU alone.
- Teams-inclusive, no-Teams, Teams Essentials, Phone, Power BI, Project, Visio, and Copilot combinations complicate comparisons.
- Frontline, mobile, shared-device, and inactive or deleted accounts need different treatment.
- Usage reports alone do not reveal all business-critical requirements; client-supplied role and risk context must be incorporated.
- Stakeholders need an auditable rationale for each proposed change and a way to flag assumptions rather than silently treating incomplete evidence as fact.

## 3. Goal and success criteria
**Primary goal:** Produce a defensible user-to-product-license mapping for all 35 sample users, including current and recommended base licenses and add-ons, reasons, confidence, risks, and client validation questions.

Success means the prototype can:
1. Ingest all available input workbooks and normalize users using User Principal Name (UPN), with cautious display-name fallback.
2. Preserve the original input files and record source lineage, report dates, and missing/conflicting fields.
3. Infer usage personas (desktop-heavy, web-only, Teams-intensive, no Teams, frontline/mobile, managed-device, high-mailbox, privileged, sensitive-data, inactive, etc.).
4. Determine minimum required capabilities first, then compare eligible license bundles and add-ons.
5. Recommend retain, upgrade, downgrade, switch variant, consolidate add-ons, or reclaim/review.
6. Show transparent reasoning and explicitly identify cases needing client confirmation.
7. Calculate current vs. proposed recurring cost and savings **only from an explicit price book** with currency, region, billing term, effective date, and appropriate tax assumptions. If absent, mark savings as TBD, not zero.
8. Provide an optional Copilot candidate/readiness assessment based on work patterns and confirmed use cases, without equating high activity with guaranteed ROI.
9. Produce a reproducible workbook and executive summary with grouped decision batches.

## 4. Supplied workshop inputs
All files are expected in the `m365-usage-reports` workshop input folder. Do not assume file names or sheet names beyond those actually found; enumerate and validate them.

| Input | Main contribution |
|---|---|
| `Client User List - Sample 35 Users (v2).xlsx` | UPN, name, department, role; `Client Input Answers` adds executive/admin/sensitive-data/phone/BI/device/frontline flags, client notes, current license, and **expected license and scenario tests**. |
| `Office365ActiveUserDetail12_4_2026 9_02_11 AM.xlsx` | Assigned products, workload entitlement flags, last activity, deleted status. |
| `ProPlusUsageUserDetailV212_4_2026 9_02_37 AM.xlsx` | Office app and platform usage: desktop, web, mobile, Windows/Mac. |
| `TeamsUserActivityUserDetail12_4_2026 9_03_40 AM.xlsx` | Teams chats, calls, meetings, activity and license signals. |
| `EmailActivityUserDetail12_4_2026 9_03_05 AM.xlsx` | Email sends, receives, reads and meeting activity. |
| `MailboxUsageDetail12_4_2026 9_05_10 AM.xlsx` | Mailbox storage in bytes, quota, archive, item count. |
| `OneDriveUsageAccountDetail12_4_2026 9_04_02 AM.xlsx` | File counts, active files, storage, account activity. |
| `use case context.txt` | Short original statement of licensing, security/compliance and Copilot-readiness objectives. |

Most usage reports show a **2026-11-30 refresh** and a 30-day reporting period. Treat this as a snapshot rather than proof of long-term behavior. The sample's `Expected Licence (SKU)` and `What the scenario tests` fields are **workshop reference answers**, not independent truth or a rule to hard-code. Evaluate them critically and explain disagreements.

## 5. Core assessment principles
1. **Business requirements override raw activity.** Low usage does not prove that a capability can safely be removed.
2. **Entitlement fit before price.** Eliminate options that lack mandatory functionality, eligibility, or capacity.
3. **Total stack economics.** Compare base suite plus required add-ons, avoiding duplicate functionality and double counting.
4. **No blanket E5/E7 or security-suite upgrades.** Privileged roles and sensitive information trigger deeper review, not automatic product selection. Confirm exact controls required and whether existing add-ons satisfy them.
5. **Do not conflate licensing with configuration.** A license does not establish that Intune, Entra, Defender, or Purview policies are deployed.
6. **Respect Teams variants and commercial availability.** Verify with-Teams/no-Teams SKUs, existing customer eligibility, region, channel, and purchase terms.
7. **Respect plan limits.** Validate mailbox and archive limits, Business-seat caps, Frontline eligibility, app rights, and prerequisite licenses against a current authoritative catalog.
8. **Preserve special-purpose add-ons.** Visio, Project, Power BI, Phone and Copilot should not be removed merely because usage telemetry is missing from the supplied reports.
9. **Handle lifecycle safely.** Deleted, resigned, or dormant users become reclaim-review candidates, subject to HR, retention, legal hold, and operational confirmation.
10. **No invented data.** Never manufacture SKU prices, usage, business requirements, or Copilot consumption.

## 6. Proposed workflow for the engineering prototype
### Phase A: Ingest and profile
- Discover Excel files, sheets, headers, record counts, UPN coverage and data types.
- Normalize casing and whitespace; preserve raw values and source row references.
- Join primarily on UPN; use names only as a flagged fallback.
- Parse `Assigned Products` into normalized base SKU and add-on components; retain raw string.
- Convert bytes to GiB (bytes / 1024^3), preserve source bytes and quota values.
- Separate `False`, blank, unavailable and zero. A missing activity date is not proof of zero activity.
- Detect conflicting statuses or activity after deletion and surface a data-quality issue.

### Phase B: Build per-user requirements
Capture: role, department, leadership/admin status, sensitive-data handling, required desktop/web/mobile apps, Teams and Phone, mailbox size/archiving, OneDrive storage, managed-device/identity needs, frontline eligibility, Power BI/Project/Visio/Copilot needs, lifecycle status, and client notes. Distinguish `Observed`, `Client-stated`, `Inferred`, and `Unknown` evidence.

### Phase C: Persona classification
Assign a primary persona and optional secondary tags. Example cohorts: executive/high-sensitivity; privileged IT; regulated/sensitive data; knowledge-worker desktop; web-only; Teams-intensive; no-Teams; frontline mobile/shared device; BI/Project/Visio specialist; large mailbox; dormant/reclaim review. Personas help explain groups but must never replace individual constraint checks.

### Phase D: License optimization
For each user:
1. Identify mandatory productivity and security/compliance capabilities.
2. Generate plausible Office 365, Microsoft 365 Business, Enterprise, Frontline, Apps-only, and eligible no-Teams variants.
3. Add only necessary products (e.g., Teams, Phone, BI, Project, Visio, Purview/Defender/Entra, Copilot).
4. Validate eligibility, prerequisites, capacities, and current commercial catalog.
5. Compare total recurring costs when a verified price book is available.
6. Recommend the lowest-cost feasible combination, unless documented operational/risk factors justify another option.
7. Compare against current assignment, show change type, reasoning, risks, confidence and validation questions.
8. If two options are close, show an alternative and trade-off.

### Phase E: Review and publish
- Group decisions into review batches: retain; web-only downgrades; desktop/managed-device optimization; Teams packaging; frontline; mailbox-capacity; security/compliance; specialty add-ons; Copilot; inactive/deleted/reclaim.
- Review edge cases with client IT, security, HR, finance/procurement and business owners.
- Generate workbook and executive summary; never change live tenant assignments in this prototype.

## 7. Important sample scenarios to test
These are **test hypotheses from the supplied sample**, not pre-approved outcomes:
- **Large mailbox:** HR or procurement users with 55–60 GiB mailboxes may need Enterprise mailbox capacity rather than a Business plan.
- **Web-only:** Customer service or reception roles may not need desktop Office rights, subject to other requirements.
- **Teams packaging:** A no-Teams base SKU plus Teams Essentials may be worth consolidating; an unused Teams add-on may be removable after validation.
- **Frontline:** Warehouse and field roles using phones/shared devices may qualify for F plans, but eligibility and mailbox/Teams needs must be checked.
- **Managed devices:** Business Premium may be appropriate where device management and identity protections are required; verify enterprise-only needs before changing E3.
- **Sensitive-data users:** Finance, payroll, legal and executive roles require a controls-based comparison of E3/E5 and compliance add-ons, not a title-based upgrade.
- **Specialist add-ons:** Existing Power BI Pro, Project Plan 3 and Visio Plan 2 require entitlement and use-case validation.
- **Copilot:** Existing Copilot users and strong candidate roles warrant separate suitability and license-prerequisite review; do not silently drop an assigned Copilot license.
- **Reclaim:** A user on extended leave and a deleted/resigned user should be reviewed separately for temporary suspension versus permanent reclamation.

## 8. Data-quality and interpretation warnings
- The `Client Input Answers` sheet includes expected outcomes and test explanations. Keep these separate from features used by the recommendation engine to avoid answer leakage.
- Some reports can show activity after a recorded deletion date; flag for verification rather than assuming the status is wrong.
- Teams entitlement flags and observed Teams usage are different signals; a licensed user can have zero usage, and SKU strings require careful parsing.
- The 30-day Office app report generally indicates application/platform use, not the full intensity, business criticality, or feature-level requirements.
- Mailbox size can be close to a quota; account for growth, archive, retention and migration constraints.
- A 35-user sample cannot establish organization-wide savings, Business-plan capacity, or compliance posture.
- Exact E7, E5, Teams, security, and Copilot bundling and pricing must be checked against the current applicable Microsoft catalog before making final commercial claims.

## 9. Output specification
Create `M365_License_Assessment_HVE.xlsx` with at least:
1. **Executive Summary:** counts by current/recommended license, change type, review status, and costs where known.
2. **User Recommendations:** UPN, name, department, role, persona, current base/add-ons, proposed base/add-ons, change category, observed usage, mandatory needs, detailed justification, alternative, confidence, source references, validation owner/questions, status.
3. **Usage & Requirements:** normalized feature signals and evidence provenance.
4. **License Catalog & Pricing:** SKU, entitlements, limitations, prerequisites, price, currency, billing terms, catalog date and source.
5. **Financial Impact:** current total, recommended total, monthly/annual delta and assumptions; TBD if prices absent.
6. **Review Batches:** persona/group, rationale, users, risks, decisions needed.
7. **Exceptions & Data Quality:** conflicts, gaps, unsupported assumptions, unresolved catalog questions.
8. **Copilot Readiness:** eligibility, potential use cases, collaboration/document signals, adoption prerequisites, confidence and recommended next validation.
9. **Methodology:** rule precedence, evidence hierarchy, version, run date and assumptions.

For every recommendation, write a substantive explanation of **why the user needs the selected capability set, why the proposed SKU fits, why it is preferable to the current assignment, and what could invalidate the decision**. Do not output only generic one-line reasons.

## 10. Suggested engineering acceptance tests
- All 35 UPNs appear exactly once in the master user output; missing report rows do not delete a user.
- A user with a mailbox above a proposed plan's capacity is blocked or explicitly flagged.
- A user with observed desktop Office usage is not assigned web-only licensing without a documented exception.
- Required Teams/Phone/BI/Project/Visio capabilities are preserved or explicitly flagged.
- No active user's required security controls are removed solely to reduce cost.
- Deleted and dormant users enter review, not automatic production deprovisioning.
- Pricing missing => cost delta `TBD`; no fabricated savings.
- Expected-answer column can be used for a separate test comparison but cannot be fed into the recommendation logic.
- Every recommendation has a traceable explanation and at least one evidence reference.

## 11. Workshop discussion questions
1. What are the client's approved Microsoft 365 SKUs, contract prices, and renewal date?
2. Which groups require desktop apps, managed endpoints, privileged access, information protection, DLP, retention, audit or eDiscovery?
3. Which roles qualify for Frontline licenses, and which require dedicated mailboxes?
4. Are Teams, Teams Phone, Power BI, Project, Visio and Copilot requirements documented outside these reports?
5. What retention/legal hold and HR checks must precede reclaiming an inactive or deleted user's license?
6. Who approves license changes, exceptions, and the target savings-versus-risk balance?
7. Should the first HVE milestone focus on the 35-user sample, with full-tenant scaling as a later phase?

## 12. Definition of done for this HVE session
A working local proof of concept ingests the provided sample, produces a reproducible 35-user assessment, explains recommendations, flags uncertain decisions, and exports the structured workbook. Financial savings remain provisional until verified pricing is supplied. The workshop should end with a clear list of client confirmations and a path to scale the same methodology to the full organization.
