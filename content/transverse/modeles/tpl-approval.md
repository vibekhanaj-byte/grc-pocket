---
id: tpl-approval
lang: en
modes:
  - roles
  - grc
domaine: modeles
titre: Approval required
resume: When the fix needs a business approval.
mots_cles:
  - template
  - approval
  - manager
  - role
  - owner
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
```template
Hello,

We identified the missing authorization: [object / activity / org value]. It is part of role [ROLE NAME], owned by [ROLE OWNER].

Granting it requires approval. Please submit an access request for this role in GRC (or ask your manager to approve here). Once approved, the access will be provisioned within [SLA].

Best regards,
```
