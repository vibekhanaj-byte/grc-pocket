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
sources:
  - https://help.sap.com/docs/ABAP_PLATFORM_NEW/a7b390faab1140c087b8926571e942b7/518e6949d2f44d51ad80f80ef03bc6ce.html
  - https://help.sap.com/docs/SAP_FIORI_OVERVIEW/47d8a2e60bf2442c8e0675961953eef6/900486cbf1234b638289d41d5fbb5366.html
  - https://help.sap.com/docs/ABAP_PLATFORM_NEW/a7b390faab1140c087b8926571e942b7/f6822b34d71c45af844618be00c81c21.html
confiance: recherche
# À confirmer: étapes 1, 3 et 7 (rôle/catalogue, groupes vs espaces, type d'appareil) non confirmées par page lue ; /UI2/FLIA, outils de contenu et cache confirmés ; /UI2/FLPD_CUST et /UI2/FLPAM : conservés, non retrouvés, non contredits
last_reviewed: '2026-12-07'
---
1.  Is the **role with catalog** assigned on the **front-end** system/client, with comparison done?
2.  Does the catalog actually contain the tile **and** its target mapping? (Check with the launchpad content manager `/UI2/FLPCM_CONF` / `/UI2/FLPCM_CUST`, which flags unresolved tile and target-mapping references, or the content aggregator `/UI2/FLPCA`, per SAP Help. Also cited earlier: `/UI2/FLPD_CUST` or `/UI2/FLPAM`, not found in the sources read: to confirm.)
3.  Groups mode: is the tile in a group the user has? Spaces mode: is the space in a role and the tile on its page?
4.  Run `/UI2/FLIA` (launchpad intent analysis) with the user and the app intent – it tells you which catalog/role is missing.
5.  Search the app in the launchpad search: found there but not on home = only the group/page is missing.
6.  Invalidate caches: `/UI2/INVALIDATE_GLOBAL_CACHES`, user clears browser cache.
7.  Device type: tile might be not enabled for phone/tablet in its app descriptor.
