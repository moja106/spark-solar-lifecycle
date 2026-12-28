# SPARK Platform Architecture Evaluation

**Mission:** SPARK-IRAN-ECOSYSTEM-001  

Artifact: SPK-RES-ARCH-001  
Revision: 0.1.0  
Date: 2026-12-28  
State: Evidence-screened comparative research; platform baseline selected and owner-approved in ADR-SPARK-011; implementation and prototype verification pending.

## Context
SPARK requires a genuine Android application and a complementary static Web application. Both must work usefully offline; core single-user workflows cannot depend on a SPARK-operated backend. GIS, durable project data, Persian RTL, backup/restore and numerical traceability are material constraints. This is a source-screened comparison, not a benchmark.

## Candidate approaches
| Option | Android | Static Web | Strengths | Risks |
|---|---|---|---|---|
| A. Native Kotlin/Jetpack Compose + TypeScript/React/Vite | Native Android | First-class static browser app | Strong platform fit; mature Android persistence; browser GIS ecosystem | Two UI implementations; contract parity must be tested |
| B. Flutter | Native-compiled Android | Flutter Web app | High shared UI/domain code; official offline-first guidance | Web is app-centric; GIS, browser storage, accessibility/RTL and bundle need prototypes |
| C. Kotlin Multiplatform + Compose Multiplatform | Native Android UI | Compose Web/Wasm | Shared Kotlin domain and potentially UI | Official Compose Web/Wasm support status currently Beta while Android is Stable |
| D. Capacitor/WebView | WebView-hosted Android | Same static web app | Fast UI reuse | Risks violating the genuine native Android requirement; native GIS/performance need proof |

## Evidence
E1. Android Developers says offline-first design starts in the data layer, local data is the canonical source consumed by upper layers, and local reads are the minimum requirement. Grade A. https://developer.android.com/topic/architecture/data-layer/offline-first

E2. Android recommends Room over direct SQLite APIs for structured local persistence; Room supports migration and migration testing. Grade A. https://developer.android.com/training/data-storage/room and https://developer.android.com/training/data-storage/room/migrating-db-versions.html

E3. Flutter documents repository-based offline-first patterns. Its Web FAQ identifies app-centric/PWA use as suitable but says it is not suited to text-rich static websites. SPARK is an application, but GIS, RTL, browser storage and accessibility still need prototypes. Grade A. https://docs.flutter.dev/app-architecture/design-patterns/offline-first and https://docs.flutter.dev/platform-integration/web/faq

E4. Kotlin Multiplatform supports selective sharing of business logic and data models. Official Compose Multiplatform platform stability currently lists Android Stable and Web/Wasm Beta. This maturity difference is material. Grade A. https://kotlinlang.org/docs/multiplatform/faq.html and https://kotlinlang.org/docs/multiplatform/supported-platforms.html

E5. OpenLayers supports browser raster/vector mapping and multiple projections. OGC GeoPackage is a portable SQLite-based standard for vector features, raster/tile matrices and non-spatial tables, with mobile/offline use explicitly described. Grade A. https://openlayers.org/doc/tutorials/background.html and https://www.ogc.org/standards/geopackage/

## Qualitative decision matrix
Scores are preliminary engineering judgment from 1 (weak) to 5 (strong), not measured benchmarks. Weights: Android fit 25%; Web/GIS fit 25%; offline/data 20%; shared semantics 15%; maturity 15%.

| Option | Android | Web/GIS | Offline/data | Shared semantics | Maturity | Weighted |
|---|---:|---:|---:|---:|---:|---:|
| A Native Android + React/Vite | 5 | 5 | 5 | 3 | 5 | 4.60 |
| B Flutter | 5 | 3 | 4 | 5 | 4 | 4.10 |
| C KMP + Compose Web | 5 | 3 | 4 | 5 | 3 | 3.95 |
| D Capacitor/WebView | 2 | 5 | 3 | 5 | 4 | 3.75 |

## Baseline decision and retained research recommendation
ADR-SPARK-011 records the owner's approval of Option A as the provisional platform baseline. The comparative analysis below is retained as supporting research, not as a pending or competing architecture decision.
- Android: Kotlin + Jetpack Compose; Room/SQLite for structured local data; Android file APIs for attachments and backups.
- Web: TypeScript + React + Vite; IndexedDB for records and attachments; service worker/Cache Storage for app shell and explicitly selected static assets.
- Shared semantics: versioned JSON Schema contracts, canonical fixtures, stable IDs, UTC timestamps, explicit units and currency basis, and cross-platform conformance vectors. Platform adapters remain native; no untested claim of shared runtime code.
- GIS: OpenLayers candidate for Web; Android renderer remains an ADR/prototype decision. GeoPackage is preferred interchange candidate, not an unconditional storage promise.
- No mandatory backend for core single-user operations.

Rationale: native Android APIs and the browser GIS ecosystem are both directly accessible, and Android is not reduced to a WebView. The cost is two UIs, controlled by shared contracts and conformance tests.

## Proof required before implementation and release gates
1. Android Room schema, migration and backup/restore proof on declared Android targets.
2. Web IndexedDB transaction, persistence/quota warning, import/export and offline service-worker proof on supported browsers.
3. Shared JSON fixtures run through both platform domain implementations with matching normalized outputs.
4. Representative GeoPackage vector and raster/tile prototype on both platforms; measure package size, memory, load and pan/zoom.
5. Persian RTL, mixed-script identifiers, keyboard/screen-reader behavior and exactly two themes.
6. Re-check versions, support status, security advisories and licenses at implementation freeze.

## Non-decisions
No final framework/version lock, GIS renderer, raster-analysis engine, sync model, account model, encryption scheme, Android minimum, browser matrix or performance threshold is approved here. Owner approval remains required.