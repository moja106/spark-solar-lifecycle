# ADR-SPARK-011 — Provisional Platform Architecture Baseline

Date: 2026-12-28  
Status: ACCEPTED AS BASELINE — owner-approved 2026-12-28; implementation and prototype verification gates remain open  
Related: ADR-SPARK-004 through 010; SPK-RES-ARCH-001.

## Context
SPARK requires native Android, static Web, useful offline operation, no mandatory backend for core single-user work, GIS, durable local project data, Persian RTL and verifiable backup/restore.

## Options
A. Native Android Kotlin/Jetpack Compose + TypeScript/React/Vite Web.  
B. Flutter Android + Flutter Web.  
C. Kotlin Multiplatform + Compose Multiplatform UI.  
D. Capacitor-hosted WebView.

See research/ARCHITECTURE-STACK-EVALUATION.md for source evidence, scoring and limitations.

## Proposal
Adopt Option A as the provisional implementation baseline:
- Android: Kotlin + Jetpack Compose + Room/SQLite.
- Web: TypeScript + React + Vite + IndexedDB + service worker; static hosting.
- Shared semantics: versioned JSON Schema contracts, canonical fixtures and cross-platform conformance tests.
- GIS: OpenLayers candidate for Web; Android renderer and GeoPackage/raster support remain gated on prototype evidence.
- Core application remains local-first; remote synchronization is optional and outside the first slice.

## Rationale
Option A has the strongest combined fit for native Android integration and browser GIS/static delivery. It avoids making Android a WebView-only wrapper and avoids committing production UI to Compose Web while official Compose Multiplatform Web/Wasm remains Beta. The trade-off is two UI implementations and contract parity work.

## Consequences and risks
- More duplicated UI work than a single-codebase option.
- JSON contracts do not guarantee semantic parity; fixtures and conformance tests are mandatory.
- IndexedDB is subject to browser storage policy and is not a substitute for user-controlled backup.
- GIS package size, raster rendering, coordinate systems and offline basemaps require prototypes.
- Versions and licenses must be revalidated before release.

## Revisit triggers
Prototype failure, material change in framework maturity/GIS interoperability, or user research changing platform needs.

## Verification
Owner decision: ACCEPTED as the provisional platform baseline on 2026-12-28.

Acceptance scope: the user approved Option A as the baseline for implementation and validation. This does not constitute approval of unverified GIS components, specific dependency versions, production readiness, security posture, performance, or product release.

Remaining mandatory verification: Android native prototype; Room schema and migration tests; Android backup/restore; Web static-host and offline tests; shared contract conformance; representative GIS prototypes and licensing review. Revisit this ADR if these tests fail or evidence materially changes.