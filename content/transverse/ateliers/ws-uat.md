---
id: ws-uat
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

| Étape | Test | Résultat attendu |
| --- | --- | --- |
| 1 | Se connecter avec un utilisateur de test qui n’a que le rôle | Le menu ou le lanceur affiche les applications attendues |
| 2 | Exécuter chaque tâche principale dans l’unité organisationnelle autorisée | Fonctionne, sans erreur `SU53` |
| 3 | Même tâche dans une autre unité organisationnelle | Refusée (test négatif) |
| 4 | Tenter une modification dans une application de consultation | Refusée |
| 5 | Tenter une tâche conflictuelle (côté B de la séparation des tâches) | Refusée |
| 6 | Applications Fiori sur téléphone ou tablette si dans le périmètre | Tuiles visibles, applications chargées |

Conservez les preuves (captures, `SU53`) ; le testeur métier signe la recette.
