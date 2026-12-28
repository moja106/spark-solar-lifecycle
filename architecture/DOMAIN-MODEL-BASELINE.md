# SPARK Domain Model Baseline

**Artifact:** SPK-DOM-BASE-001  
**Revision:** 2.0.0  
**State:** PROPOSED DESIGN — implementation/conformance pending

## 1. Core aggregate and bounded contexts

- **Principal Engagement:** company, mandate, scope, delegated authority, responsibilities, contract, service and engagement history.
- **Party & Stakeholder:** organization, person, contact, contextual role assignment and relationship.
- **Project Development:** project, alternative, lifecycle stage, work package, milestone, dependency, cost, commitment, risk, issue and decision.
- **Site & Land:** site, parcel, geometry, CRS, land right, land-use/environmental constraint, access and grid reference.
- **Plant Engineering:** configuration, technology, equipment model, electrical design, storage, resource dataset, yield assessment and calculation.
- **Commercialization & Finance:** revenue route, tariff version, electricity contract, scenario, cash flow, finance, tax, FX and financial metric.
- **Regulatory:** instrument, provision, applicability, obligation, permit, application, approval and compliance evidence.
- **Procurement & EPC:** manufacturer, product, certificate, warranty, supplier, quote, bid, purchase order, delivery, EPC contract, inspection and nonconformity.
- **Commissioning & Operations:** commissioning test, handover, asset, meter, telemetry, production, incident, maintenance, spare and warranty claim.
- **Knowledge & Evidence:** source, claim, evidence assessment, research finding, assumption, document/version, competency, learning objective and knowledge gap.
- **Consulting & Reporting:** due diligence, assessment, report template, report, section, deliverable and artifact manifest.

## 2. Relationship invariants

- One principal company engagement can own/coordinate N projects and N contracts.
- Each project can involve N organizations/persons through contextual project-party roles.
- Project 1:N sites; site 1:N parcels; project 1:N plant configurations and financial scenarios.
- Project 1:N work packages, milestones, permits, contracts, risks, decisions and evidence.
- Commissioned project 1:N plant assets; asset 1:N production, maintenance, incidents and warranty events.
- Claim/evidence N:M source, assumption, calculation, decision and report.
- A party role is not a global mutually exclusive party type.
- A party participating in one project does not become an independent SPARK customer by default.

## 3. Data semantics

Use stable IDs, UTC timestamps, versioned schemas, explicit relationship IDs and canonical serialization. Physical quantities require value, unit, dimension and basis. Currency requires decimal amount, currency code, scale (IRR/toman), price date and nominal/real basis. Distinguish kWp DC, kWac, MWp, MWac, kWh and kW. Never infer missing units or dates.

Evidence and derived results retain source, publisher, dates, jurisdiction, applicability, grade, status, limitations, model/version, input snapshots, assumptions, uncertainty and execution time.

## 4. Platform mapping

Web IndexedDB and Android Room adapters must preserve shared domain semantics and IDs. Canonical JSON schemas and fixtures are the interchange contracts. Golden tests cover relationship round-trip, units, decimal precision, Persian/Latin strings, Jalali rendering, migration, backup/restore and unsupported schema versions.

## 5. Open design decisions

Encryption and key recovery, attachment storage, full-text Persian search, GIS package/offline cache, decimal arithmetic, sync/conflict semantics and report-template extensibility require evidence and ADRs. This model is not implemented or owner-accepted in full.
