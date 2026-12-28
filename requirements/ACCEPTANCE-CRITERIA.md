# Provisional Acceptance Criteria — SPARK-FOUNDATION-001

**Artifact:** SPK-AC-BASE-001  
**Revision:** 0.1.0  
**Date:** 2026-12-28  
**State:** TESTABLE DRAFT; owner review and target-device baselines pending

## 1. Purpose

Convert the confirmed platform and integrity constraints into observable pass/fail criteria. These criteria are a provisional engineering baseline, not owner-approved final acceptance and not evidence that any test has passed.

## 2. Global acceptance rules

- Every test has a stable ID, setup, input fixture, expected result, actual result, platform/build identifier and evidence artifact.
- A test is PASS only when observed output matches the expected result; missing evidence is NOT RUN, not PASS.
- Critical data-integrity, offline persistence, import/export and recovery failures block release.
- Numerical outputs must be checked against independently calculated reference fixtures with declared units and tolerances.
- Android and Web must run the same domain conformance vectors wherever the behavior is shared.

## 3. Platform and offline criteria

| ID | Criterion | Pass condition | Verification |
|---|---|---|---|
| AC-PLAT-001 | Android deliverable | Install, launch, navigate and uninstall/reinstall test succeeds on the declared minimum Android version and one current supported version. | Device/emulator test; build hash and OS/API recorded. |
| AC-PLAT-002 | Static Web deliverable | Production build consists of static assets and runs on a static host without an application server or runtime API dependency for core workflows. | Deploy to static file host; inspect network requests and complete smoke flow. |
| AC-OFF-001 | Offline startup | After first successful installation/load, app opens to usable local UI with network disabled. | Cold-start test with airplane mode / network blocked. |
| AC-OFF-002 | Offline create/read/update | Create, edit, search, close/reopen and retrieve a project and related records with network disabled; zero lost committed changes. | Automated scenario on both targets. |
| AC-OFF-003 | Offline boundary clarity | Every network-dependent feature displays its dependency and failure state; no core workflow silently blocks on network. | UI and network-failure tests. |
| AC-OFF-004 | Offline Web assets | After service-worker installation and successful first load, app shell and declared offline routes load without network. | Browser offline test on each supported engine. |
| AC-OFF-005 | Offline GIS package | A downloaded/imported and validated offline map package renders after network loss; missing tiles/data are explicitly identified. | Repeatable regional test package on Android and supported Web browser. |

## 4. Data integrity, portability and recovery

| ID | Criterion | Pass condition | Verification |
|---|---|---|---|
| AC-DATA-001 | Persistence | 100% of acknowledged successful writes in the test fixture remain after process termination and restart. | Fault-injection and restart tests. |
| AC-DATA-002 | Schema validation | Invalid or unsupported imports are rejected with actionable errors; existing valid records remain unchanged. | Positive/negative import fixtures. |
| AC-DATA-003 | Export/import round trip | Export then import into a clean profile preserves all supported record IDs, relationships, dates, units, provenance and attachment checksums. | Canonical fixture comparison. |
| AC-DATA-004 | Backup/restore | Restore to a clean profile reproduces record counts, identifiers, relationships and attachment SHA-256 values exactly. | Automated restore test and manifest. |
| AC-DATA-005 | Migration | Each supported schema migration preserves all required data and provenance; migration failure leaves recoverable prior data. | Versioned migration fixtures and rollback test. |
| AC-DATA-006 | No silent overwrite | Conflicting imports or edits are surfaced; no destructive resolution occurs without an explicit user-visible rule. | Conflict fixtures. |

## 5. Evidence, legal and GIS correctness

| ID | Criterion | Pass condition | Verification |
|---|---|---|---|
| AC-EVD-001 | Claim provenance | Every published knowledge claim has source, publisher, source date/access date, scope, grade, limitations and verification status. | Corpus schema validation. |
| AC-LEG-001 | Legal currency | No instrument is labeled verified-in-force unless official source, effective date, amendments/repeals and applicability have been checked. | Legal-record audit against source checklist. |
| AC-GIS-001 | Layer metadata | Every imported GIS layer exposes CRS, units, resolution/scale, temporal vintage, source, license/attribution and checksum where available. | Import validation and metadata inspection. |
| AC-GIS-002 | Suitability boundary | GIS output never implies ownership, legal availability, environmental approval or grid capacity from resource suitability/proximity alone. | Boundary and report-content tests. |
| AC-GIS-003 | Spatial reproducibility | Given the same inputs, CRS, processing version and parameters, the same analysis produces equivalent outputs within declared numeric tolerance. | Fixed geospatial fixtures. |

## 6. Engineering and financial model correctness

| ID | Criterion | Pass condition | Verification |
|---|---|---|---|
| AC-MOD-001 | Calculation contract | Every calculation declares equation/method, input schema, units, assumptions, reference conditions, limits and model version. | Model specification review. |
| AC-MOD-002 | Independent reference | Every released calculation has at least one independently computed reference case and boundary/invalid-input tests. | Golden-vector suite and independent spreadsheet/script comparison. |
| AC-MOD-003 | Unit safety | Dimensionally invalid inputs are rejected or explicitly converted; MW/MWp/MWac/MWh and currency/time bases are never silently conflated. | Unit/property tests. |
| AC-MOD-004 | Uncertainty visibility | Material modeled outputs display uncertainty/limitations and distinguish estimates from measurements and guarantees. | UI/report review and tests. |
| AC-FIN-001 | Financial reproducibility | A saved scenario can be recomputed from its versioned assumptions and produces the same result within declared rounding tolerance. | Golden scenario test. |
| AC-FIN-002 | Price basis | Every monetary input/output declares currency, price date, nominal/real basis and tax/FX treatment where relevant. | Schema and report tests. |

## 7. Security, privacy and usability

| ID | Criterion | Pass condition | Verification |
|---|---|---|---|
| AC-SEC-001 | Local data boundary | Data storage location and any network transmission are documented; no project data is sent to an unapproved endpoint. | Network inspection and threat-model review. |
| AC-SEC-002 | Secret hygiene | No credentials, tokens or private keys are present in repository, app bundle, logs or exported diagnostics. | Secret scan and artifact inspection. |
| AC-UX-001 | Persian RTL | Primary workflows render and remain operable in Persian RTL, including mixed Persian/Latin identifiers, numbers and dates. | Screenshot/layout and interaction test matrix. |
| AC-UX-002 | Day/Night themes | Exactly two supported themes; core text/control states meet the chosen contrast standard in both. | Automated contrast checks and visual review. |
| AC-UX-003 | Accessibility | Core workflows are operable with platform accessibility services and keyboard navigation where applicable. | Android accessibility scanner/manual test; Web keyboard and screen-reader test. |

## 8. Performance criteria — deliberately gated

Absolute performance thresholds are not set until representative hardware, dataset sizes and user workflows are identified. The following measurements are mandatory before targets are approved:

- Cold and warm startup time.
- Search latency at representative corpus sizes.
- Project open/save latency at representative record counts.
- Map render and pan/zoom latency for agreed raster/vector fixtures.
- Peak memory and application package size.
- Import/export duration and peak temporary storage.
- Battery/network impact of any background task.

A performance claim is not accepted without test hardware, dataset fixture, build identifier, repeated measurements and percentile reporting.

## 9. Initial end-to-end release blocker suite

The following must all pass before a first public/production release:
1. Android install and core workflow.
2. Static Web deployment and core workflow.
3. Offline create/read/update/restart on both targets.
4. Export/import round trip.
5. Backup/restore with SHA-256 verification.
6. Cross-platform domain conformance vectors.
7. GIS metadata and suitability-boundary tests for any shipped GIS feature.
8. Numerical reference tests for every shipped calculator.
9. Legal source/status audit for every legal rule surfaced as current.
10. Persian RTL, Day/Night and accessibility checks.
11. Dependency/license inventory and secret scan.
12. Release artifact integrity and reproducible build record.

## 10. Open owner decisions and discovery dependencies

- Supported Android minimum API and test-device matrix.
- Supported browser matrix.
- First vertical slice and initial user role.
- Project scale and representative dataset sizes.
- Local encryption and profile model.
- GIS scope for first release (visualization, vector screening, raster analysis).
- Whether multi-device sync is excluded from the first release or later optional.
- Performance thresholds after baseline measurements.

No product release is authorized by this draft. Release and owner acceptance remain explicit later gates.


## 11. First project-register vertical slice — prototype criteria

These criteria apply only to the initial project-register slice and do not imply acceptance of the full product.

| ID | Criterion | Pass condition | Verification |
|---|---|---|---|
| AC-PROJ-001 | Project creation | A user can create a project with title, Iran jurisdiction, location note, optional MWp capacity, technology hypothesis and lifecycle stage. Invalid title/capacity is rejected. | Domain tests and browser workflow. |
| AC-PROJ-002 | Local persistence | Created and edited project records remain available after reload and browser restart without network. | IndexedDB integration and browser offline test. |
| AC-PROJ-003 | Search | Search filters records by title, location, technology and lifecycle label without changing stored data. | UI interaction test. |
| AC-PROJ-004 | Backup export | Versioned JSON backup includes stable IDs, relationships, timestamps and schema version; SHA-256 is generated over canonical serialized payload. | Export fixture and checksum test. |
| AC-PROJ-005 | Backup import | Import validates the complete backup and checksum before any write; invalid payload leaves existing data unchanged. | Positive/negative import tests. |
| AC-PROJ-006 | Theme and locale | Persian RTL workflow is operable in exactly Day and Night themes with mixed Latin technical identifiers. | Browser visual and keyboard review. |
| AC-PROJ-007 | Static hosting | Production build runs from static assets; no server API is required for the project-register workflow. | Static-host deployment and network inspection. |
| AC-PROJ-008 | Offline app shell | After first successful load and service-worker activation, app shell and required assets reopen without network. | Browser offline cold-start test. |

Current status: prototype source exists; automated browser-level, offline, static-host and end-to-end backup tests remain NOT RUN. The current domain test source has not yet passed a verified CI run.
