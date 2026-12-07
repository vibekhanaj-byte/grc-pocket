---
id: composite
lang: en
modes:
  - roles
domaine: pfcg
titre: 'Composite roles: when and how'
resume: Bundling singles into job roles.
mots_cles:
  - composite
  - role
  - business
  - role
  - bundle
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
-   A composite role only **contains single roles**; no authorizations of its own.
-   Good for job-based assignment ("AP Clerk Paris" = display FI + post invoices + vendor display).
-   User comparison on the composite assigns all singles' profiles.
-   Menu can be merged from singles ("Read menu").
-   In GRC, the equivalent is often a **business role** (BRM) mapped to technical roles.

> [!TIP]
> Run SoD risk analysis at composite level — conflicts usually appear only when singles are combined.
