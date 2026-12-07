---
id: ws-uat
type: methode
lang: fr
modes: [roles, grc]
domaine: ateliers
titre: "Script de recette utilisateur d’un rôle (UAT)"
resume: "Tests positifs et négatifs."
mots_cles: ["recette", "UAT", "test négatif", "SU53", "rôle"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: []
objets: []
tables: []
liens_internes: [pfcg-single, ws-sod, missing-auth]
sources: []
confiance: a-verifier
# À confirmer: contenu de méthode (aucune affirmation technique SAP) : pas de source SAP applicable
last_reviewed: '2026-12-07'
---

## Objectif

Prouver, avant la mise en production d’un rôle, que l’utilisateur de test peut faire ce qu’il doit faire, et seulement cela.

## Préparation

- Utilisateur de test qui n’a que le rôle à recetter (ex. TEST_USER01).
- Scénarios par tâche principale, avec l’unité organisationnelle autorisée et une autre pour le test négatif.
- Un testeur métier désigné pour signer la recette.

## Déroulé minuté

1. **10 min** : connexion avec l’utilisateur de test ; le menu ou le lanceur affiche les applications attendues.
2. **30 min** : exécuter chaque tâche principale dans l’unité organisationnelle autorisée : doit fonctionner, sans erreur `SU53`.
3. **10 min** : même tâche dans une autre unité organisationnelle : doit être refusée (test négatif).
4. **10 min** : tenter une modification dans une application de consultation : doit être refusée.
5. **10 min** : tenter une tâche conflictuelle (côté B de la séparation des tâches) : doit être refusée.
6. **10 min** : applications Fiori sur téléphone ou tablette si dans le périmètre : tuiles visibles, applications chargées.

## Livrables

- Tableau des tests avec résultat attendu et obtenu.
- Preuves : captures et `SU53` pour chaque refus.
- Signature de la recette par le testeur métier.

## Pièges

- Ne tester que le cas qui doit marcher : sans test négatif, un rôle trop large passe la recette.
- Tester avec un utilisateur qui porte d’autres rôles : le résultat ne prouve rien sur le rôle visé.
- Oublier de conserver les preuves : l’audit les demandera.
- Recetter avec des droits développeur ou `SAP_ALL`.
