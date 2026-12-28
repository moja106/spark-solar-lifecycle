# SPARK Iran Ecosystem — Domain Model Expansion

**Revision:** 2.0.0  
**State:** PROPOSED; extends SPK-DOM-BASE-001

## Principal company engagement

PrincipalCompanyEngagement 1:N MandateScope, EngagementContract, Project, EngagementDecision and EngagementDeliverable. MandateScope records effective period, included/excluded services, delegated authority, responsibilities, approval limits, reporting obligations and source contract. Do not infer legal authority from application role.

## Contextual stakeholder model

Party = Person or Organization. PartyRoleAssignment links Party to Engagement, Project, Site, Contract or Asset with role, validity period, responsibility, authority scope and provenance. Roles include investor, asset owner, landowner, buyer/offtaker, industrial consumer, developer, consultant, EPC, supplier, lender, authority, grid operator, insurer, reviewer and O&M provider. Multiple roles and multiple parties are permitted.

## Project and plant model

Project 1:N ProjectAlternative, Site, PlantConfiguration, WorkPackage, Milestone, PermitApplication, Contract, Risk, Decision and FinancialScenario. Site 1:N Parcel and GIS assessment. PlantConfiguration stores capacity basis, technology, components, electrical topology, resource/yield assessment and model version. Site proximity is not grid hosting capacity; resource screening is not land title or permit approval.

## Evidence and knowledge model

Source → EvidenceClaim → EvidenceAssessment. Claims link N:M to requirements, assumptions, calculations, decisions, permits, contracts and reports. KnowledgeDomain → Subdomain → LearningObjective → CompetencyRequirement → LearningResource → Exercise → Assessment. Prerequisite edges form a directed graph. KnowledgeGap records target proficiency, current assessment, priority and evidence.

## Lifecycle event and end-of-life model

LifecycleEvent records stage transition, timestamp, actor, evidence, approval and reason. DecommissioningPlan links to assets, hazardous/non-hazardous waste streams, reuse candidates, recycling route, contractor, permits, restoration and financial liability. Retain chain-of-custody and disposition evidence.

## Iranian jurisdiction model

RegulatoryInstrument has issuer, instrument number, publication date, effective interval, amendment/repeal links, source document, jurisdiction, scope, applicability predicate and verification status. TariffSchedule and GridCodeRule are versioned and must not be used as current defaults without authoritative verification.

## Financial and engineering traceability

CalculationRun stores model ID/version, input snapshot, unit conversions, source/assumption IDs, outputs, uncertainty, warnings, execution timestamp and reference test result. Project and equity cash flows are separate. Revenue route is explicit and route-specific.

## Open design

Identity/access model, encryption, attachments, Persian search, offline GIS packaging, decimal arithmetic and optional synchronization remain design decisions requiring threat models and prototypes.
