---
id: compare-users
lang: en
modes:
  - roles
domaine: utilisateurs
titre: '"Give me the same access as my colleague"'
resume: 'Do this the controlled way, not by copying a user.'
mots_cles:
  - copy
  - user
  - compare
  - users
  - mirror
  - access
  - suim
  - role
  - comparison
niveau: intermediaire
releases:
  - S/4 on-prem
  - RISE
tcodes:
  - SUIM
  - RSUSR050
objets: []
tables: []
liens_internes: []
sources: []
confiance: a-verifier
last_reviewed: '2026-12-07'
---
1.  Compare both users: `SUIM` → Comparisons → **Users** (or report `RSUSR050`).
2.  List the delta **roles**, not profiles. Request each missing role through the normal access request (GRC ARM) so approvals and SoD checks happen.
3.  Ask the manager to confirm the _job need_ – colleagues often have leftover access.

> [!WARNING]
> Avoid "copy user" in SU01 for production: it copies leftovers, firefighter-like access and missed removals.
