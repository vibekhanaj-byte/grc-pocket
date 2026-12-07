---
id: role-transport
lang: en
modes:
  - roles
domaine: pfcg
titre: Transporting roles correctly
resume: What goes in which request.
mots_cles:
  - transport
  - role
  - request
  - derived
  - master
  - composite
  - user
  - assignment
niveau: intermediaire
releases:
  - S/4 on-prem
  - RISE
tcodes:
  - PRGN_CUST
objets: []
tables:
  - PRGN_CUST
liens_internes: []
sources: []
confiance: a-verifier
last_reviewed: '2026-12-07'
---
-   PFCG → Role → **Transport** (truck icon). Include derived roles together with the master; include singles with the composite if changed.
-   User assignments: typically **excluded** (setting in customizing: `PRGN_CUST` → USER_REL_IMPORT = NO).
-   Fiori content (catalogs, groups, spaces, pages) uses its own transport (customizing or workbench) — transport it before or with the role.
-   Generated profiles travel with the role; regenerate in target if status is not current.
