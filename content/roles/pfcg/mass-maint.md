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
sources:
  - https://userapps.support.sap.com/sap/support/knowledge/en/2625102
confiance: a-verifier
# À confirmer: seule la mention d'obsolescence est étayée (titre de la note 2625102 vu en recherche, corps non lu) ; SUPC, PFUD, PFCGMASSVAL, PFCG_ORGFIELD_ROLES à confirmer sur des pages d'aide lues
last_reviewed: '2026-12-07'
---
-   `SUPC`: mass generate profiles (after SU24 changes or imports).
-   `PFUD`: mass user master comparison.
-   `SUPC`/`PFCG` "Generate derived roles" for each master after changes.
-   `PFCG_MASS_VAL` (where available): mass maintain values in many roles.
-   Org-level mass: the reports `PFCG_ORGFIELD_CREATE` / `PFCG_ORGFIELD_DELETE` / `PFCG_ORGFIELD_UPGRADE` are **obsolete** according to SAP Note 2625102 (title seen in a public search result; body not read, replacement method not confirmed). Do not plan around them; check the note in your system. `PFCG_ORGFIELD_ROLES` is cited by community threads as a diagnostic for roles with manually changed org levels; its current status is not confirmed.
-   Download/upload role for backup: PFCG → Role → Download/Upload (text file).

> [!NOTE]
> Availability of mass reports depends on release — check in SE38 before promising.
