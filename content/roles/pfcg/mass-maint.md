---
id: mass-maint
lang: en
modes:
  - roles
domaine: pfcg
titre: Mass role maintenance tips
resume: 'Regenerate, compare, and update many roles.'
mots_cles:
  - supc
  - mass
  - generate
  - profiles
  - pfcg
  - mass
  - org
  - levels
  - mass
  - derived
niveau: avance
releases:
  - S/4 on-prem
  - RISE
tcodes:
  - SUPC
  - PFUD
  - PFCG
objets: []
tables: []
liens_internes: []
sources: []
confiance: a-verifier
last_reviewed: '2026-12-07'
---
-   `SUPC`: mass generate profiles (after SU24 changes or imports).
-   `PFUD`: mass user master comparison.
-   `SUPC`/`PFCG` "Generate derived roles" for each master after changes.
-   `PFCG_MASS_VAL` (where available): mass maintain values in many roles.
-   Org-level mass: reports `PFCG_ORGFIELD_CREATE` / `PFCG_ORGFIELD_ROLES` to turn a field into an org level and update roles.
-   Download/upload role for backup: PFCG → Role → Download/Upload (text file).

> [!NOTE]
> Availability of mass reports depends on release — check in SE38 before promising.
