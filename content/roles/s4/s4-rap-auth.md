---
id: s4-rap-auth
type: procedure
lang: fr
modes: [roles]
domaine: s4
titre: "Autorisations RAP : ce que le référent doit savoir"
resume: Dans un objet métier RAP, les contrôles sont déclarés dans la définition de comportement et implémentés en ABAP ; comment les diagnostiquer.
mots_cles: [rap, restful abap, behavior definition, authorization master, authorization global, instance, odata v4, trace]
niveau: avance
releases: [S/4 on-prem, RISE, Public Cloud]
tcodes: [STAUTHTRACE, SU53, /IWFND/V4_ADMIN]
objets: [S_SERVICE]
tables: []
liens_internes: [s4-cds-dcl, trace, app-fails]
sources:
  - https://help.sap.com/docs/abap-cloud/abap-rap/authorization-control
  - https://help.sap.com/doc/abapdocu_cp_index_htm/CLOUD/en-US/abenbdl_authorization.htm
confiance: recherche
# À confirmer: autorisation globale (dépend seulement de l'utilisateur, premier contrôle) et autorisation d'instance (dépend de l'état de l'instance, impossible pour CREATE et actions statiques), entités maître/dépendantes lues dans l'aide SAP ; contrôle de service S_SERVICE côté front-end/back-end et /IWFND/V4_ADMIN : conservés, non confirmés
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Une application basée sur le modèle de programmation RAP (souvent publiée en OData V4) échoue sur une action (créer, modifier, une action métier) alors que l’affichage fonctionne. Cette fiche donne une grille de lecture ; les détails de syntaxe sont à vérifier dans la documentation ABAP de votre release.

## Diagnostic rapide

- Lecture : contrôlée par le contrôle d’accès de la CDS view ([[s4-cds-dcl]]).
- Écriture et actions : contrôlées par l’implémentation du comportement (autorisation globale ou par instance déclarée dans la définition de comportement).
- Lancement du service : contrôles de service (S_SERVICE) côté front-end et back-end.

## Procédure pas à pas

1. Précisez l’opération qui échoue : lecture, création, modification, suppression ou action nommée.
2. Faites reproduire avec une trace (`STAUTHTRACE`) sur le back-end, filtrée sur l’utilisateur.
3. Repérez le contrôle en échec (RC 4 ou 12) : objet, champs, valeurs demandées.
4. Si l’objet est un objet standard SAP, ajoutez les valeurs manquantes au rôle ; s’il s’agit d’un objet client, voyez avec le développeur.
5. Vérifiez la publication du service (`/IWFND/V4_ADMIN` pour OData V4) et l’alias système.
6. Régénérez et retestez avec un utilisateur de test, aussi en négatif (une valeur d’organisation interdite).

## Pièges fréquents

- Tester seulement l’affichage et valider le rôle : les actions échouent en production.
- Supposer qu’un objet standard est contrôlé partout de la même façon : l’implémentation décide quels champs sont contrôlés.
- Confondre message d’erreur du front-end (générique) et contrôle réel du back-end ; lisez la trace.
- Donner `*` sur les activités pour « débloquer » une action.

## Vérification

- Chaque opération du scénario (lecture, création, modification, action) réussit avec le rôle.
- Un utilisateur d’une autre organisation est refusé pour les opérations d’écriture.
- La trace ne montre plus d’échec pour le rôle testé.

## Fiches liées

[[s4-cds-dcl]] · [[trace]] · [[app-fails]]
