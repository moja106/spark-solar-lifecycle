# SPARK-IRAN-ECOSYSTEM-001 — Research Execution Plan

**Status:** ACTIVE / baseline plan; domain research not complete  
**Market:** Iran  
**As-of baseline:** 2026-12-28  
**Parent:** `missions/SPARK-IRAN-ECOSYSTEM-001/00-MISSION-CHARTER.md`

## Research protocol

For every claim or dataset:
- Capture exact claim, publisher, title, source URL/document number, publication/effective/access dates, geography, technology and capacity scope, units, method, license, limitations and evidence grade.
- Prefer the issuing authority's signed instrument, official gazette, official portal, official technical code or primary dataset. Secondary reporting is a discovery route, not a substitute.
- Preserve conflicting versions and determine applicability, amendment, repeal and supersession status.
- Never put a tariff, legal obligation, technical threshold, equipment price or resource yield into a production calculation merely because it appears in a search result.
- Separate current, historical, proposed, expired, conditional and unknown records.
- Every model input must be traceable to a source or explicitly labeled user assumption.
- Research outputs must be converted into requirements, data schemas, calculation specifications, workflows and tests.

## Workstreams and required completion outputs

| ID | Workstream | Required research outputs | Product outputs |
|---|---|---|---|
| R01 | Iran market intelligence | Capacity, pipeline, generation, demand, geography, customer segments, participants, competition, policy and market updates | Source-backed indicators, regional opportunity map, market participant directory |
| R02 | Site/land/GIS | Solar resource, climate, terrain, parcels, land use, environment, roads, substations, grid data, licensing | Site registry, layer catalogue, suitability screening, provenance and GIS import/export |
| R03 | Technical engineering | PV system design, energy yield, losses, degradation, electrical design, grid interface, standards | Versioned engineering calculation contracts, assumptions, golden vectors |
| R04 | Financial/economic | CAPEX/OPEX, revenue models, financing, tax, FX, inflation, real/nominal, cash flow, NPV/IRR/LCOE/DSCR | Scenario engine, sensitivities, audit trail and financial reports |
| R05 | Legal/regulatory | Laws, bylaws, ministerial/SATBA instruments, permits, contracts, grid codes, tax and compliance | Versioned legal records, applicability rules, permitting workflows |
| R06 | Procurement/suppliers | Manufacturers, products, technical compliance, certificates, warranty, local availability, quotations, delivery and FX | Product catalogue, supplier CRM, bid evaluation and compatibility |
| R07 | Business development/CRM | Client personas, lead sources, qualification, sales process, advisory fees, partner ecosystem | Client/contact/opportunity pipeline, activities, proposal and contract records |
| R08 | Development/EPC | Development stages, land/permits/grid, engineering, procurement, contract administration, construction, QA/QC and handover | WBS, milestones, schedule, cost, risk, change, contractor and evidence controls |
| R09 | Operations/assets | Metering, SCADA/inverter data, performance, availability, faults, O&M, warranty, spares, revenue and repowering | Asset register, production import, KPI, maintenance and lifecycle |
| R10 | Knowledge/documents | Standards, manuals, legal instruments, studies, contracts, project files, licensing and update practices | Searchable evidence-linked knowledge base and offline document library |
| R11 | Consulting workbench | Report structures, due diligence, feasibility, investment memos, tender analysis, client deliverables | Persian report generation, reusable templates, traceable tables/charts and exports |

## Iran market model questions

Research the legal and commercial distinction between:
1. SATBA guaranteed purchase / feed-in arrangements.
2. Green electricity exchange (تابلوی برق سبز).
3. Bilateral electricity contracts.
4. Industrial renewable procurement obligations and compliance mechanisms (including Article 16 of the Knowledge-Based Production Leap Law, subject to exact applicability).
5. Self-consumption, captive and behind-the-meter generation.
6. Distributed, rooftop, small-scale, utility-scale and aggregated/support programs.
7. Project development, investment partnership, EPC, O&M and asset-management services.
8. Financing, leasing, equipment credit, bank facilities and private investment.

For each model capture eligibility/capacity, permits, contract counterparty, revenue/pricing formula, settlement, payment timing, risk allocation, grid obligations, required data and documents, transition/termination rules and the authoritative instrument. Do not assume one sales model or tariff applies to every capacity or customer.

## Institutional map to verify

Map actual current responsibilities and official process interfaces for Ministry of Energy, SATBA, Tavanir, Iran Grid Management Company, regional electricity companies, distribution companies, Iran Energy Exchange, environmental authorities, land authorities, municipalities/industrial estates where applicable, tax authorities, banks, insurers and relevant standards bodies. Institutional names in this list are research targets, not a claim that each authority is involved in every project.

## GIS and resource dataset inventory

For each candidate dataset capture provider, exact layer, spatial/temporal coverage, resolution, CRS, measurement/model method, vintage, validation, access mechanism, license/attribution, update cadence, offline suitability, size and known gaps. Distinguish:
- long-term climatology from actual time series;
- modeled resource from ground measurements;
- regional screening from bankable site assessment;
- distance to grid asset from available hosting capacity;
- parcel polygon from verified legal title and land-use permission.

## Engineering model inventory

Every model specification must include purpose, applicability, equation/method, input/output schemas, units, reference conditions, loss categories, assumptions, model version, uncertainty, limitations, independent reference case and boundary tests. Prioritize a transparent screening model before advanced simulation. Evaluate PVsyst or other established tools for data exchange/integration; do not claim equivalence without validation.

## Financial model inventory

Model project and equity cash flows separately. Declare currency, price date, nominal/real basis, inflation, FX path, tax treatment, debt terms, repayment, payment delay, tariff/indexation, degradation, availability, curtailment, replacement, salvage and residual value. Keep IRR root selection and cash-flow sign changes explicit. Provide scenario provenance and reproducibility.

## Legal source hierarchy

1. Official Gazette / official legislation publication and issuing authority signed original.
2. Official Ministry, SATBA, Tavanir, grid operator, exchange or regulator publication.
3. Officially hosted consolidated text with amendment history.
4. Credible legal database as an access/index aid, cross-checked against primary instrument.
5. Industry association and reputable news as discovery leads only.

Legal record status must include DISCOVERED, SCREENED, EXTRACTED, VERIFIED, CONFLICTED, SUPERSEDED or REJECTED. Record effective-from/effective-to and project applicability separately from publication date.

## Delivery sequence

A. Corpus and source inventory;  
B. Iran market/business model map;  
C. Legal and grid instrument verification;  
D. GIS/resource dataset catalogue and prototypes;  
E. Engineering and financial model specifications and reference vectors;  
F. Consultant personas, journey maps and requirements;  
G. Product architecture and data contracts;  
H. Vertical-slice implementation;  
I. Advanced domain modules;  
J. integrated scenario testing, release and handover.

A workstream is not complete because this plan exists. Completion requires its source corpus, analysis, accepted requirements, product implementation and verification evidence.
