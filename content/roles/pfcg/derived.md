---
id: derived
lang: en
modes:
  - roles
domaine: pfcg
titre: Master & derived roles (org-level design)
resume: 'One master, many org-level copies.'
mots_cles:
  - derived
  - role
  - master
  - parent
  - inheritance
  - org
  - levels
  - company
  - code
  - push
  - down
  - generate
  - derived
  - roles
niveau: avance
releases:
  - S/4 on-prem
  - RISE
tcodes: []
objets: []
tables: []
liens_internes:
  - pfcg-single
  - composite
sources: []
confiance: a-verifier
last_reviewed: '2026-12-07'
---
-   **Master (imparting) role**: holds menu + all authorizations, with org levels left empty or dummy.
-   **Derived role**: Description → "Derive from role" = master. Inherits menu and authorizations; only **org levels** are maintained locally.
-   Change master → Authorizations tab → **Generate derived roles** (pushes changes down). Then transport master + derived.
-   Only true org-level fields differ. If a non-org field must vary (e.g. document type), either promote it to org level (`PFCG_ORGFIELD_CREATE`, with care) or build separate masters.

> [!WARNING]
> Editing a derived role's authorizations directly is lost on next push down.
