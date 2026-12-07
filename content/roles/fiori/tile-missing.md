---
id: tile-missing
lang: en
modes:
  - roles
domaine: fiori
titre: Tile not visible on the launchpad
resume: Ordered checks from most to least common.
mots_cles:
  - tile
  - missing
  - not
  - displayed
  - not
  - visible
  - catalog
  - group
  - space
  - page
  - flia
  - intent
niveau: intermediaire
releases:
  - S/4 on-prem
  - RISE
tcodes:
  - /UI2/FLPD_CUST
  - /UI2/FLPAM
  - /UI2/FLIA
  - /UI2/INVALIDATE_GLOBAL_CACHES
objets: []
tables: []
liens_internes:
  - add-tile
  - caches
  - catalogs
sources: []
confiance: a-verifier
last_reviewed: '2026-12-07'
---
1.  Is the **role with catalog** assigned on the **front-end** system/client, with comparison done?
2.  Does the catalog actually contain the tile **and** its target mapping? (Check in `/UI2/FLPD_CUST` or `/UI2/FLPAM`.)
3.  Groups mode: is the tile in a group the user has? Spaces mode: is the space in a role and the tile on its page?
4.  Run `/UI2/FLIA` (launchpad intent analysis) with the user and the app intent – it tells you which catalog/role is missing.
5.  Search the app in the launchpad search: found there but not on home = only the group/page is missing.
6.  Invalidate caches: `/UI2/INVALIDATE_GLOBAL_CACHES`, user clears browser cache.
7.  Device type: tile might be not enabled for phone/tablet in its app descriptor.
