---
id: spaces
lang: en
modes:
  - roles
domaine: fiori
titre: 'Spaces & pages: setup checklist'
resume: Move users from groups to spaces.
mots_cles:
  - spaces
  - pages
  - launchpad
  - mode
  - enable
  - space
  - role
  - menu
  - manage
  - launchpad
  - spaces
niveau: intermediaire
releases:
  - S/4 on-prem
  - RISE
tcodes:
  - PFCG
objets: []
tables: []
liens_internes: []
sources:
  - https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/c6c3ffd90792427a9fee1a19df5b0925/fa9344533d2e6757e10000000a44538d.html
  - https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/22bbe89ef68b4d0e98d05f0d56a7f6c8/3c49e1a27806488689b2ad7c67e77291.html
confiance: recherche
# À confirmer: paramètres d'activation des espaces à documenter depuis le guide de votre release ; apps Manage Launchpad Spaces/Pages et rôle SAP_FLP_ADMIN vus seulement via recherche ; noms de paramètres SPACES / SPACES_ENABLE_USER et chemin Menu → Insert → Launchpad Space : conservés, non retrouvés, non contredits
last_reviewed: '2026-12-07'
---
1.  Enable spaces and pages in the launchpad configuration. (Setting names previously listed here: `SPACES` = true, optionally `SPACES_ENABLE_USER` so users can switch. Not found in the public SAP sources read: to confirm, and follow the SAP Help guide for your release.)
2.  Create pages and spaces with the apps **Manage Launchpad Pages** / **Manage Launchpad Spaces** (or SAP-delivered ones as templates).
3.  Assign the space in `PFCG`: role menu → **SAP Fiori Launchpad** → **Space** (and add the catalog under **Launchpad Catalogs**). Another path cited earlier: `PFCG` → Menu → Insert → Launchpad Space (to confirm). Pages reach users through their space. Groups and the classic home page are deprecated: use spaces and pages.
4.  Ensure the same role (or another role of the user) carries the **business catalogs** of all tiles on the page — otherwise the tile is hidden.
5.  Transport pages/spaces, then invalidate caches.
