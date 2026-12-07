---
id: who-has
lang: en
modes:
  - roles
domaine: depannage
titre: Who has access to transaction X / value Y?
resume: Answer audit and manager questions quickly.
mots_cles:
  - suim
  - rsusr002
  - who
  - can
  - execute
  - tcode
  - users
  - by
  - authorization
  - values
niveau: intermediaire
releases:
  - S/4 on-prem
  - RISE
tcodes:
  - SUIM
  - RSUSR002
  - RSUSR008_009_NEW
  - ST03N
objets:
  - S_TCODE
  - F_BKPF_BUK
tables: []
liens_internes: []
sources: []
confiance: a-verifier
last_reviewed: '2026-12-07'
---
-   **Users with a tcode**: `SUIM` → Users → By complex selection criteria (`RSUSR002`) → enter the tcode in "Transaction". It evaluates S_TCODE _and_ values.
-   **Roles with a tcode**: SUIM → Roles → By complex selection criteria (`RSUSR070`).
-   **Exact object/value**: RSUSR002 → enter object and field values (e.g. F_BKPF_BUK, ACTVT 01, BUKRS 1010).
-   **Critical combinations**: `RSUSR008_009_NEW` (basic check, GRC ARA is the real answer).
-   **Usage** (did they actually use it?): `ST03N` / workload stats, or GRC Action Usage report.
