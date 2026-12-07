---
id: app-fails
type: procedure
lang: fr
modes: [roles]
domaine: fiori
titre: "Tuile visible, mais l’application ne s’ouvre pas"
resume: "Lire l’erreur, puis contrôler le front-end puis le back-end."
mots_cles: ["Fiori", "application ne s'ouvre pas", "403", "404", "$batch", "alias système", "ERROR_LOG"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: [SICF, /UI5/APP_INDEX_CALCULATE, /IWBEP/ERROR_LOG, /IWFND/MAINT_SERVICE, /IWFND/ERROR_LOG, STAUTHTRACE]
objets: [S_SERVICE, S_START]
tables: []
liens_internes: [trace, odata-activate, caches, fiori-arch]
sources:
  - https://help.sap.com/docs/SAP_FIORI_OVERVIEW/47d8a2e60bf2442c8e0675961953eef6/900486cbf1234b638289d41d5fbb5366.html?version=5_OVERVIEW
  - https://learning.sap.com/courses/exploring-the-authorization-concept-for-sap-fiori-on-sap-s-4hana/explaining-sap-fiori-authorization-model
confiance: recherche
# À confirmer: outils d'analyse Fiori (App Support, /UI2/FLIA, gestionnaire de contenu, sap-statistics=true) lus sur l'aide SAP ; modèle d'autorisation Fiori (rôle PFCG avec catalogue et espace, front-end embarqué ou autonome) lu dans le cours SAP Learning ; table des symptômes 403/404/500/503, alias système, index d'application et F12 → Réseau : conservée, non confirmée par une page lue
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Quand la tuile s’affiche dans le lanceur Fiori, mais que l’application ne s’ouvre pas ou affiche une erreur.

## Diagnostic rapide

- L’outil « App Support » (menu utilisateur, en haut à droite de toute application) diagnostique les erreurs d’autorisation, de passerelle et d’exécution (aide SAP).
- L’analyseur d’intentions `/UI2/FLIA` indique si une intention (objet sémantique + action) se résout.
- Le gestionnaire de contenu (`/UI2/FLPCM_CONF`, `/UI2/FLPCM_CUST`) signale les références de tuiles et de mappages de cible non résolues.
- Ajouter `sap-statistics=true&` à l’URL renvoie le temps passé sur le front-end, le back-end et l’appel RFC.
- Droits nécessaires (cours SAP Learning lu) : pour voir la tuile, lancer l’application et lire les données, il faut une autorisation OData fournie par un rôle PFCG contenant un catalogue et un espace. Avec le serveur front-end embarqué, un seul rôle PFCG est nécessaire dans le système S/4HANA ; en front-end autonome, il faut un rôle front-end (catalogue et groupe, avec l’autorisation de démarrage OData) et un rôle back-end (exécution et accès au service). Ajouter le catalogue au menu du rôle détermine automatiquement les services OData et leurs autorisations.

## Procédure pas à pas

1. Dans un navigateur de bureau, ouvrez F12 → Réseau, filtrez « $batch » ou le nom du service, lisez le statut et le message de la réponse.
2. Ouvrez « App Support » depuis le menu utilisateur et lisez les erreurs proposées.
3. Selon le symptôme (voir le tableau), contrôlez le nœud ICF (`SICF`), l’index d’application (`/UI5/APP_INDEX_CALCULATE`) ou l’activation du service (`/IWFND/MAINT_SERVICE`).
4. Pour un 403, tracez le front-end (`S_SERVICE` / `S_START`), puis le back-end (`STAUTHTRACE`).
5. Consultez les journaux d’erreurs : `/IWFND/ERROR_LOG` (front-end) et `/IWBEP/ERROR_LOG` (back-end).
6. Si la liste est vide sans erreur, cherchez un code retour 4 sur les champs organisationnels dans la trace back-end.
7. Après correction, invalidez les caches si nécessaire ([[caches]]) et retestez.

## Pièges fréquents

- Corriger le front-end alors que l’erreur vient du back-end : lisez d’abord la réponse réseau.
- Oublier l’alias système (erreurs 500/503).
- Prendre une liste vide pour une panne : c’est souvent une valeur organisationnelle manquante, sans message.
- Retester sans vider les caches du lanceur après un changement de contenu.

## Vérification

- La réponse réseau passe en statut 200.
- La trace ne montre plus d’échec d’autorisation sur `S_SERVICE` ou `S_START`.
- L’application affiche les données attendues pour l’utilisateur de test.

| Symptôme | Cause probable | Contrôle |
| --- | --- | --- |
| « Impossible d’ouvrir l’application » / composant non chargé | Nœud ICF inactif ou index d’application obsolète | `SICF`, `/UI5/APP_INDEX_CALCULATE` |
| HTTP 403 sur OData | `S_SERVICE` / `S_START` manquant | Trace du front-end |
| HTTP 403 après appel back-end | IWSV ou autorisation métier manquante | Trace du back-end, `/IWBEP/ERROR_LOG` |
| HTTP 404 | Service non activé | `/IWFND/MAINT_SERVICE` |
| HTTP 500 / 503 « no system alias » | Alias système manquant | MAINT_SERVICE → alias système, `/IWFND/ERROR_LOG` |
| L’application s’ouvre, liste vide | Valeurs organisationnelles manquantes (aucune erreur) | Trace back-end : RC 4 sur les champs organisationnels |

## Fiches liées

[[trace]] · [[odata-activate]] · [[caches]] · [[fiori-arch]]
