---
id: table-access
lang: en
modes:
  - roles
domaine: fondamentaux
titre: User needs to display a table (SE16 / SE16N)
resume: Grant table display without opening everything.
mots_cles:
  - s_tabu_dis
  - s_tabu_nam
  - se16
  - se16n
  - table
  - authorization
  - group
  - dicberclass
niveau: intermediaire
releases:
  - S/4 on-prem
  - RISE
tcodes:
  - SE54
objets:
  - S_TABU_NAM
  - S_TABU_DIS
tables:
  - TDDAT
  - USR02
liens_internes: []
sources: []
confiance: a-verifier
last_reviewed: '2026-12-07'
---
1.  Prefer a **report or parameter transaction** over raw SE16 for business users.
2.  If table display is justified: find the table's authorization group (table `TDDAT` / `SE54`).
3.  Grant **S_TABU_NAM** (ACTVT 03, TABLE = exact name) — table-level and precise. Or **S_TABU_DIS** (ACTVT 03, DICBERCLS = group) — broader.
4.  SE16N edit mode (`&SAP_EDIT`) is controlled separately; never give change access in production.

> [!WARNING]
> Display of HR tables (PA\*), USR02 hashes, and financial tables can itself be a data-privacy finding.
