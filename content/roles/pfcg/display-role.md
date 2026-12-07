---
id: display-role
type: procedure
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

## Quand utiliser cette fiche

Quand vous devez livrer un rôle « consultation seule » à des auditeurs, des contrôleurs ou une équipe support, sans risque de modification.

## Diagnostic rapide

- Un rôle de consultation ne doit contenir que l’activité 03 (afficher), et 08 (afficher les documents de modification) si nécessaire.
- Certaines transactions de consultation permettent aussi de modifier selon l’autorisation d’objets complémentaires (par exemple `SE16N`, `SM30`).
- Certains objets n’ont pas de champ `ACTVT` : `S_TCODE` seul autorise le démarrage, d’autres contrôles dépendent d’autres champs.
- Un rôle étiqueté « display » mais contenant 01, 02 ou 06 est le défaut le plus fréquent.

## Procédure pas à pas

1. Ne mettez au menu que des transactions de consultation (par exemple FB03, ME23N, VA03).
2. Dans l’arbre des autorisations, fixez `ACTVT` à 03 (et 08 si besoin) et retirez 01, 02 et 06 partout.
3. Cherchez les transactions « consultation » qui permettent de modifier (`SE16N`, `SM30`, certains rapports) et vérifiez les objets associés comme `S_TABU_DIS`.
4. Contrôlez les objets sans champ `ACTVT` et leurs champs propres.
5. Testez avec un utilisateur de test (par exemple TEST_USER01) en tentant volontairement une modification, avec une trace `STAUTHTRACE`.
6. Lancez l’analyse de séparation des tâches et des accès critiques : le résultat doit être propre.

## Pièges fréquents

- Laisser 02 ou 06 dans un objet « parce que ça n’a pas d’effet ».
- Oublier l’accès table : un droit de modification via `S_TABU_DIS` contourne l’intention du rôle.
- Se fier au nom du rôle sans relire les valeurs.
- Ne pas tester la tentative de modification.

## Vérification

- Aucune activité autre que 03 et 08 dans le rôle.
- La tentative de modification de l’utilisateur de test échoue.
- L’analyse d’accès critiques ne remonte rien.

## Fiches liées

[[pfcg-single]] · [[role-design-principles]] · [[table-access]]
