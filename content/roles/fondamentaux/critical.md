---
id: critical
lang: en
modes:
  - roles
  - securite
domaine: fondamentaux
titre: Critical authorizations you never grant casually
resume: Red-flag objects to challenge in every ticket.
mots_cles:
  - critical
  - sap_all
  - s_develop
  - debug
  - replace
  - s_tabu
  - s_user
  - s_rfc
  - scc4
  - se06
  - s_admi_fcd
  - s_btch_adm
niveau: intermediaire
releases:
  - S/4 on-prem
  - RISE
tcodes: []
objets:
  - S_USER_GRP
  - S_USER_AGR
  - S_USER_PRO
  - S_TABU_DIS
  - S_TABU_NAM
  - S_TCODE
  - S_RFC
  - S_PROGRAM
tables: []
liens_internes: []
sources: []
confiance: a-verifier
last_reviewed: '2026-12-07'
---
| Object | Risk |
| --- | --- |
| SAP_ALL / SAP_NEW profiles | Everything. Emergency access only (firefighter). |
| S_DEVELOP with ACTVT 02 + OBJTYPE DEBUG | Debug & replace = change any value at runtime |
| S_USER_GRP / S_USER_AGR / S_USER_PRO (change) | User and role administration |
| S_TABU_DIS / S_TABU_NAM with ACTVT 02 | Direct table changes |
| S_TCODE SE16N, SE38, SA38, SM49/SM69 | Data display, run any program, OS commands |
| S_ADMI_FCD | System administration functions |
| S_BTCH_ADM = Y | Manage all background jobs |
| S_RFC with \* | Call any remote function |
| SCC4 / SE06 change | Open client/system for changes |
| S_PROGRAM, S_DATASET, S_LOG_COM | Program groups, file system, OS commands |
