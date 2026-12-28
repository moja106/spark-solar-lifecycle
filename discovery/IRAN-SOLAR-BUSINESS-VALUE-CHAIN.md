# Iran Solar Business Model and Value-Chain Map — Initial Research Baseline

**Mission:** SPARK-IRAN-ECOSYSTEM-001  
**Status:** INITIAL HYPOTHESIS MAP — not legal validation or market completeness  
**As of:** 2026-12-28

## 1. Value-chain actors

| Actor | Commercial role | Typical SPARK records/workflows |
|---|---|---|
| Investor / asset owner | Capital provider, owner, off-taker or sponsor | Investment mandate, capital, return/risk profile, approvals |
| Landowner / lessor | Site provider or joint-venture partner | Parcel, tenure evidence, lease/option, constraints, negotiations |
| Industrial/commercial consumer | Electricity buyer, self-consumer or compliance-driven buyer | Load profile, bills, demand, supply contract, renewable obligation |
| Project developer | Originates and advances project | Opportunity, development rights, permits, grid request, development costs |
| Consultant / adviser | Screens, analyzes, structures and advises | CRM, due diligence, feasibility, financial model, advisory proposal |
| EPC contractor | Engineering, procurement and construction | Scope, tender, contract, schedule, quality, variation, handover |
| Equipment supplier | Supplies modules, inverters, structures, electrical equipment, storage | Catalogue, datasheet, warranty, quote, delivery, compatibility |
| Lender / financier | Debt, credit, lease or structured finance | Term sheet, covenants, drawdown, repayment, security |
| SATBA / Ministry / authorities | Program, permit, policy or purchase counterpart as applicable | Official instrument, application, correspondence, approvals |
| Grid operator / distribution company | Connection study, technical requirements, metering and network interface | Connection request, study, conditions, meter, commissioning |
| Energy Exchange / market participants | Market access, trading and settlement | Eligibility, market rules, contract, nominations, settlement |
| O&M provider | Operates and maintains plant | SLA, preventive/corrective work, availability, warranty |
| Insurer / auditor / technical adviser | Risk transfer and independent review | Policy, inspection, due diligence, claims, audit |

This map is a discovery scaffold. Responsibilities and counterparties must be confirmed for each specific project type and current instrument.

## 2. Commercial routes to model separately

### A. Guaranteed purchase arrangements
Potential revenue route under applicable Ministry/SATBA instruments and contracts. Must capture capacity band, technology, storage conditions, project eligibility, contract term, base price, indexation/adjustment, metering, payment/settlement, curtailment and termination. Do not extrapolate a rate from one capacity band or year.

### B. Green electricity exchange
Market-based route requiring separate eligibility, registration, trading, scheduling/measurement, settlement and transaction-cost research. A quoted market price is not a guaranteed project revenue assumption.

### C. Bilateral electricity contracts
Contractual supply route. Model buyer credit, contract price and adjustment, delivery profile, network charges, imbalance/settlement, metering, term, guarantees and default.

### D. Industrial renewable procurement / compliance
Investigate Article 16 obligations and implementing rules by customer category, consumption threshold, compliance percentage, procurement method, reporting period and non-compliance charge. Treat any threshold or rate as time-bound and source-verified.

### E. Self-consumption / behind-the-meter
Model hourly or interval load matching, avoided energy cost, demand charges where applicable, export rules, backup/storage, grid availability, interconnection and resilience value. Avoid assuming all generated energy earns an export tariff.

### F. Distributed / rooftop / aggregated support programs
Separate household, public-building, social-support, commercial rooftop and aggregated schemes. Program eligibility, financing, contracting, ownership and revenue distribution may differ.

### G. Development, EPC and service businesses
Model fee-based development, owner's engineering, EPC margin, project management, O&M contracts, monitoring, asset management and due-diligence services independently from electricity-sale revenue.

## 3. Mandatory comparison dimensions

For each project option, compare:
- Sponsor/owner and asset ownership.
- Customer/off-taker and credit quality.
- Capacity and connection voltage.
- Site and land status.
- Legal route and permits.
- Contract counterparty and term.
- Revenue basis, adjustment and settlement.
- Energy yield, profile, curtailment and losses.
- CAPEX/OPEX and FX exposure.
- Financing and tax assumptions.
- Construction and schedule risk.
- Grid and market access risk.
- Insurance, warranties and O&M.
- Exit, transfer, termination and dispute terms.
- Evidence grade and date validity.

## 4. Core entities suggested for domain model

Party, Person, Organization, Role, Relationship, Lead, Opportunity, ClientEngagement, AdvisoryService, Proposal, Contract, Project, Site, Parcel, LandRight, GridConnection, PlantConfiguration, Equipment, Supplier, Quotation, Permit, RegulatoryInstrument, Obligation, Task, Milestone, WorkPackage, Risk, CostItem, RevenueModel, TariffVersion, FinancialScenario, EnergyYieldEstimate, Measurement, Asset, MaintenanceEvent, Document, EvidenceClaim, Source, Decision, Report.

Relationships must be many-to-many where justified: a project can have multiple parties, parcels, permits, contracts, suppliers and revenue scenarios. Avoid embedding all project details in one project JSON record.

## 5. Consultant's operating loop

Discover lead → qualify need and authority → capture client/site/load evidence → select feasible commercial routes → screen site/grid/legal constraints → build technical alternatives → build financial scenarios → identify risks and missing evidence → prepare advisory deliverable → agree mandate/contract → manage development execution → commission and hand over → monitor asset and client relationship.

## 6. Open research questions

- Which project types and capacity bands are actually most commercially accessible to an independent consultant?
- What current SATBA registration/application portals and documents are used for each route?
- What current Green Board eligibility and settlement rules apply to renewable generators and consumers?
- What exact Article 16 obligation applies to each industrial customer segment and year?
- How do bilateral contracts interact with network access, balancing and metering?
- What regional grid hosting-capacity data is public and current?
- Which banks/financiers currently offer relevant facilities, and on what documented terms?
- What are the actual local supplier/EPC qualification and warranty practices?
- Which consulting deliverables are requested by investors, landowners, industrial clients, lenders and authorities?

Do not close these questions by assumption. Resolve with dated sources, interviews or documented user-provided evidence.
