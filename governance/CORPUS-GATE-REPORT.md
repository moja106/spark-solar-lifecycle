# ASAMES-CORPUS-GATE-001 — SPARK Repository Corpus Gate

**Baseline commit:** d102d6a8581242a22c1398c4842fa7c9190160a4  
**Baseline date:** 2026-12-28  
**Inventory:** 47 blobs; complete recursive tree; per-file byte count, Git blob SHA and SHA-256 in CORPUS-MANIFEST.json.

## Scope inspected

Repository metadata/default branch; complete recursive tree; README and START_HERE; canonical and legacy mission records; research plan and evidence register; requirements and acceptance criteria; decision register and ADR-SPARK-011; baseline and Iran domain models; discovery maps; operations state; Web source, contracts, tests, package/build configuration and service-worker; workflow files; Issue #1 and comments; PR #2/#3/#4; branches and comparisons; latest main CI run.

## Corpus gate findings

1. Main HEAD is d102d6a8581242a22c1398c4842fa7c9190160a4, not merely an assumed historical value.
2. Issue #1 is open and remains the only canonical mission issue.
3. PR #4 is merged. Merge commit equals main HEAD. Its body contains a stale statement that it remains open/unmerged; the live PR metadata controls current status.
4. The mission charter and Issue #1 define a consultant with five mandatory scenarios, including multi-client consultant. This conflicts with the owner-intended one-principal-company mandate.
5. README and START_HERE still identify SPARK-FOUNDATION-001 as canonical.
6. Requirements, decision register and lifecycle use-case map include historical or multi-client language and require scope correction.
7. ADR-SPARK-011 is explicitly owner-approved as a provisional platform baseline. Preserve it; do not infer production readiness.
8. Iran legal/tariff and grid-code sources are discovery leads; conflicting secondary tariff reproductions are documented. Do not use them as verified calculation inputs. The preliminary findings, technology/GIS report and evidence register are retained as active preliminary research, with their mission metadata reconciled to SPARK-IRAN-ECOSYSTEM-001.
9. Existing Web source includes client/opportunity/project/site workflows, financial screening and tests. Preserve these as subordinate/reusable capabilities.
10. No Android source tree exists in the inspected repository. No comprehensive GIS implementation, full lifecycle workflow or complete workspace backup/restore is evidenced.
11. Three named branches remain. The consultant branch is 62 ahead/1 behind main and corresponds to merged PR #4; validation branches each contain a validation-only commit and are behind main. None is an active baseline.
12. Latest main CI run 52294807788 passed dependency installation, npm test, npm run build and artifact upload on exact main commit. This does not verify browser offline/E2E or product acceptance.
13. Main GitHub Pages workflow run 52294807715 completed successfully on main commit d102d6a8581242a22c1398c4842fa7c9190160a4, including successful deploy job. The conventional project URL is https://moja106.github.io/spark-solar-lifecycle/; direct public URL reachability/custom-domain status was not independently confirmed. PR #5 workflow run 52315434516 passed install, tests, build and artifact upload on PR head 37aa2df87f694ebf5f40c42ed2e29449a4983b6b; deploy was skipped for the PR event.

## Conflict register and dispositions

| Finding | Disposition | Rationale |
|---|---|---|
| README canonical mission = SPARK-FOUNDATION-001 | CORRECT | Current mission authority is SPARK-IRAN-ECOSYSTEM-001 |
| START_HERE bootstraps FOUNDATION and stack decision deferred | CORRECT | Corrected mission and ADR-SPARK-011 owner-approved baseline |
| Issue #1 multi-client consultant mandatory | CORRECT | Replace with one company mandate and subordinate stakeholder scenarios |
| Charter five unrelated/multi-client scenarios | REPLACE IN PLACE | Revision 2.0.0 establishes one primary lifecycle mandate |
| Research plan R07 business development/CRM-first framing | CORRECT | Reframe as principal company engagement |
| Requirements/acceptance multi-client consultant | CORRECT | One engagement, multiple projects and contextual counterparties |
| Historical FOUNDATION charter/research/legal docs | ARCHIVE | Preserve byte-for-byte under archive/legacy-mission |
| ADR-SPARK-011 | RETAIN | Owner-approved baseline; bounded scope remains explicit |
| Iran legal/tariff discovery leads | RETAIN | Preliminary evidence, not current rules |
| Web CRM/opportunity/site/financial code | RETAIN | Useful subordinate capabilities; do not delete |
| PR #4 stale unmerged description | DEACTIVATE AS CURRENT STATUS | Historical PR text remains; live metadata and STATE supersede it |
| validation branches and PRs #2/#3 | DEACTIVATE | Validation-only, closed, no active execution role |
| feat/consultant-vertical-slice | DEACTIVATE AS BASELINE | Already merged; branch is stale, preserve without deletion |

14. Foundation-era preliminary findings, technology/GIS research and evidence register are retained as research contributions, not archived as obsolete. Their metadata now points to the current mission; ADR-SPARK-011 supersedes any older pending stack recommendation.

The retained evidence register was reconciled to the required A/B/C/D/X grade vocabulary; formerly mixed labels (A-, B/C and B-/C) were conservatively mapped to B or C; official but not independently verified technical sources were also kept at B without upgrading any discovery claim to VERIFIED.

## Dependency and authority summary

START_HERE → canonical charter → research plan / requirements / ADR / domain model → research and evidence → implementation and tests → STATE/handover. Issue #1 links the canonical artifacts. ADR-SPARK-011 governs platform baseline only. GAOE governs execution evidence and change control, not product runtime.

## Limitations of this gate

The repository contains 47 tracked files. The audit verified paths, blob identities, content and key dependencies; it did not claim a full independent legal/technical validation of every research claim, nor a runtime/browser/Android/GIS test. Main Pages deploy-job success is recorded in run 52294807715; direct public URL reachability and custom-domain status were not independently confirmed. No destructive data deletion or branch deletion was performed.


## Governance PR registration

The proposed correction is registered as PR #5: https://github.com/moja106/spark-solar-lifecycle/pull/5. It is open and unmerged. Last fully verified PR checkpoint before the metadata-reconciliation patch: 5aa4974bfe26ccb610c7cd7ce6c6f75407957865. SPARK Web CI run 52316909264 and Pages build/test/artifact run 52316909263 completed SUCCESS on that exact head; PR deploy was skipped as expected. Subsequent metadata-reconciliation commits require fresh exact-head CI verification. Owner acceptance remains pending.
