---
id: caches
type: procedure
lang: fr
modes: [roles]
domaine: fiori
titre: "Caches Fiori : quoi vider et quand"
resume: "La séquence de remise à zéro des caches."
mots_cles: ["cache Fiori", "INVALIDATE_GLOBAL_CACHES", "APP_INDEX_CALCULATE", "métadonnées OData", "navigateur"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: [/UI2/INVALIDATE_GLOBAL_CACHES, /UI2/INVALIDATE_CLIENT_CACHES, /IWFND/CACHE_CLEANUP, /IWBEP/CACHE_CLEANUP, /UI5/APP_INDEX_CALCULATE]
objets: []
tables: []
liens_internes: [tile-missing, app-fails, transport-auth]
sources:
  - https://help.sap.com/docs/ABAP_PLATFORM_NEW/a7b390faab1140c087b8926571e942b7/f6822b34d71c45af844618be00c81c21.html
  - https://help.sap.com/docs/ABAP_PLATFORM_NEW/a7b390faab1140c087b8926571e942b7/a1e56ed27d2f48b8bfed95bd80a23d88.html
  - https://help.sap.com/docs/ABAP_PLATFORM_NEW/68bf513362174d54b58cddec28794093/b8fd2651c294256ee10000000a445394.html
  - https://userapps.support.sap.com/sap/support/knowledge/en/2644890
confiance: recherche
# À confirmer: transactions /IWFND/CACHE_CLEANUP et /IWBEP/CACHE_CLEANUP : nommées par des résultats de recherche (note 2644890, titre seulement ; blogs SAP Community), non confirmé ; chemins SPRO de nettoyage des métadonnées, rapports d'invalidation et rôle SAP_UI2_ADMIN_700 lus dans l'aide SAP ; avertissement sur la lenteur du premier chargement et exécution en arrière-plan : conservés, non confirmés
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Après un changement de contenu du lanceur, de rôles, de métadonnées OData ou d’applications UI5, quand l’utilisateur ne voit pas la mise à jour.

## Diagnostic rapide

- L’aide SAP conseille de vider les caches régulièrement, en particulier après une mise à niveau, des support packages ou certaines notes SAPUI5.
- Trois familles : cache navigateur, caches de contenu du lanceur (catalogues, rôles) et cache des métadonnées OData.
- `/UI2/INVALIDATE_CLIENT_CACHES` n’est plus nécessaire que dans des cas exceptionnels depuis le cache buster propre à chaque application.
- Chaque invalidation est consignée dans `SLG1` (objet `/UI2/BE`, sous-objet `/UI2/CLEANUP_CACHES`).

## Procédure pas à pas

1. Navigateur : rechargement forcé / suppression des données du site, vidage du cache avec la fonction du navigateur, ou test en fenêtre privée.
2. Contenu du lanceur modifié (catalogues, rôles) : exécutez le rapport `/UI2/INVALIDATE_GLOBAL_CACHES` (en arrière-plan ; il s’exécute pour tous les utilisateurs : à confirmer).
3. Caches client du lanceur : `/UI2/INVALIDATE_CLIENT_CACHES` seulement dans des cas exceptionnels (données OData du lanceur, mappages de cible, personnalisation), avec `SE38`, pour tous les utilisateurs ou un seul ; pour invalider les caches d’autres utilisateurs il faut le rôle `SAP_UI2_ADMIN_700`.
4. Métadonnées OData (après import de support packages ou si un changement du dictionnaire ABAP n’apparaît pas) : dans `SPRO`, hub : SAP NetWeaver → SAP Gateway → OData Channel → Administration → Cache Settings → Metadata Cache → Clear Cache ; back-end (IW_BEP) : Gateway Service Enablement → Backend OData Channel → Support Utilities → Clear Cache. Les transactions `/IWFND/CACHE_CLEANUP` (hub) et `/IWBEP/CACHE_CLEANUP` (back-end) sont nommées dans le même but par des posts de la communauté et par la note SAP 2644890 (seul le titre a été vu : « How to clean up metadata cache for one single OData service »).
5. Application UI5 nouvelle ou modifiée : le rapport `/UI5/APP_INDEX_CALCULATE` recalcule l’index d’applications SAPUI5 utilisé par le cache buster ; SAP recommande de le planifier régulièrement.
6. Notez l’opération dans `SLG1` et retestez avec l’utilisateur de test.

## Pièges fréquents

- Invalider tous les caches pour tout problème : le premier chargement du lanceur est plus lent pour tout le monde (à éviter aux heures de pointe en production, à confirmer).
- Vider le cache du navigateur sans traiter le cache du serveur.
- Oublier de recalculer l’index d’applications après le déploiement d’une application.
- Croire que vider les caches corrige un défaut d’autorisation.

## Vérification

- La modification est visible pour l’utilisateur de test après la séquence.
- Le journal `SLG1` montre l’invalidation.
- Aucun cache n’a été vidé sans besoin en production.

> [!WARNING]
> Une invalidation globale ralentit le premier chargement du lanceur pour tout le monde : exécutez-la hors des pics d’activité en production (à confirmer dans les sources SAP).

> [!NOTE]
> L’aide SAP conseille de supprimer régulièrement les caches, surtout après une mise à niveau et après l’application de support packages ou de certaines notes SAPUI5. Pages sources : voir la liste des sources (aide SAP, lue en entier).

## Fiches liées

[[tile-missing]] · [[app-fails]] · [[transport-auth]]
