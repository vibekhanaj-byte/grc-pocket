---
id: pfcg-single
lang: en
modes:
  - roles
domaine: pfcg
titre: Build a single role in PFCG — step by step
resume: The clean standard path from empty role to tested role.
mots_cles:
  - pfcg
  - single
  - role
  - create
  - menu
  - authorizations
  - generate
  - profile
niveau: intermediaire
releases:
  - S/4 on-prem
  - RISE
tcodes:
  - PFCG
objets: []
tables: []
liens_internes: []
sources: []
confiance: a-verifier
last_reviewed: '2026-12-07'
---
1.  `PFCG` → enter name per naming convention → **Single Role**. Description: business purpose + owner + ticket.
2.  **Menu** tab: add transactions, Fiori catalogs/groups/spaces, or OData/web services. This drives SU24 proposals.
3.  **Authorizations** tab → **Change Authorization Data**. Choose template only if your standards say so.
4.  Maintain **Organizational Levels** first (company code, plant, sales org…) — never via the field directly.
5.  Work yellow/red traffic lights: fill open fields with exact values. Inspect **Manually** and **Changed** objects.
6.  Deactivate unneeded objects rather than deleting them (re-merge would bring them back).
7.  **Generate** the profile (red-and-white ball icon). Leave.
8.  **User** tab: assign test user → **User Comparison**.
9.  Test with a test user, not your own. Fix via trace. Transport.

> [!TIP]
> Status legend in auth tree: **Standard** (SU24 proposal untouched), **Maintained** (you filled empty fields), **Changed** (you overwrote a proposal), **Manual** (added by hand). Many "Manual" = SU24 needs work.
