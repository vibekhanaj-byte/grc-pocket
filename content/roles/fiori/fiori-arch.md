---
id: fiori-arch
lang: en
modes:
  - roles
domaine: fiori
titre: Fiori authorization architecture in one picture
resume: What is checked where.
mots_cles:
  - front-end
  - hub
  - embedded
  - backend
  - gateway
  - odata
  - s_service
  - catalog
  - tile
  - target
  - mapping
niveau: intermediaire
releases:
  - S/4 on-prem
  - RISE
tcodes: []
objets:
  - S_SERVICE
  - S_START
  - S_TCODE
tables: []
liens_internes: []
sources: []
confiance: a-verifier
last_reviewed: '2026-12-07'
---
| Layer | Lives in | Authorization |
| --- | --- | --- |
| Launchpad content | Front-end | Business catalog / space / page in PFCG menu |
| App start (OData) | Front-end | S_SERVICE (TADIR IWSG) or S_START |
| Business data | Back-end | S_SERVICE (IWSV) + classic objects (F_\*, M_\*, V_\*…) |
| GUI/WebDynpro apps | Back-end | S_TCODE / S_START + business objects |

**Embedded deployment** (S/4HANA): front-end and back-end in the same system → one role can carry all. **Hub**: separate gateway → front-end role (catalog + IWSG) and back-end role (IWSV + business auths).

> [!TIP]
> A tile shows = front-end OK. App opens but shows no data / error = back-end authorization.
