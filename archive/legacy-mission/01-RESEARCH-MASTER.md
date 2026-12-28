# Research Master — SPARK-FOUNDATION-001

**Revision:** 0.1.0 — research protocol candidate  
**Purpose:** Build an auditable, current and Iran-relevant evidence corpus that directly supports product requirements and executable models.

## 1. Research rules

1. Search primary sources first: official laws and regulators, grid/system operators, official datasets, original technical papers, standards catalogues and manufacturer datasheets for product-specific claims.
2. Use secondary sources for context and discovery, not as sole support for high-impact claims.
3. Record publication date, effective date, access date, geography, technology, scale, units, methodology and limitations.
4. Preserve source identity and a local permitted excerpt/metadata record; do not copy protected works wholesale.
5. Resolve conflicts explicitly. Never silently average incompatible datasets or claims.
6. Separate observation, measurement, modeled output, forecast, assumption, interpretation and recommendation.
7. Do not turn correlation into causation.
8. No annual-to-monthly interpolation unless a documented, defensible temporal disaggregation method is used and labeled.
9. No unsupported national extrapolation from a city, site, season or single plant.
10. Maintain a gap register and update cadence for volatile facts such as laws, tariffs, grid rules, prices and technology specifications.

## 2. Evidence quality

- **A:** authoritative primary source or reproducible original data directly supports the claim.
- **B:** credible peer-reviewed or institutional source with transparent method and relevant scope.
- **C:** secondary, vendor or limited-scope evidence; useful with caveats.
- **D:** weak, anecdotal, undated or unverified.
- **X:** conflicting, invalid, superseded or unusable for the stated claim.

Quality grade is claim-specific, not a blanket rating for an entire document. High-impact legal, safety, financial and engineering decisions require A/B evidence or an explicit unresolved limitation.

## 3. Domain workstreams

| ID | Domain | Core questions / outputs |
|---|---|---|
| R01 | Fundamentals | lifecycle, terminology, system boundaries, units, energy/power distinction |
| R02 | Solar resource | GHI/DNI/DHI, temperature, wind, long-term variability, satellite vs ground data, uncertainty |
| R03 | Technologies | PV cell/module, inverter, BOS, mounting, trackers, CSP, BESS, hybridization, warranties |
| R04 | Site/GIS | resource, slope, aspect, elevation, land cover, protected areas, water, access, grid, hazards |
| R05 | Engineering | DC/AC sizing, strings, cables, losses, protection, grounding, lightning, civil/structural design |
| R06 | Grid integration | connection process, grid code, studies, voltage/reactive power, frequency, protection, curtailment |
| R07 | Iran law/regulation | statutes, decrees, permits, land, environment, grid, market, tax, customs, labor, HSE |
| R08 | Economics/finance | CAPEX/OPEX, revenue, tariff/contract, financing, tax, FX, inflation, WACC, LCOE, DSCR, risk |
| R09 | Procurement/EPC | supplier qualification, tendering, logistics, warranties, contracts, quality, schedule |
| R10 | Commissioning | inspections, tests, acceptance, synchronization, performance and reliability tests |
| R11 | Operations/O&M | monitoring, cleaning, soiling, degradation, availability, spares, work orders, safety |
| R12 | End of life | repowering, decommissioning, waste classification, reuse, recycling, financial provision |

## 4. Iran-specific analytical dimensions

Assess regional differences rather than treating Iran as homogeneous: climate zones, temperature, dust/soiling, water scarcity, terrain, land tenure, protected areas, grid hosting capacity, access/logistics, supply-chain and currency exposure, and local institutional processes.

Evaluate technologies by site and project context. PV PERC/TOPCon/HJT, bifacial, thin-film, fixed tilt, single/dual-axis tracking, CSP, PV+BESS, floating PV and agrivoltaics are research candidates, not pre-approved solutions.

## 5. Deliverables

- Domain research reports with claim-level citations.
- Source register and evidence register.
- Data catalogue with units, spatial/temporal coverage, licensing and quality.
- Legal instrument registry with status and relationships.
- Requirements and use-case traceability.
- Model specification, calculation examples, validation datasets and test results.
- Conflicts, uncertainty, limitations and unresolved gaps.
- Update/maintenance plan for volatile sources.

## 6. Research-to-product traceability

Each finding should link to one or more requirements, data entities, workflows, model parameters, UI features or explicit out-of-scope decisions. Research that cannot affect a product decision or a defensible knowledge capability should not expand the corpus without justification.

## 7. Execution sequence

Begin with discovery and source inventory. In parallel, establish high-value Iranian legal and regulatory source pathways, solar resource data inventory, lifecycle process map and user workflows. Then prioritize model domains by evidence availability, user value and technical risk. Do not start implementation of complex calculators from unverified assumptions.

## 8. Open questions to resolve through research

- Project scales and user roles across utility, commercial/industrial, rooftop and distributed plants.
- Whether SPARK will manage one plant, a portfolio, or both.
- Data licensing and access for solar resource, GIS, weather, grid and market information.
- Required engineering fidelity and boundaries between preliminary screening and bankable/permit-grade studies.
- Offline scope, synchronization model and multi-user collaboration needs.
- Regulatory update ownership and verification cadence.
