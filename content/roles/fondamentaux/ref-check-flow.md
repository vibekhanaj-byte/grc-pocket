---
id: ref-check-flow
lang: en
modes:
  - roles
domaine: fondamentaux
titre: How an authorization check works
resume: Explain it to anyone in 1 minute.
mots_cles:
  - authority-check
  - flow
  - user
  - buffer
  - s_tcode
  - check
  - order
niveau: debutant
releases:
  - S/4 on-prem
  - RISE
tcodes: []
objets:
  - S_TCODE
tables: []
liens_internes: []
sources: []
confiance: a-verifier
last_reviewed: '2026-12-07'
---
1.  User starts a transaction → kernel checks **S_TCODE** (and TSTCA object if defined for the tcode).
2.  The program executes **AUTHORITY-CHECK OBJECT** statements with field values.
3.  The kernel compares them to the **user buffer** (profiles from roles, built at logon).
4.  Return code 0 = allowed. Otherwise the program decides: error message, skip data, or hide a button.

This is why missing org values often mean "empty list" instead of an error.
