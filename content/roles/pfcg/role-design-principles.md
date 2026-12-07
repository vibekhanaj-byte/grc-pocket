---
id: role-design-principles
lang: en
modes:
  - roles
domaine: pfcg
titre: Role design principles (the referee's checklist)
resume: What to enforce in every role review.
mots_cles:
  - principles
  - least
  - privilege
  - task
  - based
  - job
  - based
  - design
  - concept
niveau: intermediaire
releases:
  - S/4 on-prem
  - RISE
tcodes: []
objets: []
tables: []
liens_internes: []
sources: []
confiance: a-verifier
last_reviewed: '2026-12-07'
---
1.  **Least privilege**: exact values, no wildcards except where justified and documented.
2.  **Task-based singles, job-based composites/business roles.**
3.  **No SoD inside a single role.** Conflicts only by design and with mitigation.
4.  **Org levels via derivation**, not copied roles.
5.  **Few manual objects**: fix SU24 instead.
6.  **Owner per role** documented; owner approves changes.
7.  **Display separated from maintain.**
8.  **Fiori and GUI coherent**: the same task carries the same backend authorizations.
9.  Every change traceable to a ticket.
