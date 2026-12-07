---
id: odata-activate
lang: en
modes:
  - roles
domaine: fiori
titre: Activate an OData service
resume: For apps whose service isn't active yet.
mots_cles:
  - activate
  - odata
  - service
  - maint_service
  - system
  - alias
  - add
  - service
  - iwfnd
niveau: intermediaire
releases:
  - S/4 on-prem
  - RISE
tcodes:
  - /IWFND/MAINT_SERVICE
  - SICF
objets: []
tables: []
liens_internes: []
sources: []
confiance: a-verifier
last_reviewed: '2026-12-07'
---
1.  `/IWFND/MAINT_SERVICE` → **Add Service** → system alias (LOCAL for embedded) → search the technical service name from the apps library → Add selected.
2.  Package: `$TMP` for local test, a transportable package for real use.
3.  Check the **ICF node** is active (green) in the service list or `SICF`.
4.  Assign the service in the role (IWSG on hub front-end, IWSV on back-end) and generate.

> [!TIP]
> Usually Basis/Fiori admins activate services; the security referee verifies authorizations and roles.
