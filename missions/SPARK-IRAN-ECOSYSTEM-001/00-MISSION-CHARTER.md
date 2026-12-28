# SPARK-IRAN-ECOSYSTEM-001 — Mission Charter

**Status:** ACTIVE — owner-authorized execution prompt received 2026-12-28  
**Primary market:** Iran  
**Primary user:** Independent solar-energy consultant, project developer and investment adviser  
**Platforms:** Native Android (Kotlin/Jetpack Compose/Room) and static Web (TypeScript/React/Vite/IndexedDB)  
**Canonical repository:** https://github.com/moja106/spark-solar-lifecycle  
**Canonical mission issue:** https://github.com/moja106/spark-solar-lifecycle/issues/1  
**Supersedes:** No prior artifacts. Extends, does not erase, SPARK-FOUNDATION-001.

## 1. Mission outcome

Deliver a comprehensive, coherent, offline-first professional platform that enables a consultant to identify, qualify, assess, structure, develop, deliver and monitor solar-energy business opportunities in Iran. The product integrates market intelligence, client development, GIS/site screening, technical and financial feasibility, regulatory workflow, procurement, EPC/project execution, commissioning, asset management, knowledge management and client-ready consulting deliverables.

The system is not a generic CRM, project register, calculator, document repository or disconnected dashboard collection. These are integrated capabilities over a shared project/client/evidence domain.

## 2. Scope

Research and product domains R01–R11 are defined in `01-RESEARCH-EXECUTION-PLAN.md`. The five end-to-end consulting scenarios are mandatory product validation scenarios.

Iran-specific law, institutional process, tariffs, electricity commercialization, financing, currency, procurement and grid constraints are first-class product concerns. Preserve extensibility for other jurisdictions through explicit jurisdiction-specific rule packs and data provenance.

## 3. Approved platform baseline

Retain owner-approved ADR-SPARK-011:
- Android: Kotlin, Jetpack Compose, Room/SQLite.
- Static Web: TypeScript, React, Vite, IndexedDB and service worker.
- Shared semantics: versioned JSON schemas, canonical fixtures and cross-platform conformance tests.
- Offline-first core; no mandatory SPARK backend for single-user workflows.
- GIS renderer, offline raster/vector strategy and geospatial package support remain prototype-gated.

This approval is a platform baseline, not evidence of production readiness or release acceptance.

## 4. Core product principles

1. One coherent domain model and linked workflows; avoid duplicate data entry.
2. Every consequential figure, rule and recommendation exposes source, date, unit, assumptions and confidence.
3. Separate official facts, user assumptions, estimates, modeled outputs and professional judgments.
4. Rial and toman, nominal and real values, DC and AC capacity, power and energy, measured and simulated production must never be silently conflated.
5. Regulatory rules are jurisdiction-, scope-, date- and version-bound.
6. Site screening is not land title, environmental approval or grid capacity confirmation.
7. Model outputs are decision support, not guarantees or institutional/legal approvals.
8. User controls data export, backup, restore and deletion; no silent destructive import or migration.
9. Persian RTL, mixed Persian/Latin, Jalali display and exactly Day/Night themes.
10. No feature is claimed implemented, tested or verified without evidence.

## 5. Governance and evidence

Apply HAGEP-1.3.1, APPLY-ASAMES-1.0.0, ASAMES-CORPUS-GATE-001 and GAOE principles. Preserve prior valid artifacts and history. Maintain manifest, version, SHA-256, evidence, decision, requirements traceability, test records and operational state.

Lifecycle status vocabulary:
DISCOVERED → RESEARCHED → PROPOSED → APPROVED → IMPLEMENTED → TESTED → VERIFIED → ACCEPTED.

Evidence grades:
A = official primary and independently verified; B = credible primary/authoritative secondary; C = secondary/incomplete; D = weak/unverified lead; X = rejected/superseded. Do not silently elevate discovery leads to verified evidence.

## 6. End-to-end acceptance scenarios

- Investor with capital: profile → model selection → site/capacity alternatives → technical/financial feasibility → risks → investment memorandum.
- Landowner: parcel → GIS screening → constraints/grid inquiry → capacity → permits → partnership/development roadmap.
- Industrial consumer: load profile → compliance/energy alternatives → self-supply/sales model → technical/financial comparison → proposal.
- Developer: pipeline → permits → engineering → procurement/EPC → construction → commissioning/handover → O&M.
- Multi-client consultant: separated clients/projects, contacts, tasks, documents, proposals, reporting, portfolio view and reliable backup/restore.

## 7. Definition of done

The mission is complete only when the requirements in the canonical acceptance criteria and this charter are implemented and demonstrated on Android and Web; end-to-end scenarios pass; critical engineering/financial calculations have independent reference vectors; Iran-specific legal claims are verified against authoritative sources; offline persistence, migration, import/export and recovery are tested; deployment artifacts and user documentation exist; limitations are explicit; and owner acceptance is recorded.

Research completion, prototype completion, CI success or source-code presence alone does not satisfy this definition.

## 8. Explicit non-claims at mission start

At this checkpoint there is no verified comprehensive Iranian regulatory corpus, no validated current tariff dataset, no bankable yield model, no full consulting workbench, no native Android application, no production GIS engine and no accepted integrated release. The existing Web project is a limited project-register prototype. CI success applies only to its current automated test and static build workflow.
