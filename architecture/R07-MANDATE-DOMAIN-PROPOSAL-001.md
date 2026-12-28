# R07 — Principal Company Mandate Domain Proposal
**Artifact:** SPK-ADR-R07-MANDATE-DOMAIN-001  
**Revision:** 0.1.0  
**State:** PROPOSED — not approved  
**Depends on:** ADR-SPARK-011; SPK-RES-R07-MANDATE-001; SPK-REQ-R07-MANDATE-001

## 1. Decision sought

Establish a first-class Principal Company and Mandate domain that becomes the operational root for projects and lifecycle responsibilities. Preserve existing Client/Opportunity records as historical and subordinate capabilities during migration; do not silently reinterpret them as the principal mandate.

## 2. Proposed aggregates and relationships

### PrincipalCompany
One active primary company context per workspace. Fields: id, legalName, jurisdiction, registration identifiers (optional and source-qualified), registered address, contacts, authorized representatives, evidence references, createdAt, updatedAt.

### Engagement
A commercial relationship record for a particular service period or commercial proposal. It may contain proposal, fee basis, communications and outcome. Engagement is not itself proof of legal authority.

### Mandate
A bounded delegation of professional services/responsibilities under a governing instrument. Fields: id, principalCompanyId, mandateNumber, title, purpose, instrumentType, instrumentReference, status, effectiveFrom, effectiveTo, revision, createdAt, updatedAt.

### MandateRevision
Immutable snapshot of scope, exclusions, deliverables, acceptance criteria, fees, responsibilities, reserved decisions and governing-document references. Executed revisions are never edited in place.

### MandateProjectLink
Join record linking one Mandate to multiple Projects and optionally to specific work packages. It prevents project scope from being inferred merely from proximity or a generic client relationship.

### ScopeItem
A bounded lifecycle/service item: lifecyclePhase, serviceType, description, inclusion/exclusion, deliverableIds, acceptanceCriteria, dueDate, assumptions and evidence.

### ResponsibilityAssignment
RACI-like assignment for a scope item/work package. Responsible, Accountable, Consulted and Informed parties are recorded independently from approval and external authority.

### DecisionRight
Decision class, holder, mode (RECOMMEND / REVIEW / APPROVE / REJECT / RESERVED / ESCALATE), threshold, applicable project/work package, required evidence and effective period.

### AuthorityGrant
Explicit legal/external authority. Fields: grantor, grantee, action, scope, monetary/technical limits, conditions, effectiveFrom, effectiveTo, governingInstrumentRef, evidenceRef, status, revocation history.

### CounterpartyRole
Links an Organization/Person to a project, contract or work package with a contextual role (investor, landowner, industrial consumer, lender, insurer, developer, EPC, supplier, regulator, grid operator, O&M provider). It does not create another principal-company customer record.

### Obligation, Deliverable, AcceptanceRecord, VariationRequest
Operational records tied to mandate revision, project, owner, due date, evidence, status and audit trail.

## 3. Authority policy

Default is deny for external binding acts.

The following action types must be separate:
- ANALYSE, ADVISE, RECOMMEND, PREPARE_DOCUMENTS, COORDINATE.
- SUBMIT_FOR_PRINCIPAL_APPROVAL.
- APPROVE_TECHNICAL_DELIVERABLE, APPROVE_BUDGET.
- COMMIT_EXPENDITURE, SIGN_CONTRACT, REPRESENT_BEFORE_AUTHORITY, RECEIVE_FUNDS, APPOINT_SUBAGENT.

An authority grant is valid only when:
- Its evidence reference exists and is not marked unverified/invalid.
- The grantor's authority is evidenced.
- The action and subject match.
- Amount/technical thresholds are not exceeded.
- Current date is within the validity period.
- Grant is neither suspended nor revoked.

Mandate ACTIVE status does not automatically grant any of the above.

## 4. Lifecycle state machine (proposal)

DRAFT → UNDER_REVIEW → APPROVED → EXECUTED → ACTIVE → COMPLETED

Side states:
- UNDER_REVIEW → DRAFT (returned for correction).
- APPROVED → DRAFT (approval withdrawn before execution).
- ACTIVE → SUSPENDED → ACTIVE (reinstatement requires evidence).
- ACTIVE → TERMINATED.
- APPROVED/EXECUTED → EXPIRED when effective term ends without renewal.

Rules:
- APPROVED requires an authorized approver and decision evidence.
- EXECUTED requires governing instrument evidence and execution metadata.
- ACTIVE requires EXECUTED plus effectiveFrom reached, not suspended/terminated, and mandatory prerequisites satisfied.
- Variations create a new revision; no mutation of the executed revision.

## 5. Reserved principal decisions

The product should support configurable reserved decisions, with no global assumption that they are delegated:
- Investment decision and project go/no-go.
- Land purchase/lease and land-right commitments.
- Grid-connection applications and binding grid agreements.
- PPA/offtake or electricity-sale contracts.
- Debt/equity financing and security.
- CAPEX approval and budget changes above a threshold.
- EPC award, contract signature and material variations.
- Related-party procurement and conflict-of-interest waivers.
- Commissioning acceptance and final handover.
- Repowering and decommissioning approval.

## 6. Persistence and migration

- Use versioned JSON Schemas and canonical fixtures as required by ADR-SPARK-011.
- Add new stores through a monotonic IndexedDB version migration; never reset existing stores.
- Preserve old Client/Opportunity/Project identifiers and provenance.
- Add explicit links from existing projects to mandate only after a user-confirmed mapping or a new explicit association.
- Full workspace backup/restore must include all existing and new stores in one integrity-checked package before the new records are treated as critical operational records.
- Android Room entities and Web IndexedDB records must conform to the same shared semantics.

## 7. Security, audit and data quality

- Keep personal/company identifiers minimal and source-qualified.
- Treat documents as evidence with issuer, issue date, effective date, scope, authenticity status, file hash and review date.
- Record all authority changes, approvals, variations and revocations append-only.
- Separate a user assertion from a document-backed claim and a legally verified conclusion.
- Avoid storing sensitive identity details unless operationally necessary and protected.

## 8. Consequences and unresolved decisions

Benefits: correct principal-company business model; multi-project support; explicit authority boundaries; lifecycle traceability; auditable scope changes.

Costs: additional domain complexity; migration and backup requirements; need for document/evidence registry; need for user training and legal review.

Open: final legal instrument taxonomy; signatory verification method; role hierarchy; delegation and sub-agency rules; fee/tax model; project-to-mandate cardinality; whether historical engagements need a multi-company archive while preserving one active principal-company context.

## 9. State

PROPOSED only. No platform baseline change is proposed. ADR-SPARK-011 remains authoritative for Android/Web technology.


## 10. Supplemental corporate authority model (proposed)

### CorporateAuthorityEvidence
Evidence for the principal company's legal form, constitutive documents, amendments, appointments, board/shareholder resolutions, registration extracts, Official Gazette notices, signatory notices and powers of attorney. Preserve issuer, reference, issue/publication date, effective period, source URL, file hash, retrieval date, reviewer, verification state, supersession and revocation.

### AuthorizedSignatory
A person/role record linked to one or more CorporateAuthorityEvidence records. Store corporate position, appointment basis, sole/joint signature mode, co-signatories, permitted scope, monetary/subject limits, effective period and revocation state.

### Legal-form-aware authority chain
Corporate legal form and constitutive documents → company organ/board → managing director or other representative → current signatory authority → mandate approval/execution → consultant service scope and any separate external authority grant.

A primary contact is not a legal signatory. A company signatory's authority is not the consultant's authority. No mandate may reach APPROVED/EXECUTED merely because a contact is present or the user selected a title. Require current, evidence-backed company signatory verification appropriate to the legal form. The exact legal treatment of each corporate form remains subject to current Persian primary-source review and expert review.

### Required state controls
UNVERIFIED → REVIEWED → VERIFIED, with EXPIRED and REVOKED terminal/invalidating states. Superseded evidence remains preserved. Only current VERIFIED evidence may support mandate approval/execution. User-entered metadata alone cannot create a VERIFIED state.

This amendment remains PROPOSED and does not change ADR-SPARK-011.
