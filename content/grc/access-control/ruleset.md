---
id: ruleset
type: procedure
lang: fr
modes: [grc]
domaine: access-control
titre: "Bases du jeu de règles : risque, fonction, action, permission"
resume: "Comment sont construites les règles de séparation des tâches."
mots_cles: ["jeu de règles", "fonction", "risque", "action critique", "permission critique", "génération des règles"]
niveau: intermediaire
releases: [GRC 12.0]
tcodes: [NWBC, SPRO]
objets: []
tables: []
liens_internes: [ara-run, mitigation, grc-overview]
sources:
  - https://learning.sap.com/courses/exploring-the-fundamentals-of-sap-system-security/describing-sap-access-control_d8e2aac1-e2ff-4d2e-ae86-d06fcfaa1f85
confiance: recherche
# À confirmer: jeux de règles livrés, catalogue de fonctions par processus métier (actions et permissions), classement en risque de séparation des tâches, d'action critique ou de permission critique lus dans le cours SAP Learning ; nombre de fonctions par risque (2 à 5), niveaux Critique/Élevé/Moyen/Faible, génération des règles, règles organisationnelles et transactions Z à ajouter : conservés, non confirmés
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Quand vous devez comprendre, ajuster ou expliquer les règles qui servent de base à l’analyse de risques.

## Diagnostic rapide

- SAP Access Control livre des catalogues de risques (jeux de règles) pour les solutions SAP standard et d’autres éditeurs ; l’implémentation consiste à évaluer les définitions SAP puis à les adapter (cours SAP Learning).
- Les risques sont organisés par processus métier et classés : séparation des tâches, action critique ou permission critique.
- Une fonction regroupe les actions (transactions) et permissions qui accomplissent une activité métier, par exemple « traiter les factures fournisseurs ».
- Un risque de séparation des tâches combine 2 à 5 fonctions en conflit (à confirmer) ; niveaux Critique, Élevé, Moyen, Faible (à confirmer).

## Procédure pas à pas

1. Évaluez les définitions du jeu de règles SAP livré par rapport à votre environnement.
2. Complétez les fonctions avec vos transactions personnalisées, sinon elles échappent à l’analyse.
3. Ajustez les risques : niveau, fonctions en conflit, règles organisationnelles pour limiter un risque aux conflits entre organisations (à confirmer).
4. Générez les règles après chaque modification de fonctions ou de risques (SPRO ou configuration des règles dans l’interface GRC, à confirmer).
5. Relancez une analyse de contrôle sur un utilisateur de test (TEST_USER01).
6. Documentez et faites approuver les changements de règles.

## Pièges fréquents

- Modifier des fonctions sans générer les règles : l’analyse utilise d’anciennes règles.
- Oublier les transactions Z dans les fonctions.
- Appliquer un jeu de règles trop générique sans le comparer à vos processus.
- Changer les niveaux de risque sans validation de la gouvernance.

## Vérification

- Un utilisateur de test avec un conflit connu est bien détecté.
- Les changements de règles sont approuvés et datés.
- Les règles ont été regénérées après la dernière modification.

## Fiches liées

[[ara-run]] · [[mitigation]] · [[grc-overview]]
