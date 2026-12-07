---
id: ara-run
lang: en
modes:
  - grc
domaine: access-control
titre: Run a risk analysis (and read the result)
resume: 'User, role or simulation – how to read it.'
mots_cles:
  - risk
  - analysis
  - sod
  - simulation
  - ara
  - action
  - level
  - permission
  - level
  - report
niveau: intermediaire
releases:
  - GRC 12.0
tcodes: []
objets: []
tables: []
liens_internes: []
sources: []
confiance: a-verifier
last_reviewed: '2026-12-07'
---
1.  NWBC → Access Management → **Risk Analysis** → User / Role level.
2.  Choose **Action level** (tcodes) for a quick view; **Permission level** for the real answer (checks values too).
3.  Report types: Summary, Detail, Management, Executive. Use **Detail** in tickets.
4.  **Simulation**: add the tcodes/roles you plan to grant and see new risks before changing anything.
5.  Each line: risk ID, risk level, conflicting functions, and which role brings each side.

> [!TIP]
> Permission-level false positives? Check the ruleset uses the right org values and that the auth sync job is current.
