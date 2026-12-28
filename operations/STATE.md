# SPARK Operational State

**Updated:** 2026-12-28  
**Mission:** `SPARK-FOUNDATION-001`  
**State:** FOUNDATION VERIFIED; INITIAL DISCOVERY BASELINE RECORDED; TECHNOLOGY/OFFLINE/GIS SCREENING ADDED; COMPREHENSIVE RESEARCH AND IMPLEMENTATION INCOMPLETE

## Canonical records

- Repository: https://github.com/moja106/spark-solar-lifecycle
- Mission issue: https://github.com/moja106/spark-solar-lifecycle/issues/1
- Mission charter: `missions/SPARK-FOUNDATION-001/00-MISSION-CHARTER.md`
- Research master: `missions/SPARK-FOUNDATION-001/01-RESEARCH-MASTER.md`
- Iran legal research plan: `missions/SPARK-FOUNDATION-001/02-IRAN-LEGAL-RESEARCH.md`
- Requirements baseline: `requirements/REQUIREMENTS-BASELINE.md`
- Provisional measurable acceptance criteria: `requirements/ACCEPTANCE-CRITERIA.md`
- Lifecycle use-case map: `discovery/LIFECYCLE-USE-CASE-MAP.md`
- Initial findings: `research/INITIAL-FINDINGS-AND-GAPS.md`
- Technology/offline/GIS screening: `research/TECHNOLOGY-OFFLINE-GIS-RESEARCH.md`
- Evidence register: `research/EVIDENCE-REGISTER.md`
- Architecture decisions: `architecture/DECISION-REGISTER.md`

## Verified repository facts

- Repository is public; default branch is `main`.
- Canonical mission Issue #1 is open; no parallel mission issue was created.
- Existing foundation, initial research, requirements baseline, use-case map and owner-confirmed platform constraints were fetched from GitHub.
- Latest commits produced during this execution:
  - Technology/offline/GIS research report: `33a9ab9f2e5987b18745de01e2a9d7ab0cb9c8fa`.
  - Evidence register extended with SPK-EV-007 through SPK-EV-012: `ffd2edf81bb907f684ea68046e62396b0da9b406`.
- Earlier verified discovery commits:
  - Requirements baseline: `5358c723dc3d0f9363279cf6e9d97c0615dc0511`.
  - Lifecycle use-case map: `59a47eee4fe816f5f10224adf92773d3d78bd6b4`.
  - Platform constraints and deferred ADRs: `6cf2b24b3be7c77185ca01f9a529c0a6488d4d5a`.
- No application implementation, engineering model, legal corpus, GIS engine, Android build, Web deployment or end-to-end product test is claimed.

## Confirmed product constraints

- Android is the primary product.
- Static Web is the complementary product.
- Both require useful offline operation.
- Core single-user workflows must not require a SPARK-operated backend.
- Static Web must be deployable as static assets.
- Android must be a genuine Android application; WebView-only wrapping is not presumed acceptable.
- Technology selection remains deferred pending comparative research and representative prototypes.

## Research progress

- Initial Iran solar GIS/resource/regulatory source screen remains recorded in `research/INITIAL-FINDINGS-AND-GAPS.md`.
- Six initial evidence records remain, with six additional platform/offline/GIS/tariff discovery records (SPK-EV-007–012).
- Android official offline-first guidance supports local data as the source for core reads; Room is a candidate for Android persistence.
- Browser PWA guidance supports IndexedDB and service-worker asset caching but warns that browser storage is quota/eviction-sensitive.
- MapLibre GL JS and MapLibre Native are distinct rendering implementations; offline behavior cannot be presumed identical. OpenLayers and GeoPackage JS are additional candidates.
- A media report about 1405 guaranteed-purchase rates is recorded as grade C discovery evidence only; no tariff value is accepted for calculations.
- IETR-1901 remains a secondary-source lead; canonical issuing-authority document is still missing.
- No current tariff or 1405 regulatory claim has been accepted without its original official instrument.

## Discovery and architecture state

- Candidate actors and 14 lifecycle stages are mapped, but not validated through stakeholder interviews.
- Candidate end-to-end scenarios include project screening, site due diligence, feasibility, legal obligations, construction/commissioning, O&M and offline recovery.
- Requirements baseline is provisional. A first measurable acceptance-criteria draft now exists in `requirements/ACCEPTANCE-CRITERIA.md`; target-device/browser thresholds and owner acceptance remain pending.
- ADR-SPARK-004/005 record owner-confirmed platform/offline constraints. ADR-SPARK-007–010 remain deferred.
- Modular monolith remains a candidate, not an approved architecture decision.

## Governance baseline

GAOE source repository: https://github.com/moja106/governed-ai-operating-environment  
GAOE main baseline observed in prior repository state: `c14dbe4c6b8aee92c8bba1dfe103b7a0a1864c1f`. This execution re-read GAOE README and architecture documents for offline/security/implementation guidance, but did not revalidate the current GAOE main SHA or PR states. GAOE governance continues to require least privilege, human control of consequential actions, repository-centric evidence, anti-scope-drift and distinct implementation/test/verification/acceptance states.

## Immediate next work

1. Complete comparative Android/Web stack research and record explicit scoring, maturity and license findings.
2. Build small, disposable technical prototypes for shared data contracts, Room/IndexedDB migration/export and representative offline GIS data.
3. Obtain authoritative Iranian legal instruments, 1405 tariff circular and canonical IETR-1901 grid code.
4. Inventory solar, climate, GIS, land, grid and market datasets with licensing, vintage, resolution and validation metadata.
5. Turn provisional requirements into measurable acceptance criteria and identify the first end-to-end vertical slice.
6. Only after the evidence gates, approve architecture and begin product implementation.

## Explicit non-claims

No legal opinion, current tariff database, bankable yield estimate, site approval, GIS engine, engineering calculator, Android APK, static Web release, production deployment, backup/restore test or owner acceptance is claimed.


## SPARK-EXEC-002 execution checkpoint — 2026-12-28

### Research and architecture artifacts added
- Comparative stack evaluation: research/ARCHITECTURE-STACK-EVALUATION.md (commit 10c9fb841e6c81c9b23d2f342ed7cb903857fdfb).
- Proposed ADR-SPARK-011: architecture/ADR-SPARK-011-PLATFORM-BASELINE.md (commit a4660480efe8c33ba50992442d41b9655b568558).
- Initial domain model: architecture/DOMAIN-MODEL-BASELINE.md (commit a2b04a1fcb7df96b41cde4fa771522ccc4886c53).
- Evidence register extended with SPK-EV-013 through SPK-EV-017 (commit bfb441544ca902bf9dc323f90b122a2ba8101046).

### Web implementation prototype
- Static Web source created under web/.
- Features implemented in source: Persian RTL interface; Day/Night themes; project create/list/search/edit; IndexedDB persistence; version-1 JSON backup export/import; SHA-256 integrity check; service-worker application-shell caching; static Vite build configuration.
- Canonical JSON Schema contracts added at contracts/project.schema.json and contracts/backup.schema.json.
- Web setup and operational limitations documented at web/README.md.
- Domain/backup contract tests added at web/src/domain.test.ts.
- CI workflow added at .github/workflows/web-ci.yml.

### Verification status
- GitHub Actions run 52255587174 on commit c02a8ed5711a9275cc720212562589713757f1f8 was executed.
- Observed result: FAILED at npm install; npm reported an internal Arborist error, "Cannot read properties of null (reading 'edgesOut')". Test and build steps were skipped. This is an environment/package-manager failure signal, not evidence that application tests passed or failed.
- Workflow was subsequently updated to use Node 24, whose bundled npm line includes the upstream Arborist fix reported in npm/cli issue 9787. A successful rerun has not yet been observed.
- No production build artifact, deployed Web application, APK/AAB, Android runtime test, offline browser test, backup/restore end-to-end test or owner acceptance is claimed.

### Architecture governance
- ADR-SPARK-011 remains PROPOSED. The stack evaluation recommends native Kotlin/Jetpack Compose + Room for Android and TypeScript/React/Vite + IndexedDB for Web, with shared JSON contracts and conformance fixtures.
- This is not an owner-approved final architecture. Android production implementation and GIS renderer selection remain gated on owner decision and representative prototypes.
- The current Web implementation is a prototype of the static-Web option, not a released product.

### Immediate next actions
1. Resolve and observe successful Web dependency installation, unit tests and production build in GitHub Actions.
2. Add browser-level persistence/offline/backup tests and verify static deployment behavior.
3. Obtain owner decision on ADR-SPARK-011 before committing the Android implementation stack.
4. Prototype Android Room migration/backup and representative GIS data handling.
5. Continue authoritative Iranian legal instrument, tariff and grid-code acquisition; no current legal/tariff claim is accepted.


## SPARK-EXEC-002 follow-up — 2026-12-28

### Additional research
- Iran legal/grid source leads recorded in research/IRAN-LEGAL-SOURCE-LEADS-2026-12-28.md (commit 52018d5ba54b3c8e39359b25ba9b727547a36e45).
- Evidence register extended with SPK-EV-018–020 for Article 61, the 1405 purchase-rules instrument lead, and IETR-1901 (commit db0123f96b40c5f914d07baccf9e6faeae32dd41).
- These are discovery-grade records only. The official consolidated law, signed 1405 circular and canonical IETR-1901 issuer copy remain unverified. No tariff or technical threshold is used as a model input.

### First-slice acceptance
- Added AC-PROJ-001–008 for project create/edit, offline persistence, search, backup integrity, import validation, RTL/themes and static/offline Web behavior.
- These criteria remain untested; browser-level verification and owner acceptance are pending.

### CI and repository housekeeping
- Root workflow .github/workflows/web-ci.yml now selects Node 24 and runs npm install, npm test and npm run build.
- The only observed workflow run remains run 52255587174, which failed during npm install under Node 22/npm 10 with an upstream Arborist edgesOut resolver error. The subsequent Node 24 workflow has not produced an observable run/status through the connected GitHub checks interface in this execution. Therefore test/build status remains NOT VERIFIED.
- Temporary validation PRs #2 and #3 were closed without merge; no validation-only file was merged to main.
- Main-branch files were fetched again after writes, confirming the current source/document paths exist. This read-back is not a substitute for compilation or runtime tests.

### Current gate assessment
- G0 foundation: established.
- G1 discovery: partial/provisional; stakeholder validation and owner acceptance absent.
- G2 research: partial; source leads and initial evidence exist, but authoritative legal corpus and full dataset inventory are incomplete.
- G3 models: not passed.
- G4 architecture: proposed ADR-SPARK-011 awaits owner decision; prototypes are incomplete.
- G5 implementation: first Web prototype source exists; integrated Android/Web product not implemented.
- G6 verification: not passed; no verified green build or end-to-end test evidence.
- G7 release: not passed; no Android package or deployed Web release.

No product completion, legal verification, architecture approval or owner acceptance is claimed.


## Owner architecture decision — 2026-12-28

The mission owner explicitly approved ADR-SPARK-011 Option A as the provisional platform implementation baseline.

- Android: Kotlin + Jetpack Compose + Room/SQLite.
- Static Web: TypeScript + React + Vite + IndexedDB + service worker.
- Shared semantics: versioned JSON Schema, canonical fixtures and cross-platform conformance tests.
- GIS: OpenLayers remains a Web candidate; Android renderer, GeoPackage/raster and offline basemap support remain subject to prototype verification.
- Core single-user workflows remain local-first; backend/synchronization is not mandatory.

Decision scope is limited to accepting the platform baseline for implementation and validation. It does not certify performance, security, GIS capability, legal/engineering correctness, production readiness or release acceptance. All prototype and verification gates remain open.


## SPARK-IRAN-ECOSYSTEM-001 — execution checkpoint 2026-12-28

### Mission extension activated
- Owner supplied the complete MASTER AUTONOMOUS RESEARCH... prompt for execution.
- Primary market confirmed as Iran.
- New mission charter: `missions/SPARK-IRAN-ECOSYSTEM-001/00-MISSION-CHARTER.md`.
- Research execution plan R01–R11: `missions/SPARK-IRAN-ECOSYSTEM-001/01-RESEARCH-EXECUTION-PLAN.md`.
- Iran solar business value-chain map: `discovery/IRAN-SOLAR-BUSINESS-VALUE-CHAIN.md`.
- Initial Iran market research snapshot: `research/IRAN-MARKET-RESEARCH-SNAPSHOT-2026-12-28.md`.
- Evidence register extended with SPK-EV-021–024; all new regulatory/market leads remain DISCOVERED, grade C, and are not accepted as tariff or legal calculation inputs.

### Repository recovery
- Canonical main head before this mission extension: `564201436062e0aaf7c81f77dfdcb3b2b9b9424b`.
- Repository tree was inspected recursively; no Android application source tree exists yet.
- Existing Web implementation remains a limited project-register prototype.
- ADR-SPARK-011 is owner-approved as the provisional platform baseline; GIS implementation decisions remain gated.
- Canonical Issue #1 remains the single mission record.
- Validation PRs #2 and #3 are closed and unmerged.

### Corrected CI verification
Earlier state text said that no successful rerun had been observed. That statement is now superseded by GitHub Actions evidence:
- Run `52256477019`, head commit `564201436062e0aaf7c81f77dfdcb3b2b9b9424b`, conclusion SUCCESS.
- Job `web`: npm install, `npm test`, and `npm run build` all completed successfully.
- Run URL: https://github.com/moja106/spark-solar-lifecycle/actions/runs/52256477019
- This verifies the current Web prototype's automated unit-test command and static build only. It does not verify browser E2E, offline behavior under network loss, Android, GIS, financial/engineering models, legal corpus, or full product acceptance.

### Initial Iran market findings and unresolved evidence
- Secondary sources identify a 1405 guaranteed-purchase instrument lead, number 1405/1259/100, reportedly dated 1405/01/10. Conflicting secondary reproductions of at least one base tariff were found (58,540 versus 55,840 IRR/kWh). No tariff value is accepted.
- A secondary report gives 118,917 IRR/kWh for a specific October 1405 industrial renewable tariff context; it is not treated as a general/current tariff.
- A secondary report describes a one-time contract amendment path from certain guaranteed-purchase contracts to Green Board sales; current legal applicability is unverified.
- IETR-1901 remains a secondary-source lead. Canonical current code, revision and scope are missing.
- National capacity figures found in search are inconsistent in scope and date; no aggregate value is accepted.
- Detailed URLs, limitations and required primary-source acquisition are recorded in `research/IRAN-MARKET-RESEARCH-SNAPSHOT-2026-12-28.md`.

### Gate assessment
- G0 corpus/recovery: partial; current tree and key artifacts inspected, full corpus and governance sources still require audit.
- G1 discovery: partial; new business value-chain map exists, but customer/stakeholder validation remains.
- G2 Iran research: started, not complete; legal and tariff source leads are conflicted/unverified; R01–R11 not complete.
- G3 models: not passed; engineering and financial models not validated.
- G4 architecture: platform baseline owner-approved; domain/product architecture requires expansion for full consultant workbench.
- G5 implementation: Web project-register prototype only; Android not implemented; integrated consulting vertical slice not implemented.
- G6 verification: Web CI success verified for npm install/unit tests/static build; end-to-end, browser offline, Android, cross-platform and model verification not passed.
- G7 release: not passed; no Android package or deployed Web product.

### Next execution priorities
1. Continue primary-source acquisition for current Iranian laws, circulars, Green Board rules and grid codes.
2. Expand requirements/domain model to all R01–R11 and consulting scenarios.
3. Build integrated client → opportunity → site → technical/financial scenario → regulatory checklist → consulting report vertical slice.
4. Implement native Android baseline and align Web domain contracts.
5. Establish reproducible Android build/test and browser E2E/offline CI.
6. Continue supplier, financing, grid and GIS data research with explicit source licensing and provenance.


### Mission expansion artifacts — subsequent checkpoint
- Iran market value-chain map: `discovery/IRAN-SOLAR-BUSINESS-VALUE-CHAIN.md` — commit `fc3632f7d11dc6d8f1bcf83342a7b2e24733cd13`.
- Initial Iran market research snapshot: `research/IRAN-MARKET-RESEARCH-SNAPSHOT-2026-12-28.md` — initial commit `b42695265df7255e4d4e084fbdcbfb245ebfa0f0`; Article 16/bylaw expansion commit `93ace0b1a4b7c6f0de85d178696422ddcecd6b46`.
- Evidence register SPK-EV-021–024: commit `28178ee0f62dcb97ef06dc07769475f7e28fa9f9`; SPK-EV-025–026: commit `eaf51662cb154730246b74aa878f112217582453`.
- Iran ecosystem product requirements extension: `requirements/IRAN-ECOSYSTEM-PRODUCT-REQUIREMENTS.md` — commit `2d78d52ebb88d3134d5bdfd85d7303d3854037b7`.
- Expanded domain model: `architecture/DOMAIN-MODEL-IRAN-ECOSYSTEM.md` — commit `201a5762de6c1d72eeb9d277b4cf5d8d07a46044`.
- Canonical Issue #1 title/body updated to SPARK-IRAN-ECOSYSTEM-001; checkpoint comment ID `8144407078`.

### Additional legal research caution
Secondary legal-text aggregators reproduce Article 16 of the Knowledge-Based Production Leap Law and the 1401/05/26 implementing bylaw (including an 1401/08/15 amendment lead). The reproduced text identifies industrial demand above 1 MW and a staged renewable procurement obligation. These are not yet official-source verified; current applicability, amendments and the exact annual compliance schedule remain open. The period-specific October 1405 tariff report must not be conflated with the underlying statutory obligation.

### Implementation status unchanged
The new charter, research plan, requirements extension and domain model are research/design artifacts. They do not add CRM, site GIS, financial calculation, legal workflow, procurement, EPC or O&M application functionality. No Android app has been created yet. The next implementation sprint must deliver the first linked consultant workflow, not another disconnected documentation-only prototype.


## SPARK continuation execution — consultant vertical slice — 2026-12-28

### Repository recovery and baseline
- Re-read canonical Issue #1, latest main commit `a8a74998d17cd0710ddf22c78c813214bd5d2133`, current Web application source, domain contract, IndexedDB repository, tests, CSS, package configuration and ADR-SPARK-011.
- Confirmed the existing Web application was still a project-only register. It had no client/opportunity/site/scenario/checklist/report workflow.
- Confirmed ADR-SPARK-011 is owner-approved as the provisional Android/Web platform baseline. No Android source tree is present in the recovered implementation baseline.

### Implementation increment
- Branch: `feat/consultant-vertical-slice`.
- Pull request: https://github.com/moja106/spark-solar-lifecycle/pull/4
- Added `web/src/consulting.ts`: typed contracts and validators for Client, Opportunity, Site, FinancialScenario, RegulatoryChecklist and ConsultingReport; workspace relationship validation.
- Added `contracts/consulting-workspace.schema.json`: versioned shared JSON Schema for consulting workspace entities.
- Added `web/src/consulting-database.ts`: IndexedDB v2 repository methods and stores for the six new consulting entity types.
- Updated `web/src/database.ts` to open database version 2 and create all required stores while preserving the existing projects store.
- Added `web/src/consulting.test.ts`: validation and cross-entity relationship tests.
- Extended `web/src/App.tsx` with local client registration and client-linked opportunity registration/listing; added responsive styling in `web/src/style.css`.

### Commits on feature branch
- Domain contracts: `3097de47e8a256415c5ffdd5578453a804ea54db`.
- IndexedDB consulting repositories: `f3231e8f7173003af1826e46058af1cf45180eee`.
- Consulting domain tests: `4e40601b05f12249f841ee4c3033f7989d826e99`.
- Shared JSON Schema: `07ffbcc69439a0f130f820266d352aa8eb55cf3a`.
- IndexedDB v2 migration compatibility: `7425e358f9f7205c933d8f5cfbf7278364290eaa`.
- Client/opportunity Web UI: `90b2dc09d853995380aeb4c9a1f7cb195644190a` and `a72fb5bd5ba8d9f11b8967197b1e4d0238192381`.
- Handler source formatting correction: `972acf89b0cb1c1217c25cff7d5cf0209d2d6134`.

### Verification and limitations
- PR #4 is open; GitHub Actions run `52258665626` was observed in QUEUED state for the pull request. No test/build success is claimed until a completed run is observed.
- Files have been read back from the feature branch. This confirms repository persistence, not runtime correctness.
- The current increment does not yet implement site, financial scenario, regulatory checklist or consulting report UI; it establishes their domain contracts and persistence stores.
- The financial scenario is a data contract only, not a validated financial calculator. No tariff or legal lead is wired into calculations.
- Android application, Room implementation, cross-platform conformance, browser E2E/offline testing, backup/restore for the expanded workspace and production release remain incomplete.
- PR #4 has not been merged; main remains unchanged by this increment.

### Immediate continuation
1. Observe and fix PR #4 CI result before merge.
2. Add client editing/contact details and opportunity-to-project conversion.
3. Implement site assessment, financial scenario, regulatory checklist and consulting report screens with linked records.
4. Extend backup/restore to the full consulting workspace with schema validation and integrity checks.
5. Add browser E2E tests for the linked consultant workflow and offline persistence.
6. Start the native Android application and Room schema from the same contracts; add cross-platform conformance fixtures.


### CI diagnosis and corrective change — 2026-12-28
- Pull-request workflow run `52258665626` completed with FAILURE.
- Observed steps: dependency installation SUCCESS; Vitest SUCCESS (2 files, 10 tests); TypeScript/Vite build FAILURE.
- Exact compiler diagnostic: `src/App.tsx(1,368): error TS6196: 'OpportunityStatus' is declared but never used.`
- Corrective change removed the unused import in commit `1421007d463fc1b51841b499fce94dfe581d639d`.
- Additional validation hardening was committed in `a24b9f98f23af04e220ab6e74e5bebcb6232439e`, `a70ecb761e96797a1e6311d92966aeb7072cbe11` and `d49270d8a199d9ee33b000e80d3518d3112be1de`: client email format and paired latitude/longitude checks with tests.
- The failed run predates those corrective commits. A successful CI run for the current PR head has not yet been observed; build status remains NOT VERIFIED. Do not merge or claim build success on the basis of the earlier run.


## Verified continuation checkpoint — 2026-12-28

### Governance recovery
- GAOE repository main revision re-read: `c14dbe4c6b8aee92c8bba1dfe103b7a0a1864c1f`.
- GAOE README and applicable architecture master, AI integration/security and implementation/validation blueprint were inspected at that revision.
- GAOE architecture is explicitly marked `RESEARCHED / SELECTED BASELINE — NOT DEPLOYED`; it is not represented as a deployed runtime.
- Applied controls: GitHub repository/Issues as system of record, least privilege, human approval for destructive/publishing/administrative actions, evidence and audit fields, and separation of implemented/tested/verified/owner-accepted states.
- GAOE manifest validation workflow exists in its repository; permission-denial, revocation and independent backup/restore acceptance remain unverified in GAOE itself.

### SPARK repository and CI correction
- Canonical main HEAD: `a8a74998d17cd0710ddf22c78c813214bd5d2133`.
- Consultant feature branch HEAD before this continuation: `ede065f8f3e666d2bd7ad46a13b2af8df59c4765`.
- PR #4 remains OPEN, base `main`, head `feat/consultant-vertical-slice`, not merged.
- GitHub Actions run `52258847518` completed SUCCESS on the exact feature HEAD `ede065f8f3e666d2bd7ad46a13b2af8df59c4765`. This supersedes the older PR/state text claiming no successful run existed. The workflow verifies the configured Web CI commands only; it is not browser E2E, offline, Android or product acceptance evidence.

### New financial calculation increment
- Added `web/src/financial.ts` — deterministic screening calculations for annual revenue, annual net cash flow, annual cash-flow series, NPV, IRR, simple payback and discounted payback.
- Added `web/src/financial.test.ts` — mathematical reference-case, payback distinction, non-recovery and invalid-input tests.
- Exact commits:
  - Engine: `0aad86fe77963bbf09f7f6b1683b50ad3a1db06f`.
  - Tests: `478266fe571a3e5ad27bb28e3119d987b0cc73a5`.
- The model is deliberately constant-price and illustrative. It excludes tax, debt/financing fees, inflation/escalation, degradation, replacements, residual value and working capital. It must not be used as a bankability assessment.
- No Iranian tariff or generation assumptions are embedded. Inputs require independent sourcing, date and applicability evidence.
- At this checkpoint, these new tests are committed but their CI result is not yet observed. Do not mark the engine TESTED or VERIFIED until a successful run on the new exact head is recorded.

### Current state and next work
- Client/opportunity creation and persistence exist in Web; editing and opportunity-to-project conversion remain incomplete.
- Site, regulatory checklist and report entities have contracts/persistence but no complete UI workflows.
- Financial calculation engine is IMPLEMENTED; tests are committed, pending CI.
- Full-workspace backup/restore, browser E2E/offline verification, Android/Room, cross-platform conformance, R01–R11 research completion and owner acceptance remain open.


## SPARK-EXEC-003 — CI root-cause correction and domain validation — 2026-12-28

### GAOE revalidation
- Re-read GAOE `main` and the architecture master, AI integration/security and implementation/validation blueprint.
- Current GAOE main SHA reconfirmed: `c14dbe4c6b8aee92c8bba1dfe103b7a0a1864c1f`.
- GAOE remains `RESEARCHED / SELECTED BASELINE — NOT DEPLOYED`; no deployed GAOE runtime or complete permission-denial/revocation/independent-backup acceptance is claimed.
- Applied controls remain repository-centric records, scoped connector use, least privilege, human approval for consequential actions, and evidence-backed separation of implementation, testing, verification and owner acceptance.

### Exact CI failure diagnosis
- Retrieved complete job logs for runs `52259663745` and `52259689221`.
- Both runs installed dependencies successfully and failed in `npm test`; production build was skipped.
- Both logs identify the same failing assertion in `web/src/financial.test.ts:33`: expected `irr` to be `null`, received `-0.8948750780263148`.
- This is a test expectation defect for the tested conventional cash-flow sequence, not evidence that the negative IRR is invalid. The project fails to recover CAPEX within its life, so both payback measures are null; nevertheless, the cash-flow series has a valid negative IRR.
- The second domain inconsistency was confirmed: `validScenario` accepted discount rate `1`, while `calculateFinancialScenario` correctly requires `0 <= rate < 1`.

### Corrective implementation committed
- `web/src/financial.test.ts`: replaced the incorrect null-IRR assertion with a negative-IRR reference assertion; added a separate case where no positive cash flow exists and IRR is null.
  - Commit: `3190934d7357b73384cb2a1e508f3a858795f61a`.
- `web/src/consulting.ts`: discount-rate validator now requires a finite number in `[0, 1)`.
  - Commit: `15733ab7da5e06a118773c76403c89178f4a78e3`.
- `web/src/consulting.test.ts`: added rejection coverage for boundary value `1` and `NaN`.
  - Commit: `7105fde450759528c8c02e2bf8d1ce43683827bd`.

### Verification state
- The corrective files were committed to `feat/consultant-vertical-slice`.
- These changes have not yet been marked TESTED or VERIFIED. A GitHub Actions run against the exact final commit is required; no local build/test execution is claimed in this checkpoint.
- PR #4 remains open and unmerged.
- Main remains unchanged by this continuation.

### Remaining immediate work
1. Observe CI for the corrected feature head; retrieve logs if any step fails.
2. Run/verify production build after tests pass.
3. Review financial solver behavior for multiple sign changes, no-root cases, non-finite intermediate values and root ambiguity; do not silently select a root.
4. Reconcile this operational record with the PR body and canonical Issue #1.
5. Continue the integrated client/opportunity/project/site workflow only after the engineering baseline is green.


### Follow-up CI failure and payback correction — 2026-12-28
- GitHub Actions run `52287873843` (run #44) executed against the corrected PR head then recorded as `d7d706bcd4c446fee6e9a658401d23280b41fc2e`.
- The negative-IRR assertion passed; the new failure exposed a separate implementation defect: simple payback returned `100` years even though the project life was only two years.
- Corrected `web/src/financial.ts` so simple and discounted payback are both reported as zero when CAPEX is zero, and payback is `null` when recovery lies beyond the modelled project life.
  - Engine correction: `95145cf8387d912a59dfb510ad48779d8fa2f905`.
  - Regression tests for project-life horizon and zero-CAPEX boundaries: `808b037ead581f331906a8722d6f1315bf771d33`.
- The latest corrective commit is now `808b037ead581f331906a8722d6f1315bf771d33`; no CI run/status has yet been observed for this exact commit. The change remains IMPLEMENTED, not TESTED/VERIFIED.
- PR #4 remains open and unmerged. The earlier CI run #44 is not evidence for the later payback correction.


### Verified Web engineering baseline — run #46 — 2026-12-28
- GitHub Actions run `52288116394` completed with conclusion `SUCCESS` on exact commit `ed3273b13cb5db4c25434a41ad11b86cf5a81a76`.
- Job `web`: dependency installation SUCCESS; `npm test` SUCCESS (3 test files, 16 tests); `npm run build` SUCCESS; `spark-web-dist` artifact upload SUCCESS.
- The successful run validates the corrected negative-IRR behavior, discount-rate contract boundary, payback horizon and zero-CAPEX regression cases on this exact PR head.
- This is Web unit-test and production-build verification only. It does not establish browser E2E, actual offline behavior, Android, cross-platform parity, full backup/restore or product acceptance.
- PR #4 remains open and unmerged. The verified Web baseline is now suitable for the next scoped CRM increment.


### Exact PR-head CI confirmation — run #47 — 2026-12-28
- After the documentation checkpoint commit, GitHub Actions run `52288241595` completed with conclusion `SUCCESS` on exact PR head `bffacce7f9d83fa2cd04d4beb4fd4cb4a4b02792`.
- Dependency installation, `npm test`, `npm run build` and artifact upload all succeeded.
- All 16 unit tests passed; the TypeScript/Vite production build completed.
- The result confirms the current PR head before this operational note. This note is documentation-only; a subsequent CI run is required to verify the resulting new exact head.


## SPARK-EXEC-004 — CRM lifecycle and transactional project conversion — 2026-12-28

### Previous verified baseline
- GitHub Actions run `52288335928` (run #48) completed SUCCESS on exact pre-CRM head `dcddc7da3bb29cbcff56a6c1dfada43a3bca7484`.
- Dependency installation, all 16 unit tests, TypeScript/Vite production build and artifact upload succeeded.
- This is the verified pre-CRM Web baseline; the CRM increment below still requires its own CI result.

### CRM implementation increment
- Client form now supports create and edit with kind, phone, email and notes.
- Opportunity form now supports create and edit with client relationship, opportunity kind, target MWp and notes.
- Opportunity status changes use an explicit transition graph; WON and LOST are terminal states. Status transitions are appended to `statusHistory`.
- WON opportunities can be converted into projects. Conversion creates a stable project ID, preserves client/opportunity origin, writes conversion timestamp and updates the opportunity record in one IndexedDB read/write transaction spanning `opportunities`, `clients` and `projects`. Duplicate conversion, missing client and project-ID collision abort the transaction.
- Converted opportunities are read-only in the CRM UI; project editing continues through the project register.
- Project domain/schema now support optional `clientId` and `opportunityId` provenance without invalidating legacy projects.
- Consulting workspace schema now constrains discount rate to `[0, 1)`, requires paired conversion ID/timestamp and describes status history.
- Removed a pre-existing literal trailing escape that made the consulting workspace JSON Schema invalid JSON; the schema was parsed successfully after correction.

### Main implementation commits
- `67f56d530c783a96358e30d04fb8d8b0ef6460f0` — opportunity conversion metadata and lifecycle semantics.
- `b3362b768a8a3f9807853a060d6d1b26206cf9c0` — project provenance fields.
- `afd91d238c5a517ade031d7e294493c341713ba6` — workspace schema rate/conversion constraints.
- `21a14ae4393b3e4243f8ba25d15f2f7b17ee87df` — project schema provenance.
- `8caff492d6b7f16c46222c70a6abc5ec654e132c` — transactional opportunity status and conversion repository methods.
- `a4272d3965b539b202c590870632bbc4a1e10922` — transition, conversion and relationship regression tests.
- `27bcdf5eb4e78924348916384728340451784b42` — corrected invalid trailing escape in workspace schema.
- `a6c15db54a1be6b5c546e1b4baf87bf9d0e7a2f6`, `bf515e66796b908f67e1cda1caf39607dddd5801`, `5948948838686ee29fea819119e5edbcdd2c9b4d` — status history model, persistence and edit preservation.
- `5468071cb011ff661021ccad1b5740d9fd62603f`, `6f00936eb38f59ba3890b0c474efcbc9214e8a81`, `7474f6b32f2701dd13a73c12b0537ace9da35dcd` — status-history validation, schema and tests.
- `7dd2039e1e268dba35676ec39a23594d214dddfe` — validate stored opportunity before transition.
- `8b742990f5ca20dc9d882deddd9d4b4626f55477` — project provenance tests.
- `3dc3cbb48bd6ae2b5b6c62505a64b6db3bf22817` — client/opportunity editing, status controls and project conversion UI.

### Verification state and limitations
- CRM code and regression tests are IMPLEMENTED; no CI result for the latest CRM head has yet been recorded in this checkpoint.
- IndexedDB transaction behavior still requires browser integration tests for successful conversion, duplicate conversion, missing-client rollback, ID collision rollback and persistence after reload.
- No claim is made for browser E2E, full workspace backup/restore, offline browser runtime, Android or owner acceptance.
- Existing backup UI remains project-only and must not be described as a complete workspace backup.


### CRM CI verification — run #60 — 2026-12-28
- GitHub Actions run `52288986937` completed SUCCESS on exact CRM checkpoint commit `fbee0475897e0fe0db77230b1af7b724902efba1`.
- Dependency installation: SUCCESS.
- `npm test`: SUCCESS — 3 test files, 22 tests passed.
- `npm run build`: SUCCESS — TypeScript/Vite production build completed.
- Artifact `spark-web-dist`: uploaded successfully (artifact ID `18047101861`).
- This verifies CRM domain validation, transition semantics, conversion metadata, project provenance and the Web application build on this exact checkpoint.
- IndexedDB transaction behavior is still not integration-tested in a browser; browser E2E/offline and complete workflow acceptance remain open.
- This result applies to commit `fbee0475897e0fe0db77230b1af7b724902efba1`. The current operational record update that follows requires CI on its own resulting head.


### Exact PR-head CRM CI confirmation — run #61 — 2026-12-28
- GitHub Actions run `52289089039` completed SUCCESS on exact PR head `9ee16d33b85344da3598ba186dacfa4a4be77d4c`.
- Dependency installation: SUCCESS.
- `npm test`: SUCCESS — 3 test files, 22 tests passed.
- `npm run build`: SUCCESS — TypeScript/Vite production build completed.
- Artifact `spark-web-dist` uploaded successfully (artifact ID `18048470503`).
- This verifies the CRM implementation and test suite on the exact PR head before this operational note. The note itself is documentation-only; its resulting commit must also receive a CI result before that exact head is marked verified.


## SPARK-EXEC-005 — Project-linked site register — 2026-12-28

### Previous CRM verification
- GitHub Actions run `52289191639` (run #62) completed SUCCESS on exact pre-site head `1c1e9cb69e76900574c16859f6405805d4431e8a`.
- Dependency installation, 3 test files / 22 tests, TypeScript/Vite production build and artifact upload all passed.

### Site workflow implementation
- Added a project-linked site form supporting create and edit; multiple sites can be attached to one project.
- Captures site title, province, city, address, land status, area in hectares, notes and optional geographic coordinates.
- Latitude and longitude must be entered as a pair; when present, the record explicitly stores coordinate reference system `EPSG:4326` (WGS 84).
- The form validates the referenced project, coordinate bounds, coordinate pairing and positive area.
- Site list displays project association and declared coordinate basis.
- No GIS renderer, parcel/title verification, grid-capacity confirmation, environmental permission or site-suitability conclusion is claimed.

### Implementation commits
- `deb83eef474e118fdf0ba67720f5648cecf5f984` — project-linked site register UI and persistence workflow.
- `c25636e8c9829af624f8227b0e78c22ea3eb406c` — coordinate reference system in domain contract.
- `625450c61955ddfceca23aee8326d740e6b611db` — coordinate reference system in shared schema.
- `4d1b914d4f927da5330dedf403e27a5e65b238d0` — persist and display WGS84 coordinate basis.
- `cdd741d5e0780611b4f460f498c8906e012f85d2` — tests for coordinate basis and multiple sites per project.

### Verification status
- Site workflow code and regression tests are IMPLEMENTED.
- CI for the site increment has not yet been observed on its exact latest head; no TESTED/VERIFIED claim is made for this increment yet.
- Browser IndexedDB integration tests, map/GIS capability, offline behavior and full consultant scenario remain open.


### Site workflow CI verification — run #66 — 2026-12-28
- GitHub Actions run `52289412152` completed SUCCESS on exact site checkpoint commit `6ca699f788ef9ca8bae16271ce0e6da80cffd9ff`.
- Dependency installation: SUCCESS.
- `npm test`: SUCCESS — 3 test files, 24 tests passed.
- `npm run build`: SUCCESS — TypeScript/Vite production build completed.
- Artifact `spark-web-dist` uploaded successfully (artifact ID `18047302201`).
- Site domain, coordinate-pair and EPSG:4326 validation, multi-site relationship checks and Web UI compile/test on this exact checkpoint.
- This does not verify a real browser IndexedDB session, GIS rendering, offline behavior, land rights, environmental permissions or grid capacity.
- The result applies to `6ca699f788ef9ca8bae16271ce0e6da80cffd9ff`; the operational note below requires CI on its resulting commit.


### Exact PR-head site CI confirmation — run #67 — 2026-12-28
- GitHub Actions run `52289596727` completed SUCCESS on exact PR head `0d8604fa063676005c933b6c677237b1eb721a4a`.
- Dependency installation: SUCCESS.
- `npm test`: SUCCESS — 3 test files, 24 tests passed.
- `npm run build`: SUCCESS — TypeScript/Vite production build completed.
- Artifact `spark-web-dist` uploaded successfully (artifact ID `18048046211`).
- This verifies the site increment and full current Web code on the exact head before this operational note. The note itself requires a subsequent CI run for its resulting commit.


### Exact PR-head site CI confirmation — run #68 — 2026-12-28
- GitHub Actions run `52289717748` completed SUCCESS on exact PR head `03dffa645760de7619332f952b29864dff5fc93f`.
- Dependency installation: SUCCESS.
- `npm test`: SUCCESS — 3 test files, 24 tests passed.
- `npm run build`: SUCCESS — TypeScript/Vite production build completed.
- Artifact `spark-web-dist` uploaded successfully (artifact ID `18047198718`).
- This verifies the site and CRM increments on the exact head before this operational note. A subsequent run is required for the resulting new head.


### Exact PR-head site CI confirmation — run #69 — 2026-12-28
- GitHub Actions run `52289830775` completed SUCCESS on exact PR head `1caeea47871af35b31de028fa8eeb04f755452e4`.
- Dependency installation: SUCCESS.
- `npm test`: SUCCESS — 3 test files, 24 tests passed.
- `npm run build`: SUCCESS — TypeScript/Vite production build completed.
- Artifact `spark-web-dist` uploaded successfully (artifact ID `18047183028`).
- This verifies the current CRM/site Web code on the exact head before this operational note. The new note commit requires its own CI run for exact-head verification.


### Exact PR-head site CI confirmation — run #70 — 2026-12-28
- GitHub Actions run `52289950611` completed SUCCESS on exact PR head `79e8346eb08e815b65e449c59091e3afe921d158`.
- Dependency installation: SUCCESS.
- `npm test`: SUCCESS — 3 test files, 24 tests passed.
- `npm run build`: SUCCESS — TypeScript/Vite production build completed.
- Artifact `spark-web-dist` uploaded successfully (artifact ID `18046838256`).
- This confirms the current CRM/site implementation and operational record on the exact head before this note. The new state commit requires a final exact-head CI observation.


### Exact PR-head site CI confirmation — run #71 — 2026-12-28
- GitHub Actions run `52290087584` completed SUCCESS on exact PR head `98ae5c9b563576e9da2c329a1d29001cfa138bef`.
- Dependency installation: SUCCESS.
- `npm test`: SUCCESS — 3 test files, 24 tests passed.
- `npm run build`: SUCCESS — TypeScript/Vite production build completed.
- Artifact `spark-web-dist` uploaded successfully (artifact ID `18046583852`).
- The site and CRM source, contracts, regression tests and operational state are now green on this exact head. No browser-level IndexedDB transaction, offline or Android verification is implied.


### Exact PR-head site CI confirmation — run #72 — 2026-12-28
- GitHub Actions run `52290207435` completed SUCCESS on exact PR head `01eda0f617759a096cc351df036577e67cec7bd6`.
- Dependency installation: SUCCESS.
- `npm test`: SUCCESS — 3 test files, 24 tests passed.
- `npm run build`: SUCCESS — TypeScript/Vite production build completed.
- Artifact `spark-web-dist` uploaded successfully (artifact ID `18046583852`).
- This confirms the current CRM/site code and operational state on the exact head. It does not imply browser IndexedDB, offline, GIS, Android, complete backup/restore or full product acceptance.
