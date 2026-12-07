---
id: transport-auth
lang: en
modes:
  - roles
domaine: pfcg
titre: Change not visible after transport
resume: When the role arrived but nothing changed.
mots_cles:
  - transport
  - stms
  - import
  - role
  - user
  - comparison
  - generated
  - profile
niveau: intermediaire
releases:
  - S/4 on-prem
  - RISE
tcodes:
  - STMS
  - SUPC
  - PFUD
objets: []
tables: []
liens_internes: []
sources: []
confiance: a-verifier
last_reviewed: '2026-12-07'
---
1.  Check `STMS` import queue / log: return code 4 is fine, 8 means errors.
2.  Roles import with their profiles; if the target says "profile not current", regenerate (mass: `SUPC`).
3.  Run `PFUD` in the target for user master comparison.
4.  User assignments in PRD are normally **not** transported (assign via GRC or SU01 in PRD).
5.  Fiori: catalogs/spaces may need cache invalidation after import (see Fiori → caches).
