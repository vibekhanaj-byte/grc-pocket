---
id: secu-sensitive-tables
lang: fr
modes: [securite, roles]
domaine: donnees
titre: "Tables sensibles : qui peut les lire ou les modifier"
resume: "Limiter l’accès direct aux tables par S_TABU_DIS et S_TABU_NAM, et repérer les exceptions."
mots_cles: ["s_tabu_dis", "s_tabu_nam", "se16n", "groupe d’autorisation", "tddat", "table sensible"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: [SE16N, SE54, SUIM]
objets: [S_TABU_DIS, S_TABU_NAM]
tables: [TDDAT, USR02]
liens_internes: [table-access, critical]
sources:
  - https://learning.sap.com/courses/exploring-the-authorization-concept-for-sap-s-4hana-and-sap-business-suite/maintaining-access-control-and-user-administration
confiance: recherche
# À confirmer: rôle de S_TABU_DIS (groupe d'autorisation, champs DICBERCLS/ACTVT) et de S_TABU_NAM (nom de table), table TDDAT : confirmés par résumé de recherche surtout issu de SAP Community ; page SAP Learning non lue en entier ; numéro de note de S_TABU_NAM non retenu
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Pour vérifier qui lit ou modifie des tables à fort enjeu (données personnelles, financières, comptes). Cette fiche s’appuie sur des pratiques et sur la documentation générale SAP ; aucune source officielle n’a encore été consultée pour la version actuelle.

## Diagnostic rapide

- `S_TABU_DIS` autorise par groupe d’autorisation de table (champ `DICBERCLS`) ; `S_TABU_NAM` par nom de table.
- Le groupe d’une table se lit dans `TDDAT`.
- Le droit de modification (activité 02) en production est un risque majeur.

## Procédure pas à pas

1. Dressez la liste des tables sensibles avec les propriétaires de données.
2. Pour chacune, relevez le groupe d’autorisation dans `TDDAT`.
3. Avec `SUIM`, cherchez les rôles avec `S_TABU_DIS` sur ces groupes ; notez activités 02.
4. Cherchez aussi `S_TABU_NAM` pour les tables nommées.
5. Retirez ou restreignez les accès non justifiés, en passant par le processus de rôles.
6. Remplacez l’accès table par un rapport métier quand c’est possible.
7. Archivez le résultat avant/après.

## Pièges fréquents

- Ne regarder que les groupes : `S_TABU_NAM` accorde par nom.
- Oublier les tables sans groupe affecté (groupe par défaut).
- Laisser `SE16N` avec modification en production.
- Exporter le contenu des tables sans nécessité.

## Vérification

- Aucun accès en modification direct à ces tables en production.
- Les accès en lecture sont justifiés par rôle.
- La liste des tables sensibles est datée.

## Fiches liées

[[table-access]] · [[critical]]
