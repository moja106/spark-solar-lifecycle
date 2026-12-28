# SPARK Web Prototype

## Requirements
- Node.js 22 or compatible current LTS.
- npm.

## Run locally
1. Open this directory.
2. Run npm install.
3. Run npm run dev.
4. Open the local URL printed by Vite.

## Verify and build
- npm test
- npm run build

The production output is generated in dist/ and is intended for static hosting. Configure the host to serve index.html for application routes if routes are added later.

## Offline and data boundaries
- Project records are stored in browser IndexedDB on this device/profile.
- The application shell is cached by the service worker after the first successful online load.
- Use the explicit JSON backup export to move data between profiles/devices. Browser storage is not a backup.
- Imported backups are schema-checked and SHA-256 checked before the import transaction.
- This prototype has no server, authentication, synchronization, GIS engine, legal database, engineering model or financial calculator.
- Do not use it as the sole repository for critical project records.

## Current slice
Create, list, search and edit basic solar project records; local persistence; JSON backup export/import; Day/Night themes; Persian RTL.
