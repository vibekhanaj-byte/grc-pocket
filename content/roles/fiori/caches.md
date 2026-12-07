---
id: caches
lang: en
modes:
  - roles
domaine: fiori
titre: 'Fiori caches: what to clear and when'
resume: The cache reset sequence.
mots_cles:
  - cache
  - invalidate
  - global
  - client
  - caches
  - metadata
  - cache
  - cleanup
  - app
  - index
niveau: intermediaire
releases:
  - S/4 on-prem
  - RISE
tcodes:
  - /UI2/INVALIDATE_GLOBAL_CACHES
  - /UI2/INVALIDATE_CLIENT_CACHES
  - /IWFND/CACHE_CLEANUP
  - /IWBEP/CACHE_CLEANUP
  - /UI5/APP_INDEX_CALCULATE
objets: []
tables: []
liens_internes: []
sources: []
confiance: a-verifier
last_reviewed: '2026-12-07'
---
1.  Browser: hard reload / clear site data, or test in a private window.
2.  Launchpad content changed (catalogs, roles): `/UI2/INVALIDATE_GLOBAL_CACHES` (run in background, executes for all users).
3.  Client caches: report `/UI2/INVALIDATE_CLIENT_CACHES` (all users or one user).
4.  OData metadata changed: `/IWFND/CACHE_CLEANUP` (front-end) and `/IWBEP/CACHE_CLEANUP` (back-end).
5.  New/changed UI5 app: `/UI5/APP_INDEX_CALCULATE`.

> [!WARNING]
> Global invalidation causes a slower first launchpad load for everyone — run outside business peaks in PRD.
