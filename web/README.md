# SPARK Web Prototype

## Purpose
SPARK is being developed as an offline-first professional workspace for a principal company's solar-project mandate, portfolio and lifecycle delivery. The current Web implementation is an incremental prototype, not a production-ready engineering or asset-management system.

## Requirements
- Node.js 22 or compatible current LTS.
- npm.

## Run locally
1. Open this directory.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open the local URL printed by Vite.

## Verify and build
- `npm test`
- `npm run build`

The production output is generated in `dist/` and is intended for static hosting.

## Current implemented slice
- Local principal-company profile (single active principal-company context), legal-form field and unverified corporate signatory/evidence records.
- Draft mandate registration with lifecycle service scope, project links, deliverables, exclusions and reserved principal decisions.
- Mandate status transition from DRAFT to UNDER_REVIEW.
- External legal authority defaults to none; no signature, financial commitment, receipt-of-funds or public-representation authority is inferred.
- Existing counterparties, opportunities, projects and sites are preserved.
- IndexedDB local persistence with version 3 schema upgrade.
- Complete workspace backup v2 with SHA-256 integrity check and atomic restore; legacy project-only backup v1 import remains supported.
- Persian RTL interface and Day/Night themes.

## Boundaries and known gaps
- Company legal-form capture and unverified signatory/evidence registration are implemented; independent verification against current corporate records, joint-signature rules and revocation monitoring are not implemented. A primary contact is not a verified legal signatory.
- Mandate approval, execution evidence capture, revision immutability, authority-grant administration and full audit/variation workflows are not yet complete.
- The current client/counterparty records remain a transitional model; they are not the principal-company mandate.
- No production GIS engine, legal/regulatory database, validated PV energy-yield model, bankability-grade financial model, synchronization, authentication or native Android application is delivered in this slice.
- The existing financial screening calculator is preliminary and must not be used as a bankability-grade model.
- Local browser storage is device/profile-specific. Export and store backups outside the browser; this application is not a substitute for an independently secured records repository.
- No real company authority, legal conclusion, tariff, permit, grid capacity or supplier claim is established by synthetic or user-entered records.

## Data migration
IndexedDB upgrades are additive. Existing project and consulting stores are preserved. Backup v1 remains importable as a project-only legacy backup; backup v2 includes all current workspace stores. A v2 restore replaces the entire local workspace and requires explicit user confirmation.
