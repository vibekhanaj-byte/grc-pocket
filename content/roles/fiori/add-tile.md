---
id: add-tile
lang: en
modes:
  - roles
domaine: fiori
titre: Add a tile / app for a user (end to end)
resume: From "I need app X" to a working tile.
mots_cles:
  - add
  - tile
  - fiori
  - app
  - catalog
  - role
  - target
  - mapping
  - apps
  - library
niveau: intermediaire
releases:
  - S/4 on-prem
  - RISE
tcodes:
  - /IWFND/MAINT_SERVICE
  - SICF
  - PFCG
  - /UI2/FLPD_CUST
objets: []
tables: []
liens_internes:
  - catalogs
  - spaces
  - tile-missing
sources:
  - https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/c6c3ffd90792427a9fee1a19df5b0925/fa9344533d2e6757e10000000a44538d.html
  - https://help.sap.com/docs/ABAP_PLATFORM_NEW/cc0c305d2fab47bd808adcad3ca7ee9d/1b023c1cad774eeb8b85b25c86d94f87.html
confiance: recherche
# À confirmer: bibliothèque d'apps (Fiori apps reference library), /UI2/FLPD_CUST et IWSV côté back-end non confirmés par page lue
last_reviewed: '2026-12-07'
---
1.  Look up the app in the **SAP Fiori apps reference library** (search the app name/ID). Note: technical catalog, business catalog, OData services, and required back-end roles.
2.  Check the business catalog is activated and the OData service is active (`/IWFND/MAINT_SERVICE`) and ICF node active (`SICF`).
3.  `PFCG` → front-end role → Menu → **Insert → SAP Fiori Launchpad → Launchpad Catalog** (and space or group). Business catalogs come from `/UI2/FLPD_CUST` or the **Manage Launchpad**/app manager tools.
4.  Menu → also add the OData services (often proposed automatically from the catalog). Authorizations → generate.
5.  Back-end role: add the OData service (`R3TR IWSV`) and business authorizations (use SU24 proposals of the service).
6.  Spaces mode: assign the **space** in the role menu too, and add the tile to a **page** of that space.
7.  User comparison, then clear caches if needed; user refreshes launchpad.
