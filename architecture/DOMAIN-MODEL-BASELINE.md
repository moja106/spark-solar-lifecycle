# SPARK Domain Model Baseline

Artifact: SPK-DOM-BASE-001  
Revision: 0.1.0  
State: PROVISIONAL DESIGN; validation pending.

## Principles
1. Project records are separate from shared reference knowledge.
2. Stable identifiers are immutable; labels are localizable.
3. Persist timestamps in UTC ISO 8601; render Jalali/Gregorian according to locale.
4. Every physical quantity carries a unit; monetary values carry currency, price date and nominal/real basis.
5. Evidence records preserve source, publisher, dates, scope, grade, status and limitations.
6. Model outputs preserve model/version, inputs, assumptions, units and uncertainty; they are not silently promoted to measurements or guarantees.
7. Records are exportable in a documented versioned format with attachment checksums.
8. No synchronization or multi-user conflict policy is implied in the first single-user slice.

## Initial aggregates
- Project: identity, title, lifecycle stage, jurisdiction, location, capacity hypothesis, technology hypothesis, status and timestamps.
- Site: project link, geometry/location, CRS, land/tenure status, constraints and source references.
- EvidenceSource: publisher, title, URL/identifier, publication/access dates, type, license, checksum, grade and status.
- Claim: statement, scope, evidence links, limitations, grade and verification status.
- DocumentAsset: file metadata, media type, size, SHA-256, license/classification and storage reference.
- Assumption: parameter, typed value, unit, basis/date, source, owner and validity period.
- CalculationRun: model/version, input/output snapshots, units, warnings and reproducibility metadata.
- Obligation: legal/source link, authority, applicability, due date, responsible party, status and discharge evidence.
- Task: action, owner, due date, dependencies, status and evidence.
- DecisionRecord: alternatives, criteria, assumptions, rationale, authority and timestamp.
- Asset and WorkOrder are later lifecycle aggregates, not part of the initial slice.

## First vertical slice
Create, list, inspect and edit a solar project; record title, Iran jurisdiction, optional province/city/site note, capacity hypothesis (MWp), technology hypothesis and lifecycle stage; persist locally; reopen offline; search/filter; export a versioned backup; validate/import it into a clean profile; preserve stable IDs and timestamps. Display that user-entered values are hypotheses, not validated engineering or legal facts.

Excluded: GIS suitability, yield, tariff/finance calculations, legal applicability conclusions, sync, collaboration and telemetry.

## Lifecycle codes
OPPORTUNITY, RESOURCE_ASSESSMENT, REGIONAL_SCREENING, SITE_DUE_DILIGENCE, GRID_FEASIBILITY, TECHNICAL_FEASIBILITY, LEGAL_PERMITS, FINANCIAL_FEASIBILITY, PROCUREMENT_EPC, CONSTRUCTION, COMMISSIONING, OPERATIONS_MAINTENANCE, REPOWERING, DECOMMISSIONING.

## Open validation
Project scale, roles, required fields, location representation, units, attachments, local encryption and retention require discovery. Project metadata is not evidence of legal or engineering validation.