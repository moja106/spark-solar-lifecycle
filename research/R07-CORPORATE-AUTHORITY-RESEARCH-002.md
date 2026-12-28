# R07 Supplement — Iranian Corporate Representation and Signatory Authority
**Artifact:** SPK-RES-R07-CORPORATE-AUTHORITY-002  
**Revision:** 0.1.0  
**Date:** 2026-12-28  
**State:** RESEARCHED — INITIAL COMPARATIVE SCREEN; CURRENT COMPANY-SPECIFIC VERIFICATION NOT IMPLEMENTED  
**Jurisdiction:** Iran

## 1. Research question

How should SPARK verify that the person approving or executing the principal-company mandate has authority to act for the relevant Iranian company, and how should that authority be represented without conflating an operational contact, an internal decision maker, a legal representative and the consultant receiving delegated services?

## 2. Findings

### 2.1 Legal form materially changes the authority analysis

The Commercial Code provisions differ by company form and by statutory section. SPARK must not apply one generic “company manager” rule to every organization.

**Limited liability company (شرکت با مسئولیت محدود):**
- Article 104 describes management by one or more directors, selected from among partners or outside the company, for a limited or unlimited period.
- Article 105 provides that, unless the Articles of Association provide otherwise, directors have the necessary powers to represent and manage the company; restrictions not expressly included in the Articles of Association are stated to be ineffective against third parties.
- Consequently, company type and the current Articles of Association are essential evidence. A private internal note or an unregistered limitation should not be treated as conclusive against third parties.

**Joint-stock company (شرکت سهامی):**
- Article 118 gives the board the necessary management powers, subject to matters reserved to the general meeting and actions within the company's objects.
- Articles 124–125 require the board to appoint a managing director and specify the scope of authority; the managing director represents and signs for the company within the authority delegated by the board.
- Article 128 requires the managing director's name, particulars and scope of authority, together with the board minutes, to be submitted to the Registrar of Companies and published in the Official Gazette.
- Article 135 addresses the validity of directors' and managing directors' acts vis-à-vis third parties notwithstanding certain appointment formalities.

These provisions are not interchangeable. The applicable corporate form, current constitutive documents, appointments, resolutions and published notices must be identified before treating an individual as an authorized signatory.

### 2.2 Official Qavanin advisory opinion

The official Qavanin record for Legal Department Advisory Opinion 7/168 dated 1382/01/11 refers to Articles 118, 125 and 135 of the Commercial Code. It states that, for joint-stock companies, directors have the necessary management authority and the managing director represents the company within the authority delegated by the board; it also discusses the effect of those acts toward third parties.

This is an advisory opinion interpreting a particular legal question, not a substitute for checking the current company file or a court determination in a specific dispute.

A second Qavanin advisory opinion, 7/2114 dated 1378/03/19, discusses the consequences of acting within or beyond representation authority. It reinforces why SPARK must preserve the precise scope and evidence of authority rather than relying on job title alone.

## 3. Authority chain — four separate layers

SPARK must model these independently:

1. **Corporate capacity and governance:** legal form, Articles of Association, amendments, corporate purpose, board/shareholder powers and statutory reserved matters.
2. **Company representation/signatory authority:** appointment and current authority of directors, managing director, signatories, joint-signature requirements, limits, duration and published notices.
3. **Mandate approval/execution:** the verified company representative's decision to approve or execute a particular consulting/development mandate.
4. **Consultant's delegated services and authority:** the work the mission owner must perform and any distinct external authority expressly granted to the consultant.

A primary contact or project liaison is not presumed to be a legal representative. A company signatory is not automatically authorized to approve every category of corporate decision. A mandate's active status does not automatically grant the consultant signature, financial commitment, fund-receipt or public-representation authority.

## 4. Required evidence model

### 4.1 CorporateAuthorityEvidence

Suggested evidence types:
- ARTICLES_OF_ASSOCIATION
- ARTICLES_AMENDMENT
- OFFICIAL_GAZETTE_NOTICE
- COMPANY_REGISTRATION_EXTRACT
- BOARD_RESOLUTION
- SHAREHOLDERS_RESOLUTION
- MANAGING_DIRECTOR_APPOINTMENT
- SIGNATORY_AUTHORITY_NOTICE
- POWER_OF_ATTORNEY
- OTHER

Each evidence record should preserve issuer, reference, issue/publication date, effective period, source URL or repository reference, file hash, retrieval date, reviewer, verification status, superseded/revoked links and notes.

### 4.2 AuthorizedSignatory

Each signatory record should contain:
- Person and corporate position.
- Corporate role and appointment basis.
- Sole or joint signature mode.
- Required co-signatories, if any.
- Scope of permitted acts.
- Monetary and subject-matter limits.
- Effective date, expiry and revocation.
- Evidence references and verification state.

### 4.3 Verification states

- UNVERIFIED — user-entered or discovered information; not relied upon.
- REVIEWED — documents inspected, but primary-source or completeness checks remain.
- VERIFIED — sufficient current evidence has been checked against the relevant legal form and applicable documents.
- EXPIRED — validity period ended.
- REVOKED — authority withdrawn or superseded.

Only VERIFIED, current evidence may support a company approval/mandate execution workflow. SPARK should not allow a user-entered status alone to establish legal validity; the reviewer, evidence and verification date must be recorded.

## 5. Product and architecture implications

1. Add legalForm to PrincipalCompany, with an explicit UNCONFIRMED option.
2. Distinguish PrimaryContact from AuthorizedSignatory.
3. Add CorporateAuthorityEvidence and AuthorizedSignatory records.
4. Record the governing Articles of Association and their amendments.
5. Record board/shareholder resolutions and published signatory notices.
6. Model sole/joint signature and co-signature conditions.
7. Verify validity, revocation and supersession before a mandate can be marked APPROVED or EXECUTED.
8. Keep internal approval rights separate from authority that binds the company toward third parties.
9. Keep consultant authority separate from the company's own signatory authority.
10. Preserve the evidence history; never overwrite a superseded signatory or resolution.

The first PR #6 slice records a principal-company profile and draft mandate but does not yet verify corporate form or signatory authority. It must not be used to represent a mandate as legally approved or executed.

## 6. Source register

| Evidence ID | Proposition | Grade | Status | Limit |
|---|---|---|---|---|
| SPK-EV-030 | Commercial Code Articles 104–105 for limited liability companies: appointment of directors and representation/management authority subject to the Articles of Association. | B | SCREENED | English translation hosted by the Turkish Ministry of Trade; verify against current Persian official text and amendments. |
| SPK-EV-031 | Commercial Code Articles 118, 124–125, 128 and 135 for joint-stock companies: board powers, CEO delegation, registered/published authority and third-party effect. | B | SCREENED | English translation; company-specific current notices and Persian text remain necessary. |
| SPK-EV-032 | Qavanin Legal Department Advisory Opinion 7/168 (1382/01/11), addressing board and managing-director authority under Articles 118, 125 and 135. | A | VERIFIED AS OFFICIAL OPINION TEXT | Opinion is limited to its facts/question and does not verify a specific company's current signatories. |
| SPK-EV-033 | Qavanin Legal Department Advisory Opinion 7/2114 (1378/03/19), addressing acts within/outside representation authority. | B | SCREENED | Qavanin URL is known; direct retrieval was not available in this pass. Verify the official record and current relevance. |

## 7. Remaining research gaps

- Current Persian consolidated texts and amendments for each corporate form.
- Publicly accessible company registry and Official Gazette query workflow, source reliability and terms.
- Evidence freshness and how to detect superseding appointments/resolutions.
- Joint-signature and bank-signature rules for specific companies.
- Other company forms, cooperatives, foreign companies and special-purpose entities.
- Corporate purpose, reserved matters, transaction thresholds and related-party approvals.
- Notarial, electronic signature and power-of-attorney requirements for particular transactions.
- Legal review of the proposed verification workflow.

## 8. Conclusion

Corporate signatory authority is a prerequisite evidence domain for the mandate workflow, not a contact field. The model must capture legal form, governing corporate documents, appointment/delegation evidence, published authority, signature mode, scope, validity and revocation.

**State:** RESEARCHED — INITIAL COMPARATIVE SCREEN.  
**Architecture:** PROPOSED amendment.  
**Implementation:** NOT YET IMPLEMENTED in PR #6.  
**Company-specific legal verification:** NOT PERFORMED.  
**Owner acceptance:** NOT REQUESTED.
