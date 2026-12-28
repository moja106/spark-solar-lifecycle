# SPARK Mission Authority and Supersession Register

**Revision:** 1.0.0  
**As-of:** 2026-12-28

## Canonical authority

- Mission ID: SPARK-IRAN-ECOSYSTEM-001.
- Canonical GitHub Issue: https://github.com/moja106/spark-solar-lifecycle/issues/1.
- Canonical charter: missions/SPARK-IRAN-ECOSYSTEM-001/00-MISSION-CHARTER.md (revision 2.0.0; proposed for owner acceptance).
- Canonical research plan: missions/SPARK-IRAN-ECOSYSTEM-001/01-RESEARCH-EXECUTION-PLAN.md (revision 2.0.0).
- Requirements: requirements/REQUIREMENTS-BASELINE.md and requirements/IRAN-ECOSYSTEM-PRODUCT-REQUIREMENTS.md (revision 2.0.0; proposed).
- Acceptance: requirements/ACCEPTANCE-CRITERIA.md (revision 2.0.0; proposed).
- Domain model: architecture/DOMAIN-MODEL-BASELINE.md and architecture/DOMAIN-MODEL-IRAN-ECOSYSTEM.md (revision 2.0.0; proposed).
- Approved platform baseline: architecture/ADR-SPARK-011-PLATFORM-BASELINE.md (owner-approved provisional baseline; not release approval).
- Operational state: operations/STATE.md.
- Corpus manifest: governance/CORPUS-MANIFEST.json.
- Corpus gate report: governance/CORPUS-GATE-REPORT.md.

## Active research and evidence artifacts

- research/INITIAL-FINDINGS-AND-GAPS.md — preliminary Iran GIS, legal and product findings; originally Foundation-era, now continued under this mission.
- research/EVIDENCE-REGISTER.md — claim-level source and verification register.
- research/IRAN-MARKET-RESEARCH-SNAPSHOT-2026-12-28.md — preliminary market snapshot.
- research/IRAN-LEGAL-SOURCE-LEADS-2026-12-28.md — legal discovery leads, not verified current rules.
- research/TECHNOLOGY-OFFLINE-GIS-RESEARCH.md — offline/GIS evidence; ADR-SPARK-011 is the selected baseline.
- research/ARCHITECTURE-STACK-EVALUATION.md — supporting comparative evidence for ADR-SPARK-011.

## Governing protocols

HAGEP-1.3.1; APPLY-ASAMES-1.0.0 / ASAMES-APPLY-MASTER-001; ASAMES-CORPUS-GATE-001; GAOE principles; RSP-1.1.0 for research; PSP-1.0 for software implementation sprints. These protocols remain distinct.

## Active execution route

main is canonical. Governance realignment branch governance/spark-mission-realignment-001 is the single focused proposed change set. Governance PR #5: https://github.com/moja106/spark-solar-lifecycle/pull/5 (open; owner review/acceptance pending). No other branch is designated as active execution baseline.

## Supersession and dispositions

- SPARK-FOUNDATION-001 charter/research/legal documents: historical legacy mission artifacts; moved byte-for-byte to archive/legacy-mission; old paths contain pointers.
- Earlier SPARK-IRAN-ECOSYSTEM-001 charter and research plan: superseded by revision 2.0.0 at the same canonical paths.
- Old requirements, acceptance criteria, discovery and baseline domain model: corrected in place to the revised mission.
- README and START_HERE: corrected to the canonical mission.
- operations/STATE.md: reconciled against live GitHub metadata and CI.
- PR #4: merged; its implementation remains in main. Stale unmerged language in PR body is historical and not an active state.
- PR #2/#3 and validation branches: closed/inactive; no deletion.
- feat/consultant-vertical-slice: stale after merge; no deletion.
- Unsupported claims of full product completion, live deployment, verified legal corpus or bankable model: rejected unless supported by new evidence.

## Change and acceptance boundary

The governance PR is not merged and this revision is not owner-accepted until the owner reviews/approves the change. Do not merge automatically. No release or product completion is claimed.
