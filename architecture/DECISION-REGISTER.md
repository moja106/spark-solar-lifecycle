# SPARK Architecture and Product Decision Register

**Mission:** SPARK-FOUNDATION-001  
**Rule:** Proposal is not a decision. Record owner decisions and rationale.

| Decision ID | Topic | Current state | Rationale / evidence | Owner decision |
|---|---|---|---|---|
| ADR-SPARK-001 | Product identity and repository | PROPOSED / BOOTSTRAPPED | Mission name SPARK; repository established as moja106/spark-solar-lifecycle. | Pending formal owner acceptance |
| ADR-SPARK-002 | Lifecycle and Iran focus | MISSION BASELINE CANDIDATE | Charter defines complete plant lifecycle and Iran as primary jurisdiction. | Pending |
| ADR-SPARK-003 | Modular monolith | CANDIDATE ONLY | Avoid premature distributed complexity; validate against offline, GIS, numerical and collaboration needs. | Pending |
| ADR-SPARK-004 | Product platforms | OWNER-CONFIRMED CONSTRAINT | Android is the primary product; Static Web is the complementary product. This is a fixed target constraint, not a framework/language selection. | Confirmed in mission conversation; formal sign-off record pending |
| ADR-SPARK-005 | Offline-first operation | OWNER-CONFIRMED REQUIREMENT | Both platforms must provide useful offline operation; core single-user workflows must not require a SPARK backend. | Confirmed in mission conversation; detailed acceptance thresholds pending |
| ADR-SPARK-006 | Shared domain and calculation semantics | PROPOSED ARCHITECTURE PRINCIPLE | Shared schemas, domain rules, calculation specifications and conformance tests reduce cross-platform divergence. Implementation technique remains open. | Pending |
| ADR-SPARK-007 | Android implementation approach | DEFERRED | Compare native and cross-platform approaches against GIS, local storage, background work, performance, accessibility and maintenance. WebView-only wrapper is not presumed acceptable. | Pending evidence |
| ADR-SPARK-008 | Static Web implementation approach | DEFERRED | Compare static-compatible frameworks, browser persistence, PWA capabilities, GIS and offline cache behavior. | Pending evidence |
| ADR-SPARK-009 | Local persistence and data migration | DEFERRED | Select after data model, attachment sizes, transactionality, query and recovery requirements are quantified. | Pending evidence |
| ADR-SPARK-010 | GIS and numerical engines | DEFERRED | Evaluate offline capability, licensing, accuracy, performance, spatial formats and reproducibility. | Pending evidence |

## Decision record template

- ID and date:
- Decision owner:
- Status: proposed / approved / rejected / superseded
- Context and requirement:
- Options considered:
- Evidence and constraints:
- Decision and rationale:
- Consequences and risks:
- Revisit trigger:
- Verification / acceptance evidence:
