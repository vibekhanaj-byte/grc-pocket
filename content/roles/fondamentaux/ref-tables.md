---
id: ref-tables
lang: en
modes:
  - roles
domaine: fondamentaux
titre: Security tables cheat sheet
resume: Where the data lives (SE16 display).
mots_cles:
  - tables
  - agr_users
  - agr_1251
  - usr02
  - ust04
  - agr_define
  - agr_agrs
  - usobt_c
  - agr_tcodes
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
| Table | Content |
| --- | --- |
| USR02 | Logon data: type, lock, validity, last logon |
| USR21 / ADRP | User → person / name |
| UST04 | User → profiles |
| AGR_USERS | Role → user assignments with dates |
| AGR_DEFINE | Roles (with parent for derived) |
| AGR_TEXTS | Role descriptions |
| AGR_AGRS | Composite → single roles |
| AGR_1251 | Role authorization values |
| AGR_1252 | Role org-level values |
| AGR_1016 | Role → profile name |
| AGR_TCODES | Role → transactions |
| AGR_HIER / AGR_BUFFI | Role menu (incl. Fiori entries) |
| USOBX_C / USOBT_C | SU24 check indicators / proposals |
| TSTC / TSTCT | Transactions / texts |
| USH02 / USH04 | Change docs: logon data / authorizations |
| USR40 | Forbidden passwords |
| TDDAT | Table → authorization group |
