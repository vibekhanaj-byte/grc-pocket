---
id: uar
lang: en
modes:
  - grc
domaine: access-control
titre: User access review (UAR) campaign
resume: Run a review campaign end to end.
mots_cles:
  - uar
  - user
  - access
  - review
  - campaign
  - periodic
  - certification
  - reviewer
niveau: intermediaire
releases:
  - GRC 12.0
tcodes: []
objets: []
tables: []
liens_internes: []
sources: []
confiance: a-verifier
last_reviewed: '2026-12-07'
---
1.  Configure parameters (reviewer type: manager or role owner, admin review yes/no).
2.  Sync jobs current (repository + usage).
3.  Generate UAR data (background job from NWBC) → requests created per reviewer.
4.  Reviewers approve/remove; removals create provisioning actions.
5.  Monitor progress, chase reviewers, close & export evidence for audit.
