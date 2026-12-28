# SPARK Requirements Baseline

**Artifact:** SPK-REQ-BASE-001  
**Revision:** 2.0.0  
**Mission:** SPARK-IRAN-ECOSYSTEM-001  
**State:** ACTIVE / PROPOSED — owner acceptance and domain validation pending

## 1. Product and operating mandate

SPARK supports one principal company engagement under which the user performs delegated consulting, advisory, development, engineering-coordination and lifecycle-management responsibilities. The company may own/develop multiple projects and plants. Each project may involve multiple stakeholders and counterparties.

The product integrates:
1. Research and professional knowledge environment.
2. Engineering and consulting workbench.
3. Operational lifecycle-management system.

A multi-client CRM, customer-acquisition funnel or form-first workflow is not a defining product requirement. Party and organization records remain available for contextual project roles.

## 2. Product requirements

| ID | Requirement | State |
|---|---|---|
| PR-001 | Model one principal company engagement and delegated mandate as the primary commercial context. | PROPOSED |
| PR-002 | Support multiple projects, sites, parcels, plant configurations and lifecycle records under that mandate. | PROPOSED |
| PR-003 | Support multiple organizations/people as contextual stakeholders and counterparties per project. | PROPOSED |
| PR-004 | Integrate research/knowledge, engineering/consulting and operational lifecycle capabilities over shared domain semantics. | PROPOSED |
| PR-005 | Cover opportunity through decommissioning, reuse and recycling. | PROPOSED |
| PR-006 | Make knowledge maturity, competency and learning progress first-class mission outcomes. | PROPOSED |
| PR-007 | Prioritize Iranian market, legal, regulatory, tariff, grid, land, finance and supply-chain context. | APPROVED MISSION PRIORITY |
| PR-008 | Preserve ADR-SPARK-011 Android and Web platform baseline. | APPROVED BASELINE |
| PR-009 | Provide offline-first single-user core without mandatory SPARK backend. | APPROVED BASELINE |
| PR-010 | Use versioned shared JSON schemas, canonical fixtures and cross-platform conformance tests. | APPROVED BASELINE |
| PR-011 | Preserve provenance, evidence grade, source dates, assumptions, uncertainty and model versions. | PROPOSED |
| PR-012 | Support Persian-first knowledge and user-facing outputs with English technical identifiers. | PROPOSED |
| PR-013 | Support explicit backup, restore, export, import and migration. | PROPOSED |
| PR-014 | Support Day and Night themes and Jalali presentation without altering canonical date semantics. | PROPOSED |

## 3. Functional requirements by bounded capability

### Knowledge and research
- KN-001 taxonomy and domain maps with prerequisite links.
- KN-002 research questions, learning objectives and competency levels.
- KN-003 versioned source/document registry, license, checksum and update history.
- KN-004 claim/evidence records with publisher, URL, publication/effective/access dates, jurisdiction, applicability, grade and limitations.
- KN-005 contradiction, uncertainty and knowledge-gap registers.
- KN-006 links from findings to requirements, models, decisions, workflows and reports.

### Mandate and stakeholders
- MAN-001 principal company engagement, mandate scope, delegated authority and responsibilities.
- MAN-002 multiple contextual stakeholder roles per project.
- MAN-003 proposals, negotiations, contracts, obligations and relationship history.
- MAN-004 distinguish company mandate from project-specific contracts and counterparties.

### Lifecycle operations
- LC-001 projects, sites, parcels, configurations and project alternatives.
- LC-002 stages, work packages, dependencies, milestones, tasks and responsible parties.
- LC-003 risks, issues, decisions, assumptions, costs and commitments.
- LC-004 permits, obligations, submissions and discharge evidence.
- LC-005 procurement, suppliers, bids, EPC contracts, inspections and warranties.
- LC-006 commissioning, handover, assets, production, maintenance, incidents and repowering.
- LC-007 decommissioning, reuse, recycling, waste and site restoration obligations.

### Engineering and finance
- ENG-001 typed quantities, explicit units, reference conditions and model versions.
- ENG-002 solar resource, site, plant design, losses, degradation and energy-yield assessment.
- ENG-003 distinguish screening, preliminary design, detailed engineering and bankable studies.
- FIN-001 project and equity cash flows, revenue routes, finance, tax, FX and inflation.
- FIN-002 NPV/IRR/LCOE/DSCR and sensitivity with documented equations and boundaries.
- FIN-003 no unverified Iranian legal/tariff input as production default.

### Evidence, reports and governance
- EV-001 trace each material claim and calculation to source, assumptions and version.
- EV-002 preserve source snapshots/status used by a generated report.
- GOV-001 record decisions, authorization, implementation, test, verification and acceptance independently.
- GOV-002 export manifests with version, dependencies, hashes and supersession metadata.

## 4. Non-functional and platform constraints

Android: Kotlin, Jetpack Compose, Room/SQLite. Web: TypeScript, React, Vite, IndexedDB, Service Worker, static hosting. Shared schemas/fixtures. Core single-user workflows work without backend. Security, encryption, recovery, storage quotas, GIS package size and performance require threat models and prototypes.

## 5. Explicit exclusions

SPARK is not a multi-client CRM, lead-generation product, generic document store, isolated calculator suite, disconnected dashboards, static research library or website whose main goal is customer data capture. Such subordinate features may exist only when supporting the principal mandate and lifecycle workflows.

## 6. Requirement state discipline

CONFIRMED/APPROVED means the owner or authority has explicitly approved the item. PROPOSED requires review. IMPLEMENTED, TESTED and VERIFIED require separate artifacts and evidence. This revision does not assert that these requirements are fully implemented or accepted.
