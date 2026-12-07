---
id: table-access
type: procedure
lang: fr
modes: [roles]
domaine: fondamentaux
titre: "Donner l’accès à une table sans ouvrir toute la base"
resume: "Choisir entre S_TABU_NAM et S_TABU_DIS, et éviter la modification."
mots_cles: ["accès aux tables", "S_TABU_DIS", "S_TABU_NAM", "groupe d'autorisation", "SE16N", "TDDAT"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: [SE54, SE16N]
objets: [S_TABU_NAM, S_TABU_DIS]
tables: [TDDAT, USR02]
liens_internes: [display-role, critical, ref-tables]
sources:
  - https://help.sap.com/docs/ABAP_PLATFORM_NEW/c6e6d078ab99452db94ed7b3b7bbcccf/4ca0ac7a68243b9ee10000000a42189b.html?locale=en-US
  - https://learning.sap.com/courses/exploring-the-authorization-concept-for-sap-s-4hana-and-sap-business-suite/maintaining-access-control-and-user-administration
confiance: recherche
# À confirmer: contrôle par groupe d'autorisation (S_TABU_DIS), repli sur le nom de la table (S_TABU_NAM), S_TABU_CLI pour les tables indépendantes du mandant, S_TABU_LIN, affectation du groupe par SE11/SE54 lus dans l'aide SAP ; table TDDAT, mode édition &SAP_EDIT de SE16N et sensibilité des tables RH/USR02 : conservés, non confirmés
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Quand un utilisateur métier ou un auditeur demande à consulter une table précise, et que vous devez choisir le niveau de droit le plus étroit.

## Diagnostic rapide

- L’accès direct au contenu des tables (`SE16`, `SM30`, `SE16N`) est contrôlé par le groupe d’autorisation de la table, objet `S_TABU_DIS` (aide SAP).
- À défaut d’autorisation sur le groupe, le système contrôle le nom de la table ou de la vue avec `S_TABU_NAM`.
- Pour modifier une table indépendante du mandant, `S_TABU_CLI` est aussi contrôlé ; `S_TABU_LIN` s’applique si des contrôles par ligne sont configurés.
- Le groupe d’autorisation d’une table s’affecte avec `SE11` ou `SE54` ; la table `TDDAT` le mémorise (à confirmer).

## Procédure pas à pas

1. Proposez d’abord un rapport ou une transaction de paramètres plutôt que `SE16` brut pour les utilisateurs métier.
2. Si l’affichage de table se justifie, trouvez le groupe d’autorisation de la table (`SE54`, table `TDDAT`).
3. Préférez `S_TABU_NAM` (ACTVT 03, TABLE = nom exact) : précis au niveau de la table.
4. Sinon, accordez `S_TABU_DIS` (ACTVT 03, DICBERCLS = groupe) : plus large, il ouvre toutes les tables du groupe.
5. Contrôlez le mode édition de `SE16N` (`&SAP_EDIT`) séparément et n’accordez jamais de droit de modification en production.
6. Testez avec un utilisateur de test (TEST_USER01) et conservez la trace de l’accès accordé.

## Pièges fréquents

- Accorder `S_TABU_DIS` pour une seule table : on ouvre en réalité tout un groupe.
- Donner l’activité 02 « pour dépanner » en production.
- Oublier que l’affichage de tables RH, de hachages de mots de passe (`USR02`) ou de données financières est lui-même un constat de protection des données.
- Écrire un programme maison qui lit les tables sans `VIEW_AUTHORITY_CHECK` : aucun contrôle implicite.

## Vérification

- Aucun rôle de consultation ne contient `S_TABU_DIS` avec ACTVT 02.
- Les accès table ont un motif et un propriétaire.
- L’utilisateur de test ne voit que les tables prévues.

## Fiches liées

[[display-role]] · [[critical]] · [[ref-tables]]
