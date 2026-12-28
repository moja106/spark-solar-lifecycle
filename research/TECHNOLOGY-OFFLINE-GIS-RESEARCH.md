# Technology, Offline Architecture and GIS Research — SPARK-IRAN-ECOSYSTEM-001

**Artifact:** SPK-RES-TECH-OFFLINE-001  
**Revision:** 0.1.0  
**Research date:** 2026-12-28  
**State:** INITIAL PRIMARY-DOCUMENT SCREEN; comparative evaluation incomplete; ADR-SPARK-011 is the owner-approved provisional platform baseline; GIS choices remain prototype-gated

## 1. Scope

> Historical provenance: this research began under SPARK-FOUNDATION-001. Its technical findings are retained under SPARK-IRAN-ECOSYSTEM-001. The platform baseline is now selected provisionally by owner-approved ADR-SPARK-011; this report remains research evidence and does not supersede that decision. GIS renderer, raster analysis and offline package choices remain open pending prototypes.

This screening investigates architecture constraints for the confirmed Android-primary + Static-Web product, with useful offline operation and no mandatory SPARK backend for core single-user workflows. It is not a final architecture decision, benchmark, implementation or production-readiness claim.

## 2. Evidence-backed findings

### 2.1 Offline-first is a data architecture property

Android's official guidance defines offline-first behavior around local data availability, immediate reads from local state, and network-aware refresh. For repositories that use network data, the local data source must remain available and higher layers should consume local data rather than depend directly on network calls. The official guide explicitly sets offline reads as a minimum requirement. [S1]

Android's Room documentation recommends Room over direct SQLite APIs for structured local persistence, citing compile-time SQL verification and migration support. [S2] Room 3.0's March 2026 announcement describes a first alpha with Kotlin Multiplatform and JavaScript/WASM targets; alpha status is a material maturity caveat and must not be treated as a production-ready shared database choice. [S3]

**Implication:** Android local persistence is a strong candidate for SQLite/Room, but the Web persistence layer must be separately assessed. Cross-platform schema and domain consistency should be achieved through explicit contracts and conformance tests, not by assuming one database runtime will behave identically on all targets.

### 2.2 Static Web offline storage

The PWA guidance identifies Service Worker + Cache Storage for application assets and IndexedDB for structured and larger user data. Browser storage limits and eviction behavior vary; users can clear browser data, and storage pressure can cause eviction. Persistent storage may be requestable where supported, but cannot be assumed. [S4][S5]

**Implication:** the Static Web product needs a visible backup/export workflow and startup/data recovery checks. Cache Storage is for app assets and network responses; it must not be treated as the authoritative project database. IndexedDB is the leading browser candidate, subject to quota, transaction, migration, import/export and large-attachment tests.

### 2.3 GIS rendering and offline data

MapLibre GL JS is a TypeScript/WebGL vector-tile renderer for browsers; MapLibre Native is a separate native C++ rendering implementation for mobile platforms. The ecosystem shares style/tile specifications but does not imply a shared rendering implementation. [S6][S7]

A MapLibre Flutter integration document describes offline regions on Android/iOS but explicitly states MapLibre GL JS has no equivalent offline-region API in that integration. This is a useful warning against assuming that a shared map style automatically yields identical offline map behavior on Web and Android. [S8]

OpenLayers is a BSD-2-Clause web mapping library supporting tile sources and vector formats including GeoJSON, TopoJSON, KML, GML and vector tiles. [S9] GeoPackage JS is an MIT-licensed browser/Node library for reading GeoPackage, with browser rendering via Canvas and sql.js. [S10]

**Implication:** keep GIS data formats and analysis semantics independent of the rendering SDK. Evaluate MapLibre GL JS + MapLibre Native and OpenLayers against representative Iranian raster/vector datasets, offline packages, RTL labels, memory use, coordinate systems, attribution and licensing. GeoPackage is a promising interchange/offline container candidate, not yet a selected storage format.

### 2.4 Iran tariff and grid-code leads

A 1405/01/29 Tasnim report says the Minister of Energy issued 1405 guaranteed-purchase rates and rules for renewable generation, citing Article 61 and other legal bases. This is a secondary report and a discovery lead only; the signed circular, appendices, publication record, eligibility conditions and later amendments must be obtained from SATBA/Ministry or another authoritative channel before any tariff value is used in SPARK. [S11]

The previously registered IREA presentation references Ministry grid code IETR-1901 for inverter-based renewable plants. The presentation remains secondary evidence; the canonical issuing-authority copy and revision/applicability must be retrieved. [S12]

## 3. Candidate technology evaluation matrix

| Concern | Candidate(s) | Evidence / fit | Unresolved validation |
|---|---|---|---|
| Android app | Kotlin + Jetpack Compose | Native Android path; aligns with Android architecture guidance | Minimum Android version, device coverage, accessibility, build reproducibility |
| Android persistence | Room / SQLite | Official Android recommendation for structured local data | Schema migration, large datasets, encryption requirements, backup semantics |
| Background tasks | WorkManager | Appropriate candidate for deferred/retryable work if sync/import tasks require it | Battery/network constraints, idempotency, recovery tests |
| Static Web app | TypeScript + static bundler/framework (Vite-based candidates) | Static output compatible in principle; stack not selected | Framework comparison, browser support, static hosting, bundle and accessibility tests |
| Web persistence | IndexedDB | PWA guidance supports structured data and blobs | Quota/eviction, Safari/Firefox/Chromium behavior, transaction and restore tests |
| Shared domain | Versioned schemas + shared calculation specifications + conformance vectors | Avoids dependence on identical platform runtimes | Choose implementation language and code-sharing strategy after model complexity is known |
| GIS renderer | MapLibre GL JS / MapLibre Native; OpenLayers alternative for Web | Open rendering stack; Native/Web renderer divergence must be handled | Offline tile packaging, raster support, styling parity, licensing, performance |
| GIS interchange | GeoPackage, GeoJSON, GeoTIFF/COG, vector tiles as appropriate | Open standards and existing library ecosystem | Test data volume, CRS transformation, raster processing and mobile memory |
| Server | None required for core single-user workflows | Directly respects owner constraint | Optional update/distribution and multi-device sync remain separate future decisions |

This matrix is a research shortlist, not an approved stack.

## 4. Architecture principles emerging from research

1. Local persistence is authoritative for core project records on each device.
2. All core create/read/update workflows must work without network access.
3. Network access is an optional adapter for reference-data updates or explicitly authorized future synchronization.
4. No silent background synchronization of user project data is assumed.
5. Export/backup is a first-class product capability; browser storage is not a substitute for user-controlled backup.
6. Domain entities, units, validation rules and calculation specifications must be platform-neutral and versioned.
7. GIS rendering must be decoupled from spatial data formats and analysis rules.
8. Large raster datasets must be selectively downloaded/imported; the base application must not bundle national-scale imagery by default.
9. Every imported dataset needs source, license, attribution, CRS, resolution, temporal coverage, checksum and validation status.
10. No map layer or tile service is assumed available offline unless its data package and rights are verified.

## 5. Research gaps and next validation work

- Compare native Kotlin/Compose against Kotlin Multiplatform and Flutter using a feature/quality scorecard; include app size, GIS maturity, local database, background tasks, accessibility, RTL, ecosystem maturity and maintenance.
- Compare Web framework candidates by static output, IndexedDB support, service-worker lifecycle, browser matrix and bundle size.
- Prototype Room and IndexedDB persistence using the same versioned project schema; test import/export round-trip and migration.
- Benchmark GeoPackage, GeoJSON and GeoTIFF/COG handling with representative datasets and low-memory Android devices.
- Determine whether raster analysis is in-scope for the first release or whether initial GIS scope is vector screening + raster visualization.
- Retrieve official 1405 tariff instrument and canonical IETR-1901 grid code.
- Establish browser/Android support matrix and measurable performance targets.
- Define backup encryption and recovery model after privacy/threat-model discovery.

## 6. Sources

- [S1] Android Developers, Build an offline-first app: https://developer.android.com/topic/architecture/data-layer/offline-first
- [S2] Android Developers, Save data in a local database using Room: https://developer.android.com/training/data-storage/room
- [S3] Android Developers Blog, Room 3.0 (first alpha), 2026-03-13: https://android-developers.googleblog.com/2026/03/room-30-modernizing-room.html
- [S4] web.dev, Offline data: https://web.dev/learn/pwa/offline-data
- [S5] Microsoft Edge Developer, PWA best practices: https://learn.microsoft.com/en-us/microsoft-edge/progressive-web-apps/how-to/best-practices
- [S6] MapLibre GL JS documentation: https://maplibre.org/maplibre-gl-js/docs/
- [S7] MapLibre Native repository and license: https://github.com/maplibre/maplibre-native
- [S8] MapLibre Flutter offline regions documentation: https://github.com/maplibre/flutter-maplibre-gl/blob/main/website/docs/advanced/offline-regions.md
- [S9] OpenLayers official site and BSD-2-Clause license: https://openlayers.org/
- [S10] NGA GeoPackage JS and MIT license: https://github.com/ngageoint/geopackage-js
- [S11] Tasnim report on 1405 renewable guaranteed-purchase rates, 1405/01/29: https://www.tasnimnews.ir/fa/news/1405/01/29/3568594
- [S12] IREA presentation citing IETR-1901: https://irrena.ir/images/reports/reports-shahrivar-1405-grid-connection.pdf

## 7. Status and limitations

This report is an initial source screen. It does not select a final stack, validate a GIS engine, establish legal currency, provide tariff inputs, benchmark device performance or demonstrate offline operation. The Room 3.0 source is an alpha announcement; the tariff source is secondary; the grid-code source is an association presentation. All three require further verification before consequential use.
