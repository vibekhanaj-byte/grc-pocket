---
id: fiori-first-redesign
type: procedure
lang: fr
modes: [roles]
domaine: roles-standard
titre: Refonte des rôles « Fiori-first » (méthode)
resume: Repartir des tâches et des catalogues métier plutôt que des anciennes transactions, sans perdre le contrôle des autorisations.
mots_cles: [fiori-first, refonte, méthode, catalogue métier, tâche, brownfield, greenfield, rôle]
niveau: avance
releases: [S/4 on-prem, RISE]
tcodes: [PFCG, SU24, STUSERTRACE]
objets: [S_SERVICE]
tables: []
liens_internes: [sap-br-roles, role-from-usage, role-design-principles, projet-greenfield-brownfield]
sources: []
confiance: a-verifier
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Au cadrage de la conception des rôles d’un projet S/4HANA, pour décider s’il faut migrer les rôles ECC ou repartir des catalogues métier. Il s’agit d’une méthode de travail, pas d’une prescription SAP.

## Diagnostic rapide

- Rôles ECC très larges, nombreux objets « manuels », menus pleins de transactions obsolètes.
- Les utilisateurs travailleront surtout dans Fiori : l’unité de conception devient la tâche (catalogue métier), pas la transaction.

## Procédure pas à pas

1. Inventoriez les postes et les tâches avec le métier (voir [[ws-role-design]]).
2. Pour chaque tâche, trouvez l’application Fiori et son catalogue métier dans la bibliothèque des applications.
3. Construisez des rôles à la tâche (un catalogue = un petit rôle simple), puis des rôles composites par poste.
4. Alimentez `SU24` avant de construire : les objets proposés pour chaque application doivent être justes.
5. Comparez avec l’usage réel ([[role-from-usage]]) pour retirer ce que personne n’utilise.
6. Déroulez une analyse de risques sur les composites avant la recette.
7. Planifiez la recette utilisateur avec des scénarios positifs et négatifs ([[ws-uat]]).

> [!S4]
> Une application Fiori n’appelle pas forcément les mêmes objets que l’ancienne transaction : la trace sur l’application fait foi.

## Pièges fréquents

- Convertir les rôles ECC un à un : on importe les écarts de conception du passé.
- Oublier le back-end : un rôle front-end seul laisse les tuiles visibles mais les applications en erreur.
- Négliger les transactions SAP GUI restantes (tuiles GUI for HTML) qui exigent encore `S_TCODE`.
- Sous-estimer la charge de nettoyage de `SU24`.

## Vérification

- Chaque tâche validée par le métier est couverte par un catalogue et un rôle.
- Le nombre d’objets manuels par rôle est faible et justifié.
- Les rôles ont passé UAT et analyse SoD.

## Fiches liées

[[sap-br-roles]] · [[role-from-usage]] · [[role-design-principles]] · [[projet-greenfield-brownfield]]
