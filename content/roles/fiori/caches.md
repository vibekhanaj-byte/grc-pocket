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
sources:
  - https://help.sap.com/docs/ABAP_PLATFORM_NEW/a7b390faab1140c087b8926571e942b7/f6822b34d71c45af844618be00c81c21.html
  - https://help.sap.com/docs/ABAP_PLATFORM_NEW/a7b390faab1140c087b8926571e942b7/a1e56ed27d2f48b8bfed95bd80a23d88.html
  - https://help.sap.com/docs/ABAP_PLATFORM_NEW/68bf513362174d54b58cddec28794093/b8fd2651c294256ee10000000a445394.html
  - https://userapps.support.sap.com/sap/support/knowledge/en/2644890
confiance: recherche
# À confirmer: transactions /IWFND/CACHE_CLEANUP et /IWBEP/CACHE_CLEANUP : nommées par des résultats de recherche (note 2644890, titre seulement ; blogs SAP Community), non confirmées par une page d'aide lue ; le reste est lu sur l'aide SAP ; avertissement sur la lenteur du premier chargement et exécution en arrière-plan : conservés, non confirmés
last_reviewed: '2026-12-07'
---

1.  Browser: hard reload / clear site data, delete the browser cache with the browser's own function (SAP Help lists this as the first of three caches), or test in a private window.
2.  SAP Fiori content caches (launchpad content changed: catalogs, roles): run the report `/UI2/INVALIDATE_GLOBAL_CACHES` (run in background; it executes for all users: to confirm).
3.  Launchpad client caches: since application-specific cache busting exists, `/UI2/INVALIDATE_CLIENT_CACHES` is only needed in **exceptional cases** (launchpad OData data such as target mappings and personalization, and a few resources using the global cache-buster token). Run it with `SE38`, for all users or one user. To invalidate other users' caches you need role `SAP_UI2_ADMIN_700`. Each invalidation is logged in `SLG1` (object `/UI2/BE`, subobject `/UI2/CLEANUP_CACHES`).
4.  OData metadata cache (relevant after importing support packages, or when a back-end ABAP Dictionary change is not reflected): in `SPRO`, hub: SAP NetWeaver → SAP Gateway → OData Channel → Administration → Cache Settings → Metadata Cache → **Clear Cache**; back end (IW_BEP): SAP NetWeaver → SAP Gateway Service Enablement → Backend OData Channel → Support Utilities → **Clear Cache**. The transactions `/IWFND/CACHE_CLEANUP` (hub) and `/IWBEP/CACHE_CLEANUP` (back end) are named for the same purpose by SAP Community posts and by SAP Note 2644890 (only its title was seen: « How to clean up metadata cache for one single OData service »).
5.  New or changed UI5 app: the report `/UI5/APP_INDEX_CALCULATE` recalculates the SAPUI5 application index used by the launchpad cache buster; SAP recommends scheduling it at regular intervals.

> [!WARNING]
> Global invalidation causes a slower first launchpad load for everyone: run outside business peaks in production (to confirm in SAP sources).

> [!NOTE]
> SAP Help advises deleting the caches regularly, especially after an upgrade to a new release and after applying support packages or certain SAPUI5 notes. Source pages: see the sources list (SAP Help, read in full).
