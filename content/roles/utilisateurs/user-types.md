---
id: user-types
lang: en
modes:
  - roles
domaine: utilisateurs
titre: Which user type do I create?
resume: 'Dialog, System, Communication, Service, Reference.'
mots_cles:
  - dialog
  - system
  - communication
  - service
  - reference
  - user
  - type
  - a
  - b
  - c
  - s
  - l
niveau: debutant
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
| Type | Logon | Use for |
| --- | --- | --- |
| A Dialog | Interactive, password rules apply | Real people |
| B System | No dialog, no password expiry | Background jobs, internal RFC |
| C Communication | No dialog, password rules apply | External RFC/API callers |
| S Service | Dialog, shared, no password change | Anonymous / shared access (use rarely) |
| L Reference | No logon | Extra authorizations referenced by others |

> [!WARNING]
> Technical users (B/C) need narrow roles. SAP_ALL on an RFC user is a classic audit finding.
