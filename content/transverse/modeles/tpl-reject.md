---
id: tpl-reject
lang: en
modes:
  - roles
domaine: modeles
titre: Request rejected (policy)
resume: 'Say no politely, offer the path.'
mots_cles:
  - template
  - rejected
  - not
  - allowed
  - policy
  - sap_all
  - debug
  - production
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

We can't grant [ACCESS] in production because it is classified as critical under our authorization policy ([reason, e.g. allows changing data in debug]).

If you need it for an urgent fix, please request emergency (firefighter) access, which is time-limited and logged. For ongoing needs, we can review your requirement with your manager and the role owner.

Best regards,
```
