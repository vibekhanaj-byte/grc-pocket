---
id: ruleset
lang: en
modes:
  - grc
domaine: access-control
titre: 'Rule set basics: risk, function, action, permission'
resume: How SoD rules are built.
mots_cles:
  - ruleset
  - rules
  - functions
  - actions
  - permissions
  - generate
  - rules
  - critical
  - action
  - critical
  - permission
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
-   **Function**: group of actions (tcodes) + permissions that perform a business activity (e.g. "Maintain vendor").
-   **Risk**: SoD = 2–5 conflicting functions; Critical action = one sensitive function; Critical permission = one sensitive value.
-   Levels: Critical, High, Medium, Low.
-   After editing functions/risks: **Generate rules** (SPRO or NWBC rule setup) — otherwise analysis uses old rules.
-   Org rules: restrict a risk to cross-org conflicts only.
-   Custom tcodes must be added to functions, or they escape analysis.
