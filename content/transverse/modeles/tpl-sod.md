---
id: tpl-sod
lang: en
modes:
  - roles
  - grc
domaine: modeles
titre: SoD conflict detected
resume: Explain the risk without jargon.
mots_cles:
  - template
  - sod
  - conflict
  - risk
  - rejected
  - mitigation
niveau: intermediaire
releases:
  - S/4 on-prem
  - RISE
tcodes: []
objets: []
tables: []
liens_internes:
  - ara-run
  - mitigation
sources: []
confiance: a-verifier
last_reviewed: '2026-12-07'
---
```template
Hello,

Before granting this access we ran a risk analysis. Adding [ROLE] would allow you to both [FUNCTION A] and [FUNCTION B], which is a segregation-of-duties risk ([RISK ID], level [LEVEL]).

Options:
1. Another team member performs [FUNCTION B].
2. Time-limited access with a mitigating control approved by [CONTROL OWNER].
3. Emergency (firefighter) access for a one-off task, with log review.

Please let us know which option your manager approves.

Best regards,
```
