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
sources: []
confiance: a-verifier
last_reviewed: '2026-12-07'
---
1.  Enable spaces in launchpad configuration (setting `SPACES` = true, and optionally `SPACES_ENABLE_USER` so users can switch).
2.  Create pages and spaces with the apps **Manage Launchpad Pages** / **Manage Launchpad Spaces** (or SAP-delivered ones as templates).
3.  Assign the space in `PFCG` → Menu → Insert → Launchpad Space.
4.  Ensure the same role (or another role of the user) carries the **business catalogs** of all tiles on the page — otherwise the tile is hidden.
5.  Transport pages/spaces, then invalidate caches.
