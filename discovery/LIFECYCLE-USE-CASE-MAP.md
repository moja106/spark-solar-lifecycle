# Lifecycle Use-Case Map — SPARK-FOUNDATION-001

**Artifact:** SPK-DISC-UC-BASE-001  
**Revision:** 0.1.0  
**Date:** 2026-12-28  
**State:** INITIAL DOMAIN MAP — validation pending

## 1. Purpose

This map establishes an initial lifecycle vocabulary and candidate user outcomes. It is a discovery scaffold, not a validated BPMN process model or a claim that all stakeholder roles have been interviewed.

## 2. Candidate actors

| Actor | Main goals | Important boundaries |
|---|---|---|
| Project developer / owner | Screen opportunity, coordinate development, control risk and investment | Must not treat automated screening as permit or investment approval. |
| Solar / electrical engineer | Assess resource, design, energy yield and grid interface | Engineering outputs require declared assumptions and qualified review where applicable. |
| GIS / site analyst | Compare regions and candidate sites | Data vintage, CRS, resolution and exclusion logic must remain visible. |
| Legal / permitting specialist | Track applicable instruments, authorities, submissions and obligations | Secondary summaries cannot replace official legal text. |
| Financial analyst / investor | Evaluate scenarios, cash flow, financing and sensitivity | Inputs, price basis, FX and contract eligibility must be explicit. |
| Procurement / EPC team | Qualify suppliers, compare bids and control delivery | Vendor claims require evidence and contract context. |
| Construction manager | Track schedule, cost, quality, HSE and changes | Records need traceability and accountability. |
| Asset / O&M manager | Manage assets, maintenance, performance and warranty | Operational data quality and event history matter. |
| Knowledge curator / administrator | Maintain source corpus, versions, access and updates | Public knowledge and private project data must be separated. |

Actor set is provisional; user research may merge or split roles.

## 3. Lifecycle process map

| Stage | Trigger / key questions | Core records and activities | Exit evidence |
|---|---|---|---|
| L01 Opportunity | Is there a credible project opportunity and route to market? | Opportunity, sponsor, project hypothesis, capacity range, sales route, constraints | Screened opportunity and decision log |
| L02 Resource & climate | What resource and climate conditions apply? | GHI/DNI/DHI, temperature, wind, dust/soiling, water, long-term variability | Resource assessment with source/vintage/uncertainty |
| L03 Regional/site screening | Which areas and parcels merit further work? | GIS layers, constraints, weights, exclusions, candidate sites | Ranked shortlist with exclusion reasons and caveats |
| L04 Site due diligence | Is the site physically, legally and commercially usable? | Title/tenure, access, topography, geotechnical, hydrology, environment, hazards | Site diligence pack and unresolved risks |
| L05 Grid feasibility | Can the project connect and operate under applicable rules? | Connection point, voltage, capacity evidence, studies, curtailment, grid-code obligations | Operator evidence / study status; no inference from proximity |
| L06 Technical feasibility | Which technology and configuration fit? | PV/CSP/BESS alternatives, sizing, yield, losses, degradation, water, O&M | Technical option analysis and assumptions |
| L07 Legal & permits | What approvals and obligations apply? | Legal instruments, authorities, forms, dependencies, deadlines, submissions | Verified permit matrix and evidence trail |
| L08 Financial feasibility | Is the project investable under explicit scenarios? | CAPEX/OPEX, revenue, tariff/contract eligibility, tax, FX, financing, risk | Scenario model and decision record |
| L09 Procurement & EPC | What will be bought and under what terms? | Specs, RFQ, supplier evidence, bids, contracts, logistics, warranties | Procurement recommendation / approved contract record |
| L10 Construction | Is delivery progressing within approved controls? | Schedule, cost, progress, quality, HSE, changes, claims | Construction completion dossier |
| L11 Commissioning | Does the plant meet contractual and technical acceptance criteria? | Inspection, tests, defects, synchronization, performance tests | Signed commissioning and handover evidence |
| L12 Operations & O&M | Is the plant safe, available and performing? | Assets, telemetry imports, work orders, alarms, cleaning, spares, incidents, warranties | Periodic performance and maintenance records |
| L13 Repowering / life extension | Should equipment be replaced or life extended? | Degradation, failure, new technology, economics, permits, compatibility | Comparative repowering decision |
| L14 Decommissioning / recycling | How will assets and waste be safely retired? | Decommission plan, liabilities, waste streams, reuse, recycling, restoration | Closure and disposition evidence |

## 4. Cross-stage capabilities

- Evidence and knowledge: source registry, claim records, applicability and update status.
- Decision management: alternatives, criteria, assumptions, risks, approvals and rationale.
- Document management: metadata, version, checksum, link, access classification and retention.
- Task/obligation tracking: owner, due date, dependencies, status and evidence of completion.
- Calculation workspaces: typed inputs, units, assumptions, model version and reproducible outputs.
- Reporting: project, stage, risk, compliance, financial and asset views with provenance.
- Offline data: local persistence, export, backup and explicit conflict behavior if sync is introduced.

## 5. Candidate end-to-end scenarios

### UC-01 — Create and screen a project
Create project → define location/capacity/technology hypothesis → attach resource layers → identify hard constraints → produce preliminary screening report → record go/no-go rationale.

### UC-02 — Assess a candidate site
Import or select spatial data → inspect CRS/vintage/license → run permitted screening → record excluded areas and reasons → compare alternatives → flag missing land/grid/environmental evidence → export due-diligence checklist.

### UC-03 — Build a feasibility scenario
Select technology/configuration → enter resource and engineering assumptions → estimate energy and losses → enter CAPEX/OPEX/revenue/financing assumptions → run sensitivity → compare scenarios → record limitations and decision.

### UC-04 — Track legal obligations
Select project characteristics → identify potentially applicable instruments → verify status/effective date/amendments → map authority, prerequisite, deadline and evidence → assign actions → flag unresolved legal interpretation.

### UC-05 — Manage construction and commissioning
Register contracts and milestones → record progress, changes, quality/HSE evidence → compile test and defect records → verify acceptance checklist → retain handover dossier.

### UC-06 — Operate an asset
Register equipment and warranty → schedule maintenance → record inspections, incidents and cleaning → import performance data where supported → analyze availability/degradation → generate maintenance and performance report.

### UC-07 — Work offline and recover data
Create/edit project without network → close/reopen application → export backup → restore into clean profile/device → compare record counts, IDs, attachments and hashes → verify no silent loss.

## 6. Key domain distinctions to preserve

- Solar resource potential ≠ measured site resource.
- Resource suitability ≠ developable land.
- Transmission-line proximity ≠ available grid hosting capacity.
- Legal text ≠ interpretation ≠ current procedural practice.
- Installed capacity (MWp/MWac) ≠ energy generation (MWh).
- Modeled yield ≠ guaranteed generation.
- Ordinal risk score ≠ expected financial loss.
- Equipment nameplate rating ≠ actual operating performance.
- Construction completion ≠ commissioning acceptance.
- A task marked complete ≠ verified evidence of obligation discharge.

## 7. Discovery and validation still required

Validate actor roles, decision rights, process variants, terminology, data inputs/outputs, exception paths, handoffs, offline constraints, reporting needs and priority workflows. Establish measurable acceptance criteria and identify the first end-to-end vertical slice with the mission owner. No persona or workflow is considered owner-accepted by this draft.
