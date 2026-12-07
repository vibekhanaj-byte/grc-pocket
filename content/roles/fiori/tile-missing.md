---
id: tile-missing
type: procedure
lang: fr
modes: [roles]
domaine: fiori
titre: "Tuile absente du lanceur"
resume: "Contrôles ordonnés, du plus courant au plus rare."
mots_cles: ["tuile absente", "lanceur Fiori", "catalogue", "mappage de cible", "FLIA", "cache"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: [/UI2/FLPD_CUST, /UI2/FLPAM, /UI2/FLIA, /UI2/INVALIDATE_GLOBAL_CACHES]
objets: []
tables: []
liens_internes: [catalogs, spaces, caches, add-tile]
sources:
  - https://help.sap.com/docs/ABAP_PLATFORM_NEW/a7b390faab1140c087b8926571e942b7/518e6949d2f44d51ad80f80ef03bc6ce.html
  - https://help.sap.com/docs/SAP_FIORI_OVERVIEW/47d8a2e60bf2442c8e0675961953eef6/900486cbf1234b638289d41d5fbb5366.html
  - https://help.sap.com/docs/ABAP_PLATFORM_NEW/a7b390faab1140c087b8926571e942b7/f6822b34d71c45af844618be00c81c21.html
confiance: recherche
# À confirmer: étapes 1, 3 et 7 (rôle/catalogue, groupes vs espaces, type d'appareil) non confirmées par page lue ; /UI2/FLIA, outils de contenu et cache confirmés ; /UI2/FLPD_CUST et /UI2/FLPAM : conservés, non retrouvés, non contredits
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Quand un utilisateur ne voit pas une tuile attendue dans son lanceur Fiori.

## Diagnostic rapide

- L’analyse d’intention `/UI2/FLIA` indique quel catalogue ou rôle manque pour une intention donnée (aide SAP).
- Le gestionnaire de contenu du lanceur (`/UI2/FLPCM_CONF`, `/UI2/FLPCM_CUST`) signale les références de tuiles et de mappages de cible non résolues.
- Le contenu consolidé de l’agrégateur (`/UI2/FLPCA`) se lit au niveau du rôle ou de l’utilisateur.
- Une tuile trouvée par la recherche mais absente de l’accueil : il manque seulement le groupe ou la page.

## Procédure pas à pas

1. Le **rôle avec catalogue** est-il affecté sur le système et le mandant **front-end**, avec comparaison faite ?
2. Le catalogue contient-il bien la tuile **et** son mappage de cible ? (Contrôlez avec le gestionnaire de contenu `/UI2/FLPCM_CONF` / `/UI2/FLPCM_CUST` ou l’agrégateur `/UI2/FLPCA`, d’après l’aide SAP. Également cités auparavant : `/UI2/FLPD_CUST` ou `/UI2/FLPAM`, non retrouvés dans les sources lues : à confirmer.)
3. Mode groupes : la tuile est-elle dans un groupe de l’utilisateur ? Mode espaces : l’espace est-il dans un rôle et la tuile sur sa page ?
4. Lancez `/UI2/FLIA` avec l’utilisateur et l’intention de l’application : il indique le catalogue ou le rôle manquant.
5. Cherchez l’application dans la recherche du lanceur : trouvée mais absente de l’accueil = seul le groupe ou la page manque.
6. Invalidez les caches : `/UI2/INVALIDATE_GLOBAL_CACHES`, et l’utilisateur vide le cache du navigateur.
7. Type d’appareil : la tuile peut ne pas être activée pour téléphone ou tablette dans son descripteur d’application (à confirmer).

## Pièges fréquents

- Vérifier le système back-end : le contenu du lanceur est sur le front-end.
- Oublier la comparaison utilisateur après l’affectation du rôle.
- Tuile dans le catalogue mais mappage de cible absent ou non résolu.
- Invalider les caches sans avoir corrigé la cause : la tuile reste absente.

## Vérification

- `/UI2/FLIA` résout l’intention pour l’utilisateur.
- La tuile s’affiche pour l’utilisateur de test après invalidation des caches.
- Le gestionnaire de contenu ne signale plus de référence non résolue.

## Fiches liées

[[catalogs]] · [[spaces]] · [[caches]] · [[add-tile]]
