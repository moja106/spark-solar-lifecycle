# SPARK Acceptance Criteria — Mission and Product Gates

**Revision:** 2.0.0  
**State:** PROPOSED — criteria are not passed unless evidence is linked.

## A. Mission registration gate
- AC-MIS-001 Issue #1 records SPARK-IRAN-ECOSYSTEM-001 as sole canonical mission.
- AC-MIS-002 Charter defines one principal company engagement and delegated mandate.
- AC-MIS-003 Multiple projects/sites/plants and contextual stakeholders remain supported.
- AC-MIS-004 Research/knowledge, engineering/consulting and lifecycle management are integrated.
- AC-MIS-005 R01–R11 and end-of-life obligations are explicit.
- AC-MIS-006 knowledge taxonomy, competencies, learning paths and gap register are traceable.
- AC-MIS-007 ADR-SPARK-011 and GAOE boundaries are preserved.
- AC-MIS-008 conflicting active instructions are corrected/deactivated and legacy work is preserved.

## B. End-to-end primary scenario
Company Lifecycle Mandate: company engagement → mandate/scope → portfolio/opportunity → market/regulatory analysis → resource/site screening → technical/financial feasibility → investment/commercial structuring → land/grid due diligence → permits → engineering → financing → procurement → EPC/construction → commissioning → handover → asset management → O&M → optimization → repowering → decommissioning/reuse/recycling.

Pass requires each stage to have defined inputs/outputs, responsible roles, dependencies, evidence, assumptions, decisions, risks, costs, deadlines and deliverables; a representative integrated test must trace one mandate through the lifecycle.

## C. Platform and technical gates
- AC-PLT-001 Native Android Kotlin/Compose/Room artifact installs and core workflows pass target-device tests.
- AC-PLT-002 Web static build and core workflows operate without application backend.
- AC-PLT-003 Offline create/read/update/restart is tested on each target under network-disabled conditions.
- AC-PLT-004 Versioned schemas and golden fixtures pass cross-platform conformance.
- AC-PLT-005 Backup/restore/import/export round-trip preserves IDs, relationships, attachments and hashes; failure is atomic.
- AC-PLT-006 migration tests cover supported schema versions and rollback.
- AC-PLT-007 GIS prototype validates CRS, layer metadata, spatial operations, offline data and licensing.
- AC-PLT-008 engineering and financial models pass independent reference cases and boundary tests.
- AC-PLT-009 each current legal rule links to primary instrument, effective date, amendments and applicability.
- AC-PLT-010 RTL/LTR, Persian/Latin, Jalali display, Day/Night and accessibility are verified.
- AC-PLT-011 security, dependency/license, secret scan and data recovery gates pass.
- AC-PLT-012 no production or acceptance claim without reproducible evidence.

## D. Knowledge maturity gates
- AC-KN-001 R01–R11 taxonomy and prerequisite graph exist.
- AC-KN-002 each domain has learning objectives and competency levels.
- AC-KN-003 source-backed material and applied exercises cover core subdomains.
- AC-KN-004 knowledge gaps and uncertainty are visible and prioritized.
- AC-KN-005 findings trace to requirements, calculations, workflows and deliverables.
- AC-KN-006 update cadence exists for volatile market/legal/technical knowledge.
- AC-KN-007 user competence progress is assessed with practical tasks, not content views alone.

## E. Evidence and release gates
Evidence grade A/B/C/D/X definitions are in the mission charter. Each material claim must include source identity, publisher, dates, jurisdiction/applicability, grade, verification state and limitations. Tests record exact commit, environment, commands, results and artifacts. CI success is only one technical signal.

## F. Existing Web slice — narrow status
Existing source contains client/organization, opportunity, project/site workflows and an initial financial screening engine. The recorded Web CI passed on main commit d102d6a8581242a22c1398c4842fa7c9190160a4. Browser IndexedDB E2E, real offline operation, full workspace backup/restore, Android, comprehensive GIS, legal corpus, independent engineering/financial validation and owner acceptance remain unverified/open.

## G. Acceptance authority
All criteria remain proposed until accepted by the owner. Implementation, test, verification and owner acceptance are separate states. This document does not declare the product complete.
