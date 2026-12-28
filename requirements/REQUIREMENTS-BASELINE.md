# Requirements Baseline — SPARK-FOUNDATION-001

**Artifact:** SPK-REQ-BASE-001  
**Revision:** 0.1.0  
**Date:** 2026-12-28  
**State:** EXECUTION BASELINE / PROVISIONAL — owner acceptance pending  
**Traceability:** Mission Issue #1; Mission Charter; Research Master; Initial Findings

## 1. Purpose and interpretation

This document converts the established mission and the owner's confirmed platform direction into a first traceable requirements baseline. It is not a claim that stakeholder discovery, legal research, engineering validation or product implementation is complete.

The target is a lifecycle decision-support product for solar power plant projects, initially focused on Iran. The product consists of:
- **Android application — primary product.**
- **Static Web application — complementary product.**

Both are required to provide useful functionality without depending on a continuously available SPARK backend. The Web product must be deployable as static assets. Android must be a genuine Android application; a WebView-only wrapper is not presumed acceptable.

## 2. Requirement status vocabulary

- **CONFIRMED:** explicitly established mission/owner constraint.
- **DERIVED:** necessary consequence of a confirmed mission requirement.
- **PROVISIONAL:** plausible product requirement requiring discovery or owner review.
- **DEFERRED:** intentionally not decided pending evidence.
- **OUT OF SCOPE:** excluded unless change control approves it.

## 3. Product-level requirements

| ID | Requirement | Status | Acceptance evidence |
|---|---|---|---|
| PR-001 | Deliver an Android application as the primary product. | CONFIRMED | Installable Android artifact; target-device test record. |
| PR-002 | Deliver a functional Static Web application as a complementary product. | CONFIRMED | Static build deploys and core workflows run on supported browsers without an application server. |
| PR-003 | Both platforms support useful offline operation. | CONFIRMED | Network-disabled workflow test with persisted data and documented boundaries. |
| PR-004 | Do not require a SPARK-operated backend for core single-user workflows. | CONFIRMED | Core workflows work with backend/network unavailable. |
| PR-005 | Keep domain rules, calculation specifications, validation and data schemas consistent across platforms where feasible. | DERIVED | Shared conformance tests and documented platform adapters. |
| PR-006 | Support the full solar plant lifecycle from opportunity through end-of-life. | CONFIRMED | Lifecycle process coverage matrix and traceable implemented workflows. |
| PR-007 | Prioritize Iran-specific law, institutions, climate, grid, land, market and supply-chain context. | CONFIRMED | Jurisdiction-tagged evidence and workflow coverage. |
| PR-008 | Distinguish evidence, assumptions, estimates, forecasts, interpretations and recommendations. | DERIVED | Provenance and uncertainty visible in records and reports. |
| PR-009 | Do not represent screening outputs as legal, engineering, investment or grid approval. | CONFIRMED | UI disclaimers, boundary tests and workflow controls. |
| PR-010 | Preserve import/export, backup/restore and data migration capabilities. | PROVISIONAL | Round-trip and restore tests; format specification. |
| PR-011 | Support Persian RTL and English technical identifiers. | CONFIRMED | RTL/LTR layout, search and mixed-script tests. |
| PR-012 | Support Day and Night themes. | PROVISIONAL | Theme contrast and persistence tests. |

## 4. Functional domain requirements

### 4.1 Knowledge and evidence
- FR-KN-001: Store searchable technical, legal, regulatory, commercial and operational knowledge records.
- FR-KN-002: Every material claim can reference source identity, publisher, dates, jurisdiction, scope, evidence grade, limitations and verification status.
- FR-KN-003: Preserve version history and supersession/amendment relationships.
- FR-KN-004: Distinguish primary legal text from secondary interpretation and procedural guidance.
- FR-KN-005: Search and filter by lifecycle stage, technology, geography, date, authority and status.

### 4.2 Project and lifecycle management
- FR-PM-001: Manage one or more plant projects and their lifecycle stage.
- FR-PM-002: Maintain project identity, location, capacity, technology, stakeholders, milestones and status.
- FR-PM-003: Track permits, obligations, dependencies, deadlines, documents and responsible parties.
- FR-PM-004: Track feasibility assumptions, decisions, risks, actions and unresolved blockers.
- FR-PM-005: Support project-level reports with source and assumption traceability.

### 4.3 Solar resource and GIS
- FR-GIS-001: Represent resource potential separately from physical constraints, environmental/legal exclusions, infrastructure proximity, grid capacity and land availability.
- FR-GIS-002: Attach source, vintage, resolution, CRS, units, processing and license metadata to each spatial layer.
- FR-GIS-003: Show exclusion reasons and allow sensitivity analysis of criteria/weights.
- FR-GIS-004: Never infer land title, permitability or grid hosting capacity from resource suitability or proximity alone.
- FR-GIS-005: Provide a staged path from regional screening to site-specific due diligence.

### 4.4 Engineering and energy
- FR-ENG-001: Define calculation models with equations, units, assumptions, boundary conditions and applicability limits.
- FR-ENG-002: Separate preliminary estimates from detailed engineering and bankable studies.
- FR-ENG-003: Record DC/AC sizing, equipment, losses, electrical design, protection and grid assumptions as model inputs/outputs when supported.
- FR-ENG-004: Expose uncertainty and sensitivity in energy-yield results.
- FR-ENG-005: Do not claim model validation without reference cases and test evidence.

### 4.5 Economics and finance
- FR-FIN-001: Model CAPEX, OPEX, revenues, cash flow, financing, tax, FX, inflation and risk as versioned inputs.
- FR-FIN-002: Support scenario and sensitivity analysis.
- FR-FIN-003: Distinguish tariff/contract eligibility from generic market price assumptions.
- FR-FIN-004: Display currency, price base date, nominal/real basis, tax treatment and assumptions.
- FR-FIN-005: Never present modeled revenue, LCOE or returns as guaranteed outcomes.

### 4.6 Delivery, operations and end-of-life
- FR-LC-001: Support procurement, supplier evaluation, EPC, contracts and logistics records.
- FR-LC-002: Support construction schedule, cost, quality, HSE and change tracking.
- FR-LC-003: Support commissioning, inspection, acceptance and grid synchronization evidence.
- FR-LC-004: Support asset register, maintenance, work orders, incidents, warranty and performance history.
- FR-LC-005: Support degradation, repowering, life extension, decommissioning and recycling records.

## 5. Cross-cutting quality requirements

| ID | Quality attribute | Initial requirement / validation direction |
|---|---|---|
| NFR-OFF-001 | Offline | Core local workflows remain usable without network; explicitly label features requiring connectivity. |
| NFR-DATA-001 | Integrity | Transaction-safe persistence, schema validation, migration and corruption detection/recovery. |
| NFR-DATA-002 | Portability | Documented export format; no opaque lock-in for core project data. |
| NFR-SYNC-001 | Synchronization | No mandatory sync service; if sync is later introduced, conflict semantics and user control are explicit. |
| NFR-SEC-001 | Security | Local data protection, least privilege, secure handling of secrets and threat model. |
| NFR-PRIV-001 | Privacy | Data minimization; user can understand where project data is stored and transmitted. |
| NFR-UX-001 | Usability | Responsive, accessible, dense-but-readable professional UI; Persian RTL and mixed-script support. |
| NFR-TEST-001 | Testability | Automated unit, integration, numerical, migration and platform tests. |
| NFR-PORT-001 | Platform | Static hosting for Web; supported Android packaging and lifecycle behavior. |
| NFR-PERF-001 | Performance | Establish measurable targets after representative data volumes and target devices are identified. |

## 6. Platform architecture constraints and open decisions

**Fixed constraints**
1. Android + Static Web are the product targets.
2. Offline-first is a product requirement.
3. No mandatory backend for core use.
4. Shared domain semantics and calculation conformance are preferred.
5. The Web deliverable must be static-host compatible.

**Not yet selected**
- Native Android language/framework and Web framework.
- Shared code strategy (portable domain package, generated schemas, shared tests or other).
- Local database and migration approach.
- GIS rendering and spatial analysis engine.
- Numerical computation strategy and worker/isolate boundaries.
- PWA installation/cache strategy.
- Optional synchronization, collaboration and remote knowledge update mechanisms.
- Packaging, signing, release and update channels.

These require comparative research and architecture decision records. Do not select based on familiarity alone.

## 7. Data and operational constraints

- Project data must remain distinguishable from shared reference knowledge.
- Source records must preserve legal licensing and attribution obligations.
- Large raster, imagery and engineering files should not be committed indiscriminately to Git.
- Import must validate schema, size, format and provenance; failures must not silently corrupt existing data.
- Backup and restore must be testable, not merely described.
- Migration must preserve identifiers, provenance and audit history.
- User-facing dates may be Jalali; persisted timestamps must use an unambiguous canonical representation.

## 8. Discovery gaps

The following cannot be silently assumed:
1. Primary user personas and role permissions.
2. Project scale: utility, C&I, rooftop, distributed/aggregated and portfolio use.
3. Single-user versus multi-user workflows.
4. Required level of engineering fidelity and professional sign-off boundaries.
5. Expected project counts, asset counts, raster sizes and offline data footprint.
6. Required GIS functions: viewing, vector analysis, raster analysis, routing, suitability or field capture.
7. Device/Android minimum version and supported browser matrix.
8. Data import/export interoperability requirements.
9. Whether local encryption and multi-profile access are mandatory.
10. Update cadence and ownership for legal and technical knowledge.
11. User's preferred first operational vertical slice.

## 9. Acceptance status

This is a provisional requirements baseline created from the approved mission scope and confirmed platform direction. It is not yet owner-approved as a complete requirements specification. G1 cannot pass until stakeholder/use-case discovery, measurable acceptance criteria, traceability and owner review are complete.
