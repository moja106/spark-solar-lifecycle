# R07 — Principal Company Mandate Requirements
**Artifact:** SPK-REQ-R07-MANDATE-001  
**Revision:** 0.1.0  
**Mission:** SPARK-IRAN-ECOSYSTEM-001  
**State:** PROPOSED — derived from initial R07 research; owner approval pending

## 1. Product boundary

The active workspace is centered on one principal company and its delegated engagement(s). Projects and counterparties are subordinate to that relationship. This is not a multi-client CRM.

## 2. Functional requirements

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| R07-FR-001 | The workspace shall register and maintain one primary PrincipalCompany record. | P0 | Create/read/update tests; singleton invariant. |
| R07-FR-002 | The system shall support multiple Engagement and Mandate records over time for the principal company. | P0 | Persistence and relation tests. |
| R07-FR-003 | A Mandate shall contain a stable ID, governing instrument reference, objective, effective period, status and immutable revision history after execution. | P0 | Schema, transition and immutability tests. |
| R07-FR-004 | A Mandate shall link to multiple Projects and may cover multiple Sites/Plants through those Projects. | P0 | Multi-project relationship tests. |
| R07-FR-005 | The system shall represent included services, lifecycle phases, exclusions, deliverables and acceptance criteria explicitly. | P0 | Required-field and boundary tests. |
| R07-FR-006 | Responsibility assignments shall be distinct from decision rights and external legal authority. | P0 | Domain invariant tests. |
| R07-FR-007 | Decision rights shall distinguish recommend, review, approve, reject, reserve and escalate. | P0 | Transition/permission tests. |
| R07-FR-008 | External authority grants shall be explicit, typed, scoped, time-bounded, evidence-linked and revocable. | P0 | Default-deny and expiry/revocation tests. |
| R07-FR-009 | No service-scope item, job title, project role or active Mandate status shall implicitly grant contract-signing, financial-commitment, fund-receipt or public-representation authority. | P0 | Negative authorization tests. |
| R07-FR-010 | Subcontracting and appointment of sub-agents shall require an explicit mandate rule and, where applicable, a separate authority grant. | P1 | Authorization tests. |
| R07-FR-011 | Mandate variations shall preserve prior revisions, approvals, evidence and effective dates. | P0 | Revision/audit tests. |
| R07-FR-012 | The system shall record obligations, deliverables, acceptance, notices, reporting and closure evidence. | P1 | Workflow integration tests. |
| R07-FR-013 | Counterparties shall be represented as contextual roles linked to projects/contracts, not automatically as independent SPARK customers. | P0 | Domain relationship tests. |
| R07-FR-014 | Mandate status shall distinguish DRAFT, UNDER_REVIEW, APPROVED, EXECUTED, ACTIVE, SUSPENDED, COMPLETED, TERMINATED and EXPIRED. | P0 | Valid/invalid transition tests. |
| R07-FR-015 | EXECUTED/ACTIVE status shall require an evidence reference to the governing instrument and the relevant approval/execution metadata. | P0 | State validation tests. |
| R07-FR-016 | The workspace backup/restore contract shall include principal company, mandates, revisions, grants and all existing workspace entities. | P0 | Full export/import round-trip tests. |

## 3. Non-functional requirements

- Offline-first operation with local persistence.
- Persian-first RTL UI with stable English technical identifiers.
- Deterministic validation and versioned JSON Schema.
- Append-only audit history for executed revisions and authority changes.
- No silent loss of prior records during migration or restore.
- Clear separation of user-entered assertions, documentary evidence and verified legal conclusions.
- No legal conclusion or authority status inferred from an unverified document label.
- Cross-platform-compatible domain contracts for Android and Web.

## 4. Core invariants

1. One active principal-company context per workspace.
2. A project may link to one or more mandates only through explicit MandateProjectLink records; overlapping scopes must be visible.
3. Every active mandate has at least one defined scope item and a valid effective period.
4. No external authority is granted unless a specific grant exists and is currently valid.
5. An authority grant cannot exceed its source instrument's scope, amount, duration or subject.
6. Expired, suspended or revoked grants cannot authorize an action.
7. Executed mandate revisions cannot be overwritten; variations create new revisions.
8. A counterparty's project role does not create a principal-company engagement.
9. A backup round-trip preserves IDs, revisions, relations, evidence references and audit history.

## 5. Acceptance criteria for the first vertical slice

- Register one principal company.
- Create a draft mandate with purpose, scope, exclusions, dates and governing instrument reference.
- Link at least three representative projects to one mandate.
- Add multiple project counterparties with distinct roles.
- Define responsibility assignments and reserved principal decisions.
- Show external authority as absent by default.
- Attempting to sign a contract or commit expenditure without a matching valid grant is rejected.
- Attach an authority grant with evidence, scope, limit, validity and revocation status.
- Prevent activation without required execution evidence.
- Preserve mandate revision history.
- Export and restore the complete workspace without losing existing client/opportunity/project/site/scenario/checklist/report data.
- Pass unit, schema, persistence, migration, backup/restore and browser workflow tests.

## 6. Traceability

- Research basis: `research/R07-PRINCIPAL-COMPANY-MANDATE-RESEARCH-001.md`.
- Legal/authority distinction: Civil Code Articles 10, 219–225, 656–668, 671–675 (initial screen; final applicability not verified).
- Mission boundary: Issue #1 and SPARK-IRAN-ECOSYSTEM-001.
- Platform constraints: ADR-SPARK-011.

## 7. Open research gaps

Corporate signatory evidence, current consolidated law, licensing, professional liability, tax/invoicing, public authority submissions, sector-specific sign-off and subcontracting requirements remain to be researched. No requirement in this document authorizes the user to perform regulated professional acts or legally bind the principal company.

## 8. State

DISCOVERED: current prototype has generic client/opportunity records.  
RESEARCHED: initial R07 screen completed.  
PROPOSED: requirements in this document.  
APPROVED: not yet.  
IMPLEMENTED / TESTED / VERIFIED / ACCEPTED: not yet.


## 9. Supplemental corporate-authority requirements (proposed)

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| R07-FR-017 | PrincipalCompany shall record its Iranian legal form; unknown legal form must remain explicitly UNCONFIRMED. | P0 | Schema and validation tests. |
| R07-FR-018 | The system shall distinguish primary contact, corporate officer, authorized signatory and consultant/mandate grantee. | P0 | Domain invariant and UI tests. |
| R07-FR-019 | CorporateAuthorityEvidence shall preserve Articles of Association, amendments, registration/Official Gazette notices, board/shareholder resolutions and powers of attorney with provenance, hashes, dates and status. | P0 | Evidence-registry tests. |
| R07-FR-020 | AuthorizedSignatory shall record position, appointment basis, sole/joint signature mode, co-signatories, scope, limits, validity, expiry and revocation. | P0 | Schema and authorization tests. |
| R07-FR-021 | A mandate cannot be marked APPROVED or EXECUTED based solely on a primary contact or unverified signatory record. | P0 | Negative authorization tests. |
| R07-FR-022 | Verification must be specific to legal form and current corporate evidence; a user-entered VERIFIED flag without reviewer/evidence provenance is invalid. | P0 | Provenance and state-transition tests. |
| R07-FR-023 | Superseded, expired or revoked corporate authority records shall remain auditable and cannot authorize new actions. | P0 | Revocation and history tests. |

These requirements are derived from `research/R07-CORPORATE-AUTHORITY-RESEARCH-002.md`. They are PROPOSED; no company-specific legal conclusion is established.
