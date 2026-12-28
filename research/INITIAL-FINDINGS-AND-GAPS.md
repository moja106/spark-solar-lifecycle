# Initial Research Findings and Gaps — SPARK-IRAN-ECOSYSTEM-001

**Revision:** 0.1.0  
**Mission:** SPARK-IRAN-ECOSYSTEM-001  
**Date:** 2026-12-28  
**State:** INITIAL SCREENING — NOT A COMPLETE RESEARCH REVIEW

> Historical provenance: this initial evidence screen was first assembled under SPARK-FOUNDATION-001. Its substantive research is retained; it is now an active preliminary research artifact under SPARK-IRAN-ECOSYSTEM-001 and must be validated against the current R01–R11 plan. It is not a verified national assessment or current legal corpus.

## 1. Solar resource and GIS

### 1.1 National GIS suitability study (2026)

A June 2026 Energy Reports paper evaluates nationwide PV-park and CSP siting in Iran. It reports:
- 14.5% of total land area in medium/high suitability classes for PV.
- 7.5% in medium/high suitability classes for CSP.
- 70% and 83% excluded for PV and CSP respectively under the study's constraint model.
- Central and eastern Iran have high-suitability clusters; western terrain can be more favorable to PV than CSP because CSP slope limits are stricter.

The result must be interpreted as a model-based screening outcome, not developable land. The model's suitability classes combine weighted criteria and constraints. The paper reports slope thresholds above 15% for PV and 3% for CSP as exclusions; transmission-line proximity is a major weighted criterion, with a 20 km suitability threshold and 5 km high-suitability threshold. It also excludes sites below 5 ha for PV and 50 ha for CSP.

### 1.2 Data quality caveats

The paper identifies limitations in freely available inputs:
- Some Iranian power-station data are outdated.
- National infrastructure datasets have gaps and inconsistencies.
- Cloud-cover data are coarse (ERA5 around 24 km in the cited input table).
- Dust-day observations from synoptic stations are not recently updated.
- Inputs vary in spatial resolution and temporal coverage.

The paper's resource input includes Global Solar Atlas DNI/GHI data for 1999–2018 at approximately 300 m, temperature from WorldClim (1970–2000, 1 km), cloud cover from ERA5 (2003–2024, about 24 km), and 30 m ASTER DEM. These vintages and resolutions are not interchangeable. SPARK's GIS system must expose layer-specific vintage, resolution, source and uncertainty rather than imply one uniform data quality.

### 1.3 Candidate datasets

The World Bank catalogue lists Iran GIS products for PVOUT, GHI, diffuse horizontal irradiation, global tilted irradiation, optimum tilt and DNI, sourced from Global Solar Atlas. Its metadata indicates CC BY 4.0 for the catalogue dataset. Before product ingestion, verify the current source-layer version, download package, actual data license, attribution requirements and update date.

IRENA's Global Atlas describes a large multi-provider layer catalogue and point/layer query capabilities. It explicitly notes that many resource layers are model estimates rather than direct measurements, with validation methodology varying by dataset. Therefore each layer must be separately assessed.

### 1.4 Product implications

The GIS module should distinguish at least:
1. Resource potential (irradiance / modeled PV yield).
2. Physical constraints (slope, terrain, water, hazards, land cover).
3. Environmental and legal exclusions.
4. Infrastructure proximity (roads, substations, lines).
5. Grid hosting capacity and connection feasibility.
6. Land tenure, ownership, allocation and actual availability.
7. Project-specific due diligence and site survey.

A composite suitability score cannot substitute for statutory permits, title review, grid studies or field verification. A GIS score must show layer provenance, weights, hard exclusions, uncertainty and sensitivity to weights.

## 2. Iranian legal and regulatory evidence — initial screen

### 2.1 Article 61 and guaranteed purchase

The IEA/IRENA policy database describes Article 61 of Iran's Energy Consumption Pattern Reform Law as a legal basis for support of renewable generation and long-term guaranteed purchase contracts. The database marked the policy in force at its 2025-03-10 update. This is a useful discovery lead, not a sufficient legal verification. The official law, amendments, implementing decisions, tariff instruments, contracting authority and current applicability must be verified.

### 2.2 SATBA supported aggregated solar procedure

A SATBA/Ministry of Energy procedure dated 1402/09/15 (document code IR-01-1-03 as printed in the PDF) describes an aggregated support program. It assigns roles including SATBA issuing construction/operation permits and validating production, the distribution company reviewing the connection design and issuing a connection permit, and the implementing institution pursuing land, environmental and grid documentation in the described program.

This document is explicitly program-specific. It cannot be generalized to all project types, capacities or investment routes. Its current validity, revisions and successor procedures remain to be checked.

### 2.3 Grid code lead

An Iran Renewable Energy Association presentation dated 1405/06/02 identifies a Ministry of Energy document titled "Technical requirements for connection of inverter-based renewable power plants to transmission and sub-transmission grids in Iran", document code IETR-1901, Autumn 1404. The presentation summarizes requirements and connection challenges. Because this is a secondary presentation, SPARK must obtain the issuing authority's canonical document and verify which capacity classes, connection voltages, BESS configurations and equipment obligations are covered.

### 2.4 Current tariff and 2026 regulatory claims

Search results surfaced third-party reports about 1405 tariffs, hybrid PV+BESS support and a new renewable-development facilitation regulation. These claims are not entered as verified law or current tariff data. They require the original signed circular/resolution, publication record, effective date, scope, amendments and official SATBA/Ministry confirmation before use in financial models or compliance workflows.

## 3. Initial product requirements emerging from evidence

- GIS layers require per-layer metadata, license and vintage.
- Resource estimates must carry uncertainty and must not be labeled as measured site data.
- Grid proximity is not grid capacity; connection studies and operator approvals require separate workflows.
- Legal obligations need versioning, jurisdiction, scope, effective date and supersession relationships.
- Tariffs and revenue mechanisms must be versioned by project eligibility, capacity, date, contract type and applicable conditions.
- Engineering and economic models must support scenario analysis and expose assumptions.
- Site screening must retain exclusion reasons and allow alternative weights/thresholds.

These are preliminary findings and should become formal requirements only after discovery and owner review.

## 4. Priority research gaps

1. Official consolidated text and amendment history for Article 61 and related renewable-energy provisions.
2. Current official SATBA procedures, application pathways and document checklist by project scale and sales route.
3. Official source and full text of grid code IETR-1901; distribution-level connection rules; current network planning and capacity data.
4. Primary source verification of all 1405 tariff schedules and purchase/settlement mechanisms.
5. Official land allocation rules, land-use conversion, natural-resource approvals and environmental assessment thresholds.
6. Solar resource datasets with downloadable gridded data, licensing, temporal series and ground-station validation.
7. Dust/soiling, water consumption and cleaning economics by climate region.
8. Grid curtailment, dispatch, reactive-power, storage and hybrid plant requirements.
9. Current equipment import, customs, foreign-exchange, tax, insurance and financing constraints.
10. O&M, degradation, warranty, recycling and end-of-life requirements in Iran.

## 5. References

1. Fakharizadehshirazi, E. et al. (2026). "Where to harvest solar energy in Iran? A geographic information system (GIS) analysis for supporting the siting of photovoltaic (PV) parks and concentrating solar power (CSP) plants." Energy Reports 15, 109170. https://doi.org/10.1016/j.egyr.2026.109170
2. World Bank Data Catalog. "Iran - Solar irradiation and PV power potential maps." https://datacatalog.worldbank.org/search/dataset/0039610/iran-solar-irradiation-and-pv-power-potential-maps
3. IRENA Global Atlas tools and data description. https://globalatlas.irena.org/en/tools
4. SATBA / Ministry of Energy. "دستورالعمل طرح احداث نیروگاه‌های خورشیدی تجمیعی حمایتی", 1402/09/15. https://irrena.ir/images/satba-gov/formula/06.pdf
5. IEA Policies / JOIN IEA-IRENA. "Iran Feed-in Tariff", last updated 2025-03-10. https://www.iea.org/policies/4819-iran-feed-in-tariff
6. Iran Renewable Energy Association. "چالش‌های اتصال به شبکه نیروگاه‌های خورشیدی", 1405/06/02; cites Ministry grid code IETR-1901 (Autumn 1404). https://irrena.ir/images/reports/reports-shahrivar-1405-grid-connection.pdf

## 6. Status

This report records an initial source screen only. It is not a complete national solar assessment, legal opinion, current tariff database, feasibility study or engineering design. The source register contains claim-level records and status labels.
