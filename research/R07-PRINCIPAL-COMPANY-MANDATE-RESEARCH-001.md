# R07 — Principal Company Engagement and Commercial Mandate
**Artifact:** SPK-RES-R07-MANDATE-001  
**Mission:** SPARK-IRAN-ECOSYSTEM-001  
**Revision:** 0.1.0  
**Research date:** 2026-12-28  
**State:** RESEARCHED — INITIAL LEGAL/DOMAIN SCREEN; NOT FINAL LEGAL VALIDATION  
**Jurisdiction priority:** Iran  
**Workstream:** R07

## 1. Research question

How should SPARK represent and manage the primary relationship in which one principal company delegates some or all solar-project development and lifecycle responsibilities to the mission owner, while supporting multiple projects, plants, sites, stakeholders and counterparties without becoming a multi-client CRM?

## 2. Method and boundaries

This first research pass combines:
- Owner-defined mission constraints and the current Issue #1 scope.
- Inspection of the existing Web domain and persistence model.
- A preliminary review of Iranian Civil Code provisions governing private contracts and agency.
- Translation/cross-reference through WIPO Lex.

This is an initial domain and legal screen, not a full Iranian legal opinion, not contract drafting, and not a determination that a particular individual may perform regulated engineering, legal, financial, construction or representation activities. Current amendments, company-signatory evidence, sector-specific licensing and project-specific instruments require further primary-source verification.

## 3. Principal finding: distinguish engagement from legal agency

SPARK needs a business-operational **Engagement / Mandate** concept. It records the principal company's delegation of work and the operational relationship through which the mission owner researches, advises, coordinates, manages deliverables and reports.

That concept must not automatically be equated with the Iranian Civil Code contract of **وکالت (agency)** or with a general power to bind the principal.

### 3.1 Preliminary Iranian legal framework

| Provision | Initial relevance to SPARK | Design implication |
|---|---|---|
| Civil Code Article 10 | Private contracts are effective between their parties if not contrary to express law. | Store the governing instrument, parties, scope, effective date and limitations; do not infer validity from a record's existence. |
| Articles 219–220 | Lawfully concluded contracts bind the parties; obligations include express terms and legally/customarily implied consequences. | Preserve the executed version and change history; make obligations and acceptance criteria explicit. |
| Articles 221–225 | Address breach, performance, customary interpretation and contractual terms. | Record due dates, deliverables, acceptance, notices, variations and evidence. |
| Articles 656–663 | Define agency and constrain an agent to the matter and limits of authority. | Legal representation and external binding authority must be separately recorded and scoped. |
| Articles 666–668 | Address responsibility, acting in the principal's interest, authority limits and accounting. | Provide conflict/interest declarations, authority checks, audit trails and periodic reporting/accounting. |
| Articles 671–674 | Address incidental authority, sub-agency and effects of acts within/outside authority. | Subcontracting/delegation and sub-agent appointment must be explicit; unauthorized actions must not be represented as binding the principal. |

The Persian consolidated-text reproduction inspected for Articles 10 and 219–225 carries the Qavanin.ir source attribution and footer. Direct access to the Qavanin endpoint was not available during this retrieval. WIPO Lex provides an English Civil Code text, but its translation/version metadata is old; the current Persian text and amendments must be rechecked before legal reliance.

### 3.2 Critical distinction

The product must distinguish at least four independent dimensions:

1. **Service scope:** work the mission owner is expected to perform (research, assessment, design coordination, procurement support, project controls, O&M analysis, reporting).
2. **Responsibility:** who is accountable for producing or coordinating each work package.
3. **Decision right:** who may decide internally (recommend, review, approve, reject, escalate).
4. **External legal authority:** whether the person may represent the company, sign, commit funds, receive money, submit binding declarations or appoint sub-agents.

A consultancy or project-management engagement does not, by itself, establish every form of external legal authority. SPARK must never infer an external authority from a service-scope item, job title, project role, or active mandate status.

## 4. Principal-company operating model

The product's primary organizational root is one **Principal Company** in the active workspace. It may have:
- Multiple engagements/mandates over time.
- Multiple projects and portfolios.
- Multiple sites and plant configurations per project.
- Multiple internal departments and authorized representatives.
- Multiple contextual counterparties: investors, landowners, industrial consumers, lenders, insurers, developers, EPC contractors, suppliers, authorities, grid operators and O&M providers.

Counterparties are not automatically customers of the mission owner. They are linked to projects, contracts, decisions, risks, evidence and work packages through explicit roles.

### 4.1 Lifecycle of an engagement

1. **DISCOVERED:** company need, opportunity or request is recorded.
2. **QUALIFIED:** objectives, constraints, decision makers and preliminary scope are assessed.
3. **PROPOSED:** scope, deliverables, exclusions, fee basis, schedule and authority matrix are proposed.
4. **APPROVED:** authorized company decision maker approves the proposal/contract for execution.
5. **EXECUTED:** the governing instrument is signed/accepted and evidence is attached.
6. **ACTIVE:** effective date has arrived, prerequisites are satisfied and the mandate is operational.
7. **SUSPENDED / VARIATION_PENDING:** work or part of it is paused pending a documented event or change.
8. **COMPLETED / TERMINATED / EXPIRED:** closure is recorded with deliverable, obligation, financial and records disposition.

These are product workflow states, not legal conclusions. In particular, APPROVED, EXECUTED and ACTIVE are distinct.

## 5. Mandate content model

A mandate should contain:

- Stable mandate ID and revision.
- Principal company ID and authorized company contact/signatory reference.
- Governing instrument type and reference.
- Objective and business rationale.
- Included lifecycle phases and service categories.
- Explicit exclusions and reserved principal decisions.
- Project/portfolio applicability.
- Deliverables, acceptance criteria and due dates.
- Responsibilities and interfaces.
- Decision rights and escalation path.
- External authority grants (if any), with explicit limits.
- Fee model, reimbursable costs and approval limits.
- Effective date, expiry/review date and suspension/termination terms.
- Confidentiality, data handling, intellectual property and conflict declarations.
- Subcontracting/delegation rules.
- Change/variation process.
- Evidence/document references and audit history.

A mandate revision must be immutable after execution; changes create a new revision or a formally recorded variation. Historical scope and authority must remain reconstructable.

## 6. Authority matrix — mandatory separation

Authority grants must be explicit and typed. Suggested actions:

- ANALYSE
- ADVISE
- RECOMMEND
- PREPARE_DOCUMENTS
- COORDINATE
- SUBMIT_FOR_PRINCIPAL_APPROVAL
- APPROVE_TECHNICAL_DELIVERABLE
- APPROVE_BUDGET
- COMMIT_EXPENDITURE
- SIGN_CONTRACT
- REPRESENT_BEFORE_AUTHORITY
- RECEIVE_FUNDS
- APPOINT_SUBAGENT

Each grant requires:
- Grantor and evidence of grantor's authority.
- Grantee/person or role.
- Action and subject scope (company, project, work package, contract).
- Monetary/technical limits where relevant.
- Effective and expiry dates.
- Conditions, exclusions and required countersignatures.
- Governing document and exact evidence reference.
- Status and revocation history.

**Safe default:** no external binding authority. Advisory, analysis and preparation permissions may be represented separately from approval, signature, financial commitment, receipt of funds or public-authority representation.

## 7. Existing product baseline — gap analysis

The current Web prototype contains generic Client, Opportunity, Project and Site records. Opportunities are linked to Client records; projects may retain client/opportunity provenance. This is useful historical implementation and must be preserved.

However:
- There is no first-class PrincipalCompany record.
- There is no Company Engagement or Mandate aggregate.
- There is no mandate-to-project relationship.
- Service scope, responsibility, decision rights and external legal authority are not modeled.
- Current Client terminology risks making a counterparty look like a separate customer.
- Current project-only backup does not protect the full consulting workspace.

Therefore the existing implementation is a reusable base, not an implementation of R07.

## 8. Proposed domain architecture (not yet approved)

- **PrincipalCompany:** the single primary company context for the active workspace.
- **Engagement:** commercial relationship and engagement history.
- **Mandate:** a bounded delegation of services/responsibilities under a governing instrument.
- **MandateRevision:** immutable version of an executed scope.
- **MandateProjectLink:** project/work-package applicability.
- **ScopeItem:** included service, lifecycle phase, deliverable and acceptance criteria.
- **ResponsibilityAssignment:** responsible, accountable, consulted and informed roles.
- **DecisionRight:** recommendation/review/approval/escalation rules.
- **AuthorityGrant:** explicit external legal authority with limits and evidence.
- **Counterparty:** contextual organization/person with one or more project roles.
- **Obligation / Deliverable / AcceptanceRecord / VariationRequest:** traceable execution records.

The model proposal is in `architecture/R07-MANDATE-DOMAIN-PROPOSAL-001.md`. Functional requirements are in `requirements/R07-MANDATE-REQUIREMENTS-001.md`.

## 9. Research gaps and next investigations

1. Verify the current consolidated Civil Code through an accessible official Qavanin/Official Gazette source and identify amendments affecting the cited provisions.
2. Research corporate legal capacity and signatory/board authority evidence for Iranian company types.
3. Research when a mandate requires a formal power of attorney, notarization, registration, or sector-specific authorization.
4. Research rules for professional engineering consulting, design sign-off, supervision, EPC, HSE and grid-facing submissions.
5. Research public-sector procurement/representation and conflicts-of-interest boundaries.
6. Establish tax, invoicing, insurance, liability, confidentiality, data ownership and IP requirements for consulting engagements.
7. Validate fee structures and milestone-based payment models against actual Iranian market practice.
8. Obtain expert legal review before using SPARK to generate or rely on a real contract or authority grant.

No current tariff, permit, licensing or signatory authority is established by this R07 screen.

## 10. Knowledge and competency outcomes

The user should be able to:
- Distinguish consultancy, project management, development services, agency and EPC relationships.
- Translate a company request into scope, exclusions, deliverables and acceptance criteria.
- Build a RACI/decision-rights matrix.
- Identify reserved decisions and authority boundaries.
- Evaluate a signatory/authority evidence pack.
- Manage variations, claims, reporting and closure.
- Explain the difference between recommendation, internal approval and legally binding representation.

### Applied exercise

Given a hypothetical principal company delegating site screening, feasibility, permitting coordination, EPC tender support and construction reporting for three PV projects, prepare:
1. A scope baseline with exclusions.
2. A responsibility/decision matrix.
3. An authority matrix that deliberately withholds signature and financial commitment powers unless separately evidenced.
4. Deliverables and acceptance criteria.
5. A variation and termination workflow.

Use synthetic data and label it as such.

## 11. Source and evidence register

| Evidence ID | Source / proposition | Grade | Status | Limit |
|---|---|---|---|---|
| SPK-EV-027 | Iranian Civil Code Articles 10 and 219–225: private-contract effectiveness, binding force, performance and interpretation. | B | DISCOVERED | Consolidated Persian text reproduction references Qavanin.ir; direct official endpoint and current amendments require independent retrieval. |
| SPK-EV-028 | Iranian Civil Code Articles 656–668 and 671–675: agency, limits, duties, accounting, sub-agency and principal obligations. | B | DISCOVERED | WIPO Lex English translation is an older version; confirm against current Persian consolidated text and applicable amendments. |
| SPK-EV-029 | WIPO Lex provides an English-language Civil Code record and text for Iran. | B | SCREENED | Translation aids research; it does not replace the current authoritative Persian text. |

### Sources
1. Iranian Civil Code, Persian consolidated-text reproduction with Qavanin.ir attribution: https://qavanin.ir/Law/PrintText/?IDS=12021850837713548188&font=
2. WIPO Lex, Civil Code of the Islamic Republic of Iran: https://www.wipo.int/wipolex/en/legislation/details/7731
3. WIPO Lex PDF translation: https://wipolex-res.wipo.int/edocs/lexdocs/laws/en/ir/ir009en.pdf

## 12. Conclusion and disposition

**Finding:** SPARK's central commercial object must be the principal-company engagement and its bounded lifecycle mandate, not a generic client/opportunity pipeline.

**Design rule:** service scope, responsibility, internal decision rights and external legal authority are separate data concepts. No authority is inferred by default.

**Recommendation:** proceed to a narrow R07 vertical slice: register the principal company, define a mandate revision, link multiple projects, define included/excluded services, record responsibility/decision rights, and preserve evidence. External signature, financial commitment and representation powers remain explicit opt-in grants with evidence and expiry.

**State:** RESEARCHED — INITIAL SCREEN.  
**Architecture:** PROPOSED, not approved.  
**Implementation:** NOT STARTED in this work package.  
**Legal validation:** NOT VERIFIED.  
**Owner acceptance:** NOT REQUESTED.
