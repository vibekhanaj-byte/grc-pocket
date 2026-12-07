---
id: ws-raci
lang: en
modes:
  - roles
  - grc
domaine: equipe
titre: RACI for authorization management
resume: 'Who decides, who builds, who checks.'
mots_cles:
  - raci
  - responsibilities
  - governance
  - owner
  - approver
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
| Activity | Business owner | Security team | Internal control |
| --- | --- | --- | --- |
| Define role content | A | R | C |
| Build & test role | C | A/R | I |
| Approve access request | A/R | C | I |
| SoD ruleset | C | R | A |
| Mitigating controls | A/R | C | C |
| Access reviews | R | R (admin) | A |

> [!NOTE]
> Sample split — align with your governance model.
