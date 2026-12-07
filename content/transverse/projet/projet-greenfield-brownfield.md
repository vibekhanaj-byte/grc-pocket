---
id: projet-greenfield-brownfield
type: procedure
lang: fr
modes: [roles, securite, grc]
domaine: projet
titre: "Sécurité d’un projet S/4 : greenfield ou brownfield"
resume: Ce qui change pour les rôles, les utilisateurs et GRC selon que l’on repart de zéro ou que l’on convertit l’existant.
mots_cles: [greenfield, brownfield, conversion, projet, cadrage, hypercare, rôles, migration, bascule]
niveau: intermediaire
releases: [ECC, S/4 on-prem, RISE]
tcodes: [SU25, PFCG, SUIM]
objets: []
tables: []
liens_internes: [su25-conversion, fiori-first-redesign, ws-role-design, ws-uat]
sources: []
confiance: a-verifier
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Au cadrage d’un projet S/4HANA, pour poser les bonnes hypothèses de charge et de périmètre sécurité. Cette fiche est une méthode de travail ; les durées dépendent de votre contexte.

## Diagnostic rapide

| Sujet | Greenfield | Brownfield (conversion) |
|---|---|---|
| Rôles | Conception neuve, Fiori-first | Reprise et nettoyage de l’existant |
| Utilisateurs | Migrés ou recréés | Conservés |
| SU24 | À construire proprement | À réconcilier avec `SU25` |
| Risque principal | Retard de conception | Dette de rôles importée |

## Procédure pas à pas

1. Cadrage : décidez de l’approche (greenfield, brownfield ou mixte) et de l’unité de conception des rôles.
2. Inventaire : rôles existants, utilisateurs, transactions utilisées, interfaces et utilisateurs techniques.
3. Conception : ateliers par processus ([[ws-role-design]]), cible de rôles, principes de SoD.
4. Réalisation : construction des rôles, nettoyage `SU24`, activités `SU25` en conversion ([[su25-conversion]]).
5. Tests : recette utilisateur positive et négative ([[ws-uat]]), tests SoD, tests d’interfaces.
6. Bascule : transports, comparaison des utilisateurs, accès d’urgence pour la bascule, plan de retour arrière.
7. Hypercare : file de tickets dédiée, traces actives, point quotidien, puis retour à la gestion normale.

## Pièges fréquents

- Sous-estimer la conception des rôles : elle conditionne tout le reste.
- Découvrir les utilisateurs techniques et interfaces tardivement.
- Ne pas prévoir d’accès d’urgence pour la bascule : les rôles de support deviennent trop larges ensuite.
- Fermer l’hypercare sans retirer les droits temporaires.

## Vérification

- Un plan de rôles et un calendrier de recette sont approuvés.
- La matrice métiers/rôles est signée avant la bascule.
- Les droits temporaires de projet sont retirés à la fin de l’hypercare.

## Fiches liées

[[su25-conversion]] · [[fiori-first-redesign]] · [[ws-role-design]] · [[ws-uat]]
