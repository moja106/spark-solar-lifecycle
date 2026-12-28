# SPARK Iran Ecosystem — Product Requirements Extension

**Mission:** SPARK-IRAN-ECOSYSTEM-001  
**Status:** Proposed requirements baseline for research and implementation; not yet owner-accepted at requirement level.  
**Parent:** `requirements/REQUIREMENTS-BASELINE.md`

## Product roles
- Consultant / adviser (primary)
- Investor / asset owner
- Landowner / site provider
- Industrial energy consumer
- Project developer
- EPC / O&M contractor
- Supplier / manufacturer
- Financing partner
- Technical/legal reviewer

Role support does not imply multi-user cloud collaboration in the first offline-first release. A local single-user profile must support multiple represented parties and role relationships.

## Functional requirements

### FR-BIZ — Business development and CRM
- FR-BIZ-001: Create and maintain people and organizations with multiple contact channels and provenance.
- FR-BIZ-002: Associate parties with multiple roles and relationships (client, investor, landowner, buyer, developer, EPC, supplier, lender, authority, O&M).
- FR-BIZ-003: Track leads, qualification, opportunities, interactions, tasks, follow-ups, proposals, negotiations and contracts.
- FR-BIZ-004: Associate multiple projects, sites, proposals and documents with one client engagement.
- FR-BIZ-005: Maintain pipeline stage history, owner, next action, due date and loss reason.

### FR-PROJ — Project and opportunity lifecycle
- FR-PROJ-001: A project may have multiple sites/parcels, parties, technical alternatives, revenue routes, permits, contracts and financial scenarios.
- FR-PROJ-002: Support development stages from lead/pre-feasibility through permitting, design, procurement, construction, commissioning, operation and end-of-life.
- FR-PROJ-003: Maintain stage gates, dependencies, milestone dates, responsibilities, costs, risks and evidence.
- FR-PROJ-004: Preserve immutable audit history for material decisions and scenario revisions.

### FR-SITE — Site and GIS
- FR-SITE-001: Store location, geometry, CRS, parcel references, area, terrain and land-right evidence separately.
- FR-SITE-002: Attach resource, climate, terrain, environmental, access and grid layers with source, vintage, resolution, license and checksum metadata.
- FR-SITE-003: Produce preliminary suitability screening with explicit limitations.
- FR-SITE-004: Never infer title, land-use permission, environmental approval or grid hosting capacity from coordinates or proximity alone.
- FR-SITE-005: Compare candidate sites and retain screening assumptions/results.

### FR-TECH — Engineering
- FR-TECH-001: Store AC and DC capacities as distinct typed quantities.
- FR-TECH-002: Support PV module, inverter, string, orientation, tilt, shading, loss, availability, degradation and storage assumptions.
- FR-TECH-003: Produce versioned energy-yield estimates with source weather/resource dataset and method provenance.
- FR-TECH-004: Distinguish screening estimate, simulation, independent engineering assessment and measured generation.
- FR-TECH-005: Every released model must expose inputs, units, method, model version, assumptions, limits and reference test vectors.

### FR-FIN — Financial modeling
- FR-FIN-001: Maintain independent project and equity cash flows.
- FR-FIN-002: Model CAPEX, OPEX, financing, debt service, revenue, tax, insurance, replacements, degradation and residual value.
- FR-FIN-003: Support NPV, project IRR, equity IRR, payback, LCOE and DSCR where applicable.
- FR-FIN-004: Support scenario, sensitivity and break-even analysis.
- FR-FIN-005: Every monetary value records currency, rial/toman scale, price date, nominal/real basis, FX assumption and source.
- FR-FIN-006: Revenue models are separate, versioned and applicability-scoped; no universal tariff assumptions.
- FR-FIN-007: Unverified/conflicted tariff rules cannot be silently used as default calculation inputs.

### FR-LEGAL — Regulatory and permits
- FR-LEGAL-001: Store legal instruments with issuing authority, identifier, publication/effective dates, scope, source, amendments and status.
- FR-LEGAL-002: Distinguish legal instrument publication date, effective date, expiry/repeal and last verification date.
- FR-LEGAL-003: Represent obligations and permits as applicability rules, required evidence, responsible party, dependencies and workflow status.
- FR-LEGAL-004: Show whether each rule is verified, conflicted, historical, pending or user-entered assumption.
- FR-LEGAL-005: Never present automated workflow guidance as legal opinion or formal approval.

### FR-PROC — Procurement
- FR-PROC-001: Maintain manufacturer/model technical catalogue, certificates, warranty, source and verification date.
- FR-PROC-002: Record supplier quotes with validity, currency, Incoterms/delivery, tax, availability and payment terms.
- FR-PROC-003: Compare offers against technical requirements and identify deviations.
- FR-PROC-004: Separate list price, quote, contract price and delivered project cost.

### FR-EPC — Project delivery
- FR-EPC-001: Support WBS, schedule, milestones, budget, commitments, actuals and forecasts.
- FR-EPC-002: Manage EPC scope, tender, bid evaluation, contract, variation, claims, QA/QC and handover.
- FR-EPC-003: Link inspections, non-conformities, test certificates and commissioning evidence to equipment/work packages.
- FR-EPC-004: Preserve change history and responsibility.

### FR-OAM — Operations and assets
- FR-OAM-001: Maintain plant/equipment asset register, serials, warranty and service history.
- FR-OAM-002: Import generation, meter, inverter and SCADA data from documented formats.
- FR-OAM-003: Calculate availability and performance indicators only when required inputs and definitions are available.
- FR-OAM-004: Manage preventive/corrective maintenance, incidents, spare parts and lifecycle events.

### FR-KM — Knowledge and documents
- FR-KM-001: Store documents with classification, source, version, checksum, date, license and linked entities.
- FR-KM-002: Search metadata and supported text content offline.
- FR-KM-003: Preserve legal and technical source snapshots where permitted by license.
- FR-KM-004: Export project dossiers and evidence manifests.

### FR-CONS — Consulting workbench
- FR-CONS-001: Generate Persian preliminary site assessment, feasibility, financial memo, due diligence, investment proposal, permitting checklist, tender comparison and project status reports.
- FR-CONS-002: Reports identify data sources, assumptions, unknowns, limitations, model versions and issue date.
- FR-CONS-003: Support reusable templates and editable professional narrative.
- FR-CONS-004: Generate outputs from linked structured records, not manually retyped disconnected values.

## Cross-cutting requirements
- FR-X-001: Core single-user workflows work offline.
- FR-X-002: Android and Web share versioned domain contracts and canonical fixtures.
- FR-X-003: Backup/restore preserves IDs, relationships, attachments and evidence checksums.
- FR-X-004: Migrations are versioned, tested and recoverable.
- FR-X-005: No destructive import or conflict resolution without explicit user action.
- FR-X-006: Persian RTL, mixed-script identifiers and Jalali display with canonical date storage.
- FR-X-007: Exactly Day and Night themes.
- FR-X-008: Every material fact/model result exposes provenance and verification status.
- FR-X-009: User data remains local unless a separately approved integration explicitly transmits it.
- FR-X-010: Static Web deploys without a SPARK-operated backend.

## Priority and release slicing
P0 first integrated slice: CRM party + lead/opportunity + project + site record + scenario assumptions + preliminary financial comparison + regulatory checklist + Persian consulting report + backup/restore.
P1: GIS layer import/view, energy-yield screening, procurement quotes, EPC schedule and evidence.
P2: advanced engineering integrations, operational telemetry ingestion, asset lifecycle, advanced market intelligence and optional synchronization.

Priority does not permit representing P1/P2 modules as present in P0.

## Acceptance linkage
Every FR must map to a measurable acceptance criterion, schema, UI workflow and automated/manual test. This extension must be reconciled with `requirements/ACCEPTANCE-CRITERIA.md` before release gating.
