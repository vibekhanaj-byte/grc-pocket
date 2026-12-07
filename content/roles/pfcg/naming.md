---
id: naming
lang: en
modes:
  - roles
domaine: pfcg
titre: Role naming convention (template)
resume: 'A convention that survives audits and 1,000 roles.'
mots_cles:
  - naming
  - convention
  - standard
  - prefix
  - z
  - role
  - name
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
Example pattern (adapt to your company standard):

| Part | Example | Meaning |
| --- | --- | --- |
| Prefix | Z | Customer namespace |
| Type | S / D / C / M | Single / Derived / Composite / Master |
| Module | FI, MM, SD | Functional area |
| Function | AP_INV_POST | Task |
| Access | D / M | Display / Maintain |
| Org | 1000 | Org value (derived roles) |

→ `ZD_FI_AP_INV_POST_M_1000`. Fiori-only roles often add `_FIO` or a front-end marker. Max length 30 characters.

> [!NOTE]
> Sample convention — check your own governance document first.
