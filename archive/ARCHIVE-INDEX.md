# SPARK Archive Index

**Revision:** 1.0.0  
**Policy:** preserve historical content and Git history; archive is non-authoritative for current execution.

## Legacy mission archive

The following SPARK-FOUNDATION-001 artifacts were moved byte-for-byte from their original paths. Their previous paths now contain short pointers to these archive copies.

| Original path | Archived path | Original Git blob SHA | Reason | Successor |
|---|---|---|---|---|
| missions/SPARK-FOUNDATION-001/00-MISSION-CHARTER.md | archive/legacy-mission/00-MISSION-CHARTER.md | b0d111e701922480d6e4b1caec27de1e9f65f1dc | Historical foundation charter; no longer canonical | missions/SPARK-IRAN-ECOSYSTEM-001/00-MISSION-CHARTER.md |
| missions/SPARK-FOUNDATION-001/01-RESEARCH-MASTER.md | archive/legacy-mission/01-RESEARCH-MASTER.md | 45ad7bd8fe8e4fd75f06fd12b3bb2051fbdd254a | Historical research master; retain original evidence/history | missions/SPARK-IRAN-ECOSYSTEM-001/01-RESEARCH-EXECUTION-PLAN.md |
| missions/SPARK-FOUNDATION-001/02-IRAN-LEGAL-RESEARCH.md | archive/legacy-mission/02-IRAN-LEGAL-RESEARCH.md | b10443ef0b7b7feacda9b1f37b7dddff719e4654 | Historical legal research; not authoritative current law | research/EVIDENCE-REGISTER.md and current R05 workstream |

The archived contents are unchanged Git blobs; original paths remain as pointers for discoverability. This is archival, not deletion.

## Other superseded artifacts

- Previous revision 1.x of SPARK-IRAN-ECOSYSTEM-001 charter and research plan is superseded in place by revision 2.0.0; Git history preserves prior versions.
- Earlier requirements, domain model and lifecycle maps are corrected in place; no valid research or implementation was deleted.
- PR #4 is merged; its source and tests remain in main.
- PR #2/#3 and validation branches are inactive historical validation artifacts; not deleted.
- feat/consultant-vertical-slice is stale after merge; not deleted.

## Archive controls

See governance/CORPUS-MANIFEST.json and governance/CORPUS-GATE-REPORT.md. Every archived artifact must retain original path, blob identity, SHA-256, revision/date when known, reason and successor.
