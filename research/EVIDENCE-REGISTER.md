# SPARK Evidence Register

**Mission:** SPARK-FOUNDATION-001  
**Purpose:** Claim-level provenance and verification register.  
**Last updated:** 2026-12-28

| Evidence ID | Claim / data item | Source / publisher | Source date | Access date | Geography / technology / scale | Method / units | Grade | Status | Limitations / conflict | Linked artifact |
|---|---|---|---|---|---|---|---|---|---|---|
| SPK-EV-001 | National GIS siting study reports 14.5% of Iran as medium/high suitability for PV and 7.5% for CSP; 70% and 83% respectively excluded by its constraints model. | Fakharizadehshirazi et al., Energy Reports 15 (2026), DOI 10.1016/j.egyr.2026.109170 | June 2026 | 2026-12-28 | Iran; utility-scale PV parks and CSP | GIS multi-criteria suitability and constraint mapping; four weight scenarios | B | SCREENED | Research result, not land availability or permitting. Depends on criteria, buffers, datasets and thresholds; authors identify outdated power-plant data, infrastructure gaps, coarse cloud-cover resolution and stale dust observations. | `research/INITIAL-FINDINGS-AND-GAPS.md` |
| SPK-EV-002 | World Bank catalogue lists Iran GIS layers for PVOUT, GHI, DIF, GTI, optimum tilt and DNI; data originates from Global Solar Atlas; catalogue metadata indicates CC BY 4.0. | World Bank Data Catalog, dataset 0039610 | Metadata last updated 2023-01-19 | 2026-12-28 | Iran; long-term annual solar resource / PV potential | AAIGRID and GeoTIFF; annual average layers | B | SCREENED | Catalogue metadata is not the raster itself; confirm current underlying Global Solar Atlas version, data vintage, resolution, attribution and dataset terms before ingestion. | `research/INITIAL-FINDINGS-AND-GAPS.md` |
| SPK-EV-003 | IRENA Global Atlas provides access to 2,000+ layers from 50+ partners and describes resource estimates as generally modeled rather than direct measurements, with validation varying by dataset. | IRENA Global Atlas tools and methodology description | Current page; accessed 2026-12-28 | 2026-12-28 | Global, including potentially Iran | Mixed geospatial layers; dataset-specific | B | SCREENED | Each layer requires its own metadata, methodology, resolution, temporal coverage and license review; platform-level statements do not validate every layer. | `research/INITIAL-FINDINGS-AND-GAPS.md` |
| SPK-EV-004 | SATBA procedure IR-01-1-03 dated 1402/09/15 describes roles in a supported aggregated solar project, including SATBA, distribution company and implementing institution responsibilities. | SATBA / Ministry of Energy, official procedure PDF hosted by IRENA | 1402/09/15 | 2026-12-28 | Iran; supported aggregated solar project only | Official procedure document | A- (document identity) | SCREENED | Applicability is program-specific; it must not be generalized to all utility-scale or distributed projects. Current status and later amendments not yet checked. | `research/INITIAL-FINDINGS-AND-GAPS.md` |
| SPK-EV-005 | IEA/IRENA policy database describes Article 61 of the Energy Consumption Pattern Reform Law as requiring support for renewables and long-term guaranteed purchase contracts; database marks policy in force as last updated 2025-03-10. | IEA Policies / JOIN IEA-IRENA database | Updated 2025-03-10 | 2026-12-28 | Iran; national policy | Secondary policy database summary | B | SCREENED | Not the official statute or current consolidated text; verify exact article, notes, amendments, implementing decisions and current applicability from official Iranian sources. | `research/INITIAL-FINDINGS-AND-GAPS.md` |
| SPK-EV-006 | An Iranian Renewable Energy Association presentation dated 1405/06/02 reproduces/cites Ministry grid-code document IETR-1901 (Autumn 1404) for inverter-based renewable plants. | Iran Renewable Energy Association presentation | 1405/06/02; cited code Autumn 1404 | 2026-12-28 | Iran; inverter-based renewable plants | Presentation and reproduced excerpts | C | DISCOVERED | Association presentation is not the issuing authority's canonical copy. Obtain official code and verify scope, revision, thresholds and enforceability. | `research/INITIAL-FINDINGS-AND-GAPS.md` |

| SPK-EV-007 | Android offline-first guidance requires local reads and local data as the source consumed by upper layers; network refresh is secondary. | Android Developers, Build an offline-first app | Current documentation; accessed 2026-12-28 | 2026-12-28 | Android application architecture | Architecture guidance | A- (official platform guidance) | SCREENED | Guidance, not proof of SPARK implementation. | `research/TECHNOLOGY-OFFLINE-GIS-RESEARCH.md` |
| SPK-EV-008 | Android Room is recommended over direct SQLite APIs for structured local persistence; Room 3.0 announcement describes an initial alpha with KMP and JS/WASM targets. | Android Developers Room documentation and Android Developers Blog | Room 3.0 announcement 2026-03-13 | 2026-12-28 | Android / Kotlin Multiplatform / JS-WASM | Official technical documentation | A- (official; maturity caveat) | SCREENED | Room 3.0 alpha must not be treated as production-stable; cross-platform parity and migrations require prototype tests. | `research/TECHNOLOGY-OFFLINE-GIS-RESEARCH.md` |
| SPK-EV-009 | PWA guidance identifies IndexedDB for structured/blob data and Cache Storage/service workers for application assets; browser storage can be quota-limited or evicted. | web.dev; Microsoft Edge Developer documentation | Current documentation; accessed 2026-12-28 | 2026-12-28 | Browser-based static Web application | Platform documentation | A- (platform guidance) | SCREENED | Browser behavior and quotas vary; persistence/backup must be tested on supported browser/device matrix. | `research/TECHNOLOGY-OFFLINE-GIS-RESEARCH.md` |
| SPK-EV-010 | MapLibre provides separate GL JS browser and Native mobile rendering implementations; shared styles/specs do not imply shared renderer or identical offline behavior. | MapLibre official documentation; MapLibre Native repository; MapLibre Flutter offline-region documentation | Current docs; accessed 2026-12-28 | 2026-12-28 | Web and Android GIS rendering | SDK documentation and repository | B | SCREENED | Flutter integration docs are not a complete native SDK evaluation; offline support and raster handling need direct prototypes. | `research/TECHNOLOGY-OFFLINE-GIS-RESEARCH.md` |
| SPK-EV-011 | OpenLayers supports browser map rendering for tiles and vector formats under BSD-2-Clause; NGA GeoPackage JS provides browser/Node GeoPackage reading under MIT. | OpenLayers official site; NGA GeoPackage JS repository | Current project docs; accessed 2026-12-28 | 2026-12-28 | Browser GIS and GeoPackage data access | Project documentation and license | B | SCREENED | Library existence does not establish suitability for large raster analysis, mobile performance or full read/write GeoPackage workflows. | `research/TECHNOLOGY-OFFLINE-GIS-RESEARCH.md` |
| SPK-EV-012 | Tasnim reported a 1405/01/29 ministerial circular announcing guaranteed-purchase rates/rules for renewables, citing Article 61 and other legal bases. | Tasnim news report | 1405/01/29 | 2026-12-28 | Iran; renewable electricity purchase arrangements | Secondary news report | C | DISCOVERED | Do not use any rate or eligibility condition in models until signed official circular, annexes, effective date, scope and amendments are obtained from competent authority. | `research/TECHNOLOGY-OFFLINE-GIS-RESEARCH.md` |

## Status vocabulary

- DISCOVERED — source located, not yet assessed.
- SCREENED — relevance and source identity checked.
- EXTRACTED — claim/data captured with provenance.
- VERIFIED — source and claim independently checked within stated scope.
- CONFLICTED — material disagreement remains.
- SUPERSEDED — newer or authoritative source replaces it.
- REJECTED — invalid, unreliable, inaccessible or unsuitable for the claim.

## Minimum record requirements

Record a stable evidence ID, exact claim, source URL/identifier, publisher, source and access dates, jurisdiction and scope, method, units, evidence grade, limitations, verification status and links to requirements/models. Preserve a lawful local copy or metadata snapshot where appropriate. Never store secrets or confidential project information in this public repository.

## Source URLs

- SPK-EV-001: https://doi.org/10.1016/j.egyr.2026.109170
- SPK-EV-002: https://datacatalog.worldbank.org/search/dataset/0039610/iran-solar-irradiation-and-pv-power-potential-maps
- SPK-EV-003: https://globalatlas.irena.org/en/tools
- SPK-EV-004: https://irrena.ir/images/satba-gov/formula/06.pdf
- SPK-EV-005: https://www.iea.org/policies/4819-iran-feed-in-tariff
- SPK-EV-006: https://irrena.ir/images/reports/reports-shahrivar-1405-grid-connection.pdf
