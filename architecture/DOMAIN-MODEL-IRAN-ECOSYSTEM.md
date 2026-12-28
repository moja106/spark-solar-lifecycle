# SPARK Iran Ecosystem — Domain Model Expansion

**Status:** Proposed domain model; implementation and cross-platform validation pending.  
**Mission:** SPARK-IRAN-ECOSYSTEM-001  
**Supersedes:** Nothing. Extends `architecture/DOMAIN-MODEL-BASELINE.md`.

## 1. Modeling principles

- Separate commercial relationship, project, physical site, plant design, asset and operational record.
- A project is not necessarily a single site, single plant configuration or single revenue model.
- Parties have roles in context; do not encode role as a mutually exclusive party type.
- Legal instruments and tariff schedules are versioned and time-scoped.
- Technical quantities carry dimensions and units.
- Money carries currency, scale, price date and nominal/real basis.
- Evidence is a first-class entity linked to claims, assumptions, calculations, decisions and reports.
- Estimates, measurements and contractual values remain distinguishable.
- IDs are stable across Android/Web export and import.

## 2. Bounded contexts and principal entities

### Party and relationship context
- Party (abstract)
- Person
- Organization
- ContactPoint
- PartyRoleAssignment
- PartyRelationship
- ClientEngagement
- Interaction
- Activity / Task

Party roles are contextual and many-to-many: client, investor, landowner, buyer/off-taker, developer, consultant, EPC, supplier, lender, authority, grid operator, O&M provider, insurer, reviewer.

### Business development context
- Lead
- Opportunity
- Qualification
- AdvisoryService
- Proposal
- ProposalVersion
- Negotiation
- Contract
- PipelineStageEvent
- FollowUp

### Project development context
- Project
- ProjectStage
- ProjectAlternative
- WorkPackage
- Milestone
- Dependency
- CostItem
- Commitment
- ChangeRequest
- Risk
- Issue
- Decision

### Site and land context
- Site
- Parcel
- Geometry
- CoordinateReferenceSystem
- LandRight
- LandUseConstraint
- EnvironmentalConstraint
- AccessFeature
- GridAssetReference
- SiteAssessment
- GISLayer
- GISDatasetMetadata

### Plant engineering context
- PlantConfiguration
- PVModuleModel
- InverterModel
- MountingSystem
- StringDesign
- ElectricalDesign
- StorageSystem
- LossAssumption
- WeatherDataset
- SolarResourceDataset
- EnergyYieldAssessment
- EngineeringCalculation
- CalculationVersion

### Commercialization and finance context
- RevenueModel
- TariffSchedule
- TariffVersion
- ElectricityContract
- OfftakeProfile
- EnergySettlement
- FinancialScenario
- FinancialAssumption
- CashFlow
- FinancingOffer
- DebtFacility
- TaxAssumption
- SensitivityCase
- FinancialMetric

RevenueModel values are separate types: guaranteed purchase, Green Board exchange, bilateral contract, self-consumption/avoided cost, captive/behind-the-meter, and other jurisdictionally permitted route. Each type has its own eligibility and revenue calculation contract.

### Regulatory context
- RegulatoryInstrument
- RegulatoryProvision
- ApplicabilityRule
- Obligation
- PermitType
- PermitApplication
- Approval
- ComplianceEvidence
- RegulatoryWorkflow
- AuthorityContact

### Procurement and EPC context
- Manufacturer
- ProductModel
- TechnicalSpecification
- Certificate
- Warranty
- Supplier
- SupplierQuote
- Bid
- BidEvaluation
- PurchaseOrder
- Delivery
- EPCContract
- Inspection
- NonConformity
- CommissioningTest
- HandoverPackage

### Operations and asset context
- PlantAsset
- EquipmentAsset
- Meter
- TelemetryImport
- ProductionRecord
- PerformanceAssessment
- Incident
- MaintenancePlan
- MaintenanceEvent
- SparePart
- WarrantyClaim
- AssetLifecycleEvent

### Knowledge and reporting context
- Document
- DocumentVersion
- Source
- EvidenceClaim
- EvidenceAssessment
- Assumption
- ResearchFinding
- ReportTemplate
- Report
- ReportSection
- ArtifactManifest

## 3. Critical relationships

- Party N:M Project through ProjectPartyRole.
- Party N:M Opportunity through OpportunityPartyRole.
- ClientEngagement 1:N Opportunity and Project.
- Project 1:N Site; Site 1:N Parcel; Parcel may be associated with multiple projects under explicit legal/contractual rights.
- Project 1:N PlantConfiguration and FinancialScenario.
- PlantConfiguration 1:N EnergyYieldAssessment.
- Project 1:N RevenueModel selection / commercial route assessment; a scenario may compare multiple routes but one contract's actual terms must be explicit.
- Project 1:N PermitApplication, Contract, WorkPackage, Risk and Decision.
- Project 1:N SupplierQuote and BidEvaluation.
- Commissioned Project 1:N PlantAsset.
- PlantAsset 1:N ProductionRecord, Incident, MaintenanceEvent and WarrantyClaim.
- EvidenceClaim N:M Source and N:M Assumption/Calculation/Decision/Report through explicit links.
- Document N:M Party, Project, Site, Asset, Permit, Contract and EvidenceClaim.

## 4. Typed quantities and money

Do not store naked floating-point numbers for semantically distinct quantities.

Examples:
- Capacity: value + unit + basis (kWp DC, kWac, MWp DC, MWac).
- Energy: value + unit + interval + meter/source status.
- Irradiation/irradiance: value + unit + period and plane.
- Area: value + unit and geometry/measurement provenance.
- Currency amount: decimal value + currency code + scale (IRR/toman) + price date + nominal/real basis + FX source if converted.
- Rate: value + numerator/denominator units + applicability + effective interval.
- Percentage: defined denominator and calculation basis.

Persist canonical dates/timestamps; format Jalali in presentation layer. Never infer missing units or dates.

## 5. Evidence and calculation traceability

Every derived result must link:
- Calculation/model ID and version.
- Input record IDs and snapshots.
- Source/evidence IDs.
- User-entered assumptions.
- Unit conversions.
- Execution timestamp.
- Declared uncertainty and limitations.

A report must reproduce the assumptions and source states used at generation time, even if a source record is updated later.

## 6. Offline and cross-platform serialization

Use stable UUIDs, schema version, created/updated timestamps, explicit relationship IDs and deterministic canonical serialization. Avoid platform-specific entity serialization as the interchange contract.

The Web IndexedDB and Android Room adapters must map to the same domain semantics. Golden fixtures must test:
- create/read/update round trip;
- relationship preservation;
- decimal and unit preservation;
- Persian and Latin strings;
- Jalali display from canonical date;
- backup/restore;
- schema migration;
- unknown optional field behavior;
- rejection of unsupported major schema versions.

## 7. Open design decisions

- Local profile encryption and key recovery.
- Attachment storage and size limits.
- Full-text search engine and Persian tokenization.
- Offline GIS package storage and cache eviction.
- Decimal arithmetic library/representation for financial calculations.
- Conflict model if synchronization is later introduced.
- Whether report templates are bundled, user-editable or both.

These require threat modeling, prototype evidence and ADRs before release.
