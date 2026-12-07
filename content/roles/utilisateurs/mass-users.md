---
id: mass-users
lang: en
modes:
  - roles
domaine: utilisateurs
titre: 'Mass change: lock, assign or remove roles for many users'
resume: SU10 and when to use GRC instead.
mots_cles:
  - su10
  - mass
  - users
  - lock
  - prepare
  - leavers
  - bulk
niveau: intermediaire
releases:
  - S/4 on-prem
  - RISE
tcodes:
  - SU10
  - PFCG
  - PFUD
objets: []
tables: []
liens_internes: []
sources: []
confiance: a-verifier
last_reviewed: '2026-12-07'
---
-   `SU10`: select users (by list or address data) → add/remove roles, lock/unlock, set validity.
-   Role-side mass assignment: `PFCG` User tab with a list, then `PFUD`.
-   With GRC: use a **mass access request** or a template-based request so approvals and SoD logging stay intact.
-   Leavers: lock + set "Valid through" date, remove roles per your policy, keep the user for audit history.
