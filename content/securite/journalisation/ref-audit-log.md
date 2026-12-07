---
id: ref-audit-log
lang: en
modes:
  - securite
  - roles
domaine: journalisation
titre: Security audit log & change documents
resume: 'Who did what, and who changed what.'
mots_cles:
  - sm20
  - sm19
  - rsau_config
  - rsau_read_log
  - audit
  - log
  - change
  - documents
  - suim
niveau: intermediaire
releases:
  - S/4 on-prem
  - RISE
tcodes:
  - RSAU_CONFIG
  - RSAU_READ_LOG
  - SUIM
  - SM04
  - AL08
objets: []
tables: []
liens_internes: []
sources: []
confiance: a-verifier
last_reviewed: '2026-12-07'
---
-   Configure: `RSAU_CONFIG` (older: `SM19`). Read: `RSAU_READ_LOG` (older: `SM20`).
-   Typical filters: all users for critical events, firefighter IDs fully, failed logons, RFC calls.
-   User/role changes: `SUIM` → Change documents (users, roles, profiles).
-   Logged-on users: `SM04` / `AL08`.
