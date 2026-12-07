---
id: ws-uat
lang: en
modes:
  - roles
  - grc
domaine: ateliers
titre: Role UAT (user acceptance test) script
resume: Positive and negative testing.
mots_cles:
  - uat
  - test
  - script
  - testing
  - positive
  - negative
  - test
  - role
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
| Step | Test | Expected |
| --- | --- | --- |
| 1 | Log on with test user holding only the role | Menu/launchpad shows expected apps |
| 2 | Execute each core task in allowed org unit | Works, no SU53 errors |
| 3 | Same task in other org unit | Refused (negative test) |
| 4 | Try a change in a display app | Refused |
| 5 | Try a conflicting task (SoD side B) | Refused |
| 6 | Fiori apps on phone/tablet if in scope | Tiles visible, apps load |

Record evidence (screenshots, SU53), business tester signs off.
