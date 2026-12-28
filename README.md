# SPARK — Solar Power Plant Lifecycle & Knowledge Management System

**Mission:** `SPARK-FOUNDATION-001`  
**Primary jurisdiction and market:** Iran  
**Languages:** Persian (primary knowledge/UI) and English technical identifiers  
**Targets:** Android and Web; offline-capable operation is a core requirement  
**Governance:** GAOE-governed, evidence-driven development

SPARK is an independent software product and research knowledge system intended to support the complete lifecycle of solar power plants: opportunity discovery, resource and site assessment, feasibility, permitting, engineering, financing, procurement, EPC/construction, commissioning, operations, maintenance, repowering, decommissioning and recycling.

## Product boundaries

SPARK is not merely a document library, a PV yield calculator, or a project tracker. Its intended capabilities combine:
- Traceable, searchable technical, legal, regulatory and commercial knowledge.
- Site screening and GIS-based spatial analysis.
- Engineering and energy-yield models with explicit assumptions and validation.
- Feasibility, financial and sensitivity models.
- Permitting, compliance, project, contract, procurement and construction workflows.
- Asset management, monitoring, O&M, performance and lifecycle-cost analysis.
- Lifecycle reporting, audit trails, data provenance and export.

Technology options must be evaluated rather than assumed: utility-scale PV (including PERC/TOPCon/HJT, bifacial and thin-film), fixed and tracking structures, CSP, PV+BESS and context-dependent alternatives. Inclusion in research does not imply suitability or commercial viability in Iran.

## Current status

**FOUNDATION BOOTSTRAP — NOT A WORKING PRODUCT.** This repository has been initialized with the mission charter, governance, research and evidence framework. No engineering calculator, GIS engine, legal database, production application, Android package or validated feasibility model is claimed at this stage.

## Start here

1. Read [Mission Charter](missions/SPARK-FOUNDATION-001/00-MISSION-CHARTER.md).
2. Read [Operational State](operations/STATE.md).
3. Review [Research Master](missions/SPARK-FOUNDATION-001/01-RESEARCH-MASTER.md) and [Evidence Register](research/EVIDENCE-REGISTER.md).
4. Track execution in the canonical [GitHub Mission Issue](https://github.com/moja106/spark-solar-lifecycle/issues/1) once created.

## Research integrity

- Prefer primary official sources, original research and current technical documentation.
- Record source, publisher, publication/effective dates, access date, jurisdiction, exact claim supported, limitations and verification status.
- Distinguish measured data, modeled estimates, assumptions, forecasts and professional judgment.
- Never interpolate annual energy or economic data into monthly observations without a defensible method and explicit labeling.
- Never present a GIS suitability class as proof of land availability, ownership, permitting or grid access.
- Separate legal text from interpretation; track amendments, repeal and effective dates.
- Respect copyright and licensing. Do not republish protected standards or proprietary datasets without permission.
- Do not claim a model is validated merely because it runs.

## Architecture direction

The initial product architecture is a **modular monolith candidate**, not a final technology decision. Domain boundaries, data lifecycle, offline synchronization, security, GIS requirements, numerical reproducibility and Android/Web deployment must be researched before selecting the implementation stack. Avoid premature microservices and unnecessary infrastructure.

GAOE governs mission scope, decisions, evidence, changes, verification and owner acceptance. GAOE is not a mandatory runtime dependency of the SPARK application.

## Governance

The project follows evidence-driven governance:
- Finding, Proposal, Decision, Design, Implementation, Test, Verification and Owner Acceptance are distinct states.
- Scope expansion requires an explicit rationale and decision.
- A feature is not complete without acceptance criteria and test evidence.
- Legal, financial, safety, grid and engineering outputs must expose assumptions and limitations.
- Destructive, external, costly, publishing and account-administration actions require owner approval.

## License and data

No open-source license is currently declared. Do not assume that repository contents may be reused without restriction. Public repository visibility does not grant rights to third-party documents, standards, datasets, maps, software or images.
