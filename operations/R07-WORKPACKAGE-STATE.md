# R07 Work Package State — Principal Company Mandate and Corporate Authority
**Artifact:** SPK-OPS-R07-STATE-001  
**Mission:** SPARK-IRAN-ECOSYSTEM-001  
**Date:** 2026-12-28  
**Work package:** R07-PRINCIPAL-MANDATE-001  
**PR:** https://github.com/moja106/spark-solar-lifecycle/pull/7 (DRAFT; cumulative integration candidate)
**Latest verified head:** 7c6c81f4d02c26aac3234fb03221b719e7e02611  
**State:** IMPLEMENTED — PARTIAL; WEB CI VERIFIED AT CHECKPOINT; BROWSER PERSISTENCE AND PRODUCT ACCEPTANCE PENDING

## 1. Research and model
- Initial Iranian contract/agency screen: recorded in SPK-RES-R07-MANDATE-001.
- Corporate legal-form and signatory authority screen: recorded in SPK-RES-R07-CORPORATE-AUTHORITY-002.
- Requirements: SPK-REQ-R07-MANDATE-001, PROPOSED.
- Domain proposal: SPK-ADR-R07-MANDATE-DOMAIN-001, PROPOSED.
- Current Persian primary-source legal text and company-specific documents: not fully verified.

## 2. Implemented
- Single active principal-company context.
- Draft mandate registration and multi-project links.
- Included services, exclusions, deliverables, acceptance criteria and reserved decisions.
- DRAFT → UNDER_REVIEW transition only.
- Company legal-form capture with UNCONFIRMED option.
- CorporateAuthorityEvidence and AuthorizedSignatory records.
- User-entered signatory/evidence records remain UNVERIFIED.
- Primary contact is distinct from legal signatory.
- APPROVED/EXECUTED/ACTIVE mandate states require current verified signatory evidence, confirmed legal form, evidence provenance and complete named co-signatories.
- IndexedDB v3 additive migration and complete workspace backup v2 implementation.

## 3. Verification
- PR #6 exact-head Web CI and Pages build passed, then PR #6 was closed without merge as superseded; its commits and evidence are included in PR #7.
- Cumulative PR #7 exact-head `7c6c81f4d02c26aac3234fb03221b719e7e02611` passed [Web CI run 52327428858](https://github.com/moja106/spark-solar-lifecycle/actions/runs/52327428858) and [Pages build run 52327428830](https://github.com/moja106/spark-solar-lifecycle/actions/runs/52327428830).
- 43/43 unit tests passed across 3 files; TypeScript project build, Vite production build and artifact upload succeeded.
- This verifies domain/unit-test and build behavior only; browser IndexedDB migration/restore round-trip remains unverified.
- Browser IndexedDB v2→v3 migration, full backup/restore round-trip, and multi-tab behavior remain unverified.
- No Android conformance or operational solar lifecycle acceptance has been performed.

## 4. Explicit non-claims
- No company-specific signatory is verified by this work package.
- No legal authority, mandate approval or contract execution is established by user-entered records.
- No official registry integration or automatic revocation monitoring exists.
- No production GIS, validated energy-yield model, bankability-grade financial model, EPC/O&M lifecycle system or native Android app is delivered.

## 5. State by lifecycle
- DISCOVERED: complete for this scoped work package.
- RESEARCHED: initial screen complete; legal verification gaps remain.
- PROPOSED: requirements and architecture recorded, owner approval pending.
- APPROVED: not recorded.
- IMPLEMENTED: partial Web slice committed to the R07 feature branch.
- TESTED: prior base slice tested; cumulative branch test run pending.
- VERIFIED: pending exact-head CI and browser persistence/restore verification.
- ACCEPTED: not requested and not granted.

## 6. Next dependency-ready work package
1. Add a controlled reviewer workflow for evidence verification/revocation with immutable history.
2. Support multiple signatories and explicit joint-signature/quorum rules.
3. Add browser integration tests for IndexedDB migration and complete backup/restore.
4. Only then enable company mandate approval/execution workflows.
