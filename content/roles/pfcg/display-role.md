---
id: display-role
type: methode
lang: fr
modes: [roles]
domaine: pfcg
titre: "Construire un vrai rôle en consultation seule"
resume: "Un rôle « consultation » qui l’est vraiment."
mots_cles: ["consultation", "display", "ACTVT 03", "lecture seule", "rôle display"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: [PFCG, SE16N, SM30, SU24, STAUTHTRACE]
objets: [S_TCODE, S_TABU_DIS]
tables: []
liens_internes: [pfcg-single, role-design-principles, table-access]
sources:
  - https://help.sap.com/docs/ABAP_PLATFORM_NEW/ad77b44570314f6d8c3a8a807273084c/5cdeaa77d3d411d3970a0000e82de14a.html
confiance: a-verifier
# À confirmer: pratique de conception issue de la version précédente (activités 03/08, transactions de consultation pouvant permettre une modification) : aucune page publique lue ne la confirme ni ne la contredit ; exemples de transactions FB03, ME23N, VA03 à confirmer
last_reviewed: '2026-12-07'
---

## Objectif

Livrer à des auditeurs, des contrôleurs ou une équipe support un rôle « consultation seule » qui ne permet réellement aucune modification.

## Préparation

- La liste des transactions ou applications de consultation à ouvrir (par exemple FB03, ME23N, VA03).
- Un utilisateur de test (par exemple TEST_USER01) qui ne porte que ce rôle.
- L’accès à l’analyse de séparation des tâches et des accès critiques.

## Déroulé minuté

1. **10 min** : ne mettre au menu que des transactions de consultation.
2. **15 min** : fixer `ACTVT` à 03 (et 08 si besoin) et retirer 01, 02 et 06 partout dans l’arbre des autorisations.
3. **15 min** : chercher les transactions « consultation » qui permettent aussi de modifier (`SE16N`, `SM30`, certains rapports) et contrôler les objets associés comme `S_TABU_DIS`.
4. **10 min** : contrôler les objets sans champ `ACTVT` (`S_TCODE` seul autorise le démarrage ; d’autres contrôles dépendent d’autres champs).
5. **15 min** : tester avec l’utilisateur de test en tentant volontairement une modification, avec une trace `STAUTHTRACE`.
6. **10 min** : lancer l’analyse de séparation des tâches : le résultat doit être propre.

## Livrables

- Le rôle de consultation, avec un propriétaire nommé.
- La preuve du test négatif (tentative de modification refusée).
- Le résultat de l’analyse d’accès critiques.

## Pièges

- Laisser 02 ou 06 dans un objet « parce que ça n’a pas d’effet ».
- Oublier l’accès table : un droit de modification via `S_TABU_DIS` contourne l’intention du rôle.
- Se fier au nom du rôle sans relire les valeurs : un rôle étiqueté « display » qui contient 01, 02 ou 06 est le défaut le plus fréquent.
- Ne pas tester la tentative de modification.

Bonne pratique de conception : aucune page SAP publique ne la prescrit, elle est à valider avec votre gouvernance. Voir aussi [[pfcg-single]], [[role-design-principles]] et [[table-access]].
