---
id: display-role
lang: en
modes:
  - roles
domaine: pfcg
titre: Build a true display-only role
resume: Display roles that really are display.
mots_cles:
  - display
  - only
  - read
  - only
  - actvt
  - '03'
  - auditor
  - role
niveau: intermediaire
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
1.  Menu: display transactions only (e.g. FB03, ME23N, VA03).
2.  In authorizations, set **ACTVT** to 03 (and 08 change documents if needed). Remove 01/02/06 everywhere.
3.  Watch "display" transactions that allow change through menus (e.g. SE16N, SM30 with display-only object, some reports). Test change attempts with a test user.
4.  Check objects without ACTVT field (e.g. S_TCODE alone allows start; some apps check other fields like a "mode").
5.  Run SoD/critical analysis – it should come back clean.
