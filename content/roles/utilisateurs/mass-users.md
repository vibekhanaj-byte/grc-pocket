---
id: mass-users
type: procedure
lang: fr
modes: [roles]
domaine: utilisateurs
titre: "Modification de masse : verrouiller, affecter ou retirer des rôles"
resume: "SU10, et quand préférer GRC."
mots_cles: ["SU10", "masse", "verrouiller", "affecter des rôles", "départ", "GRC"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: [SU10, PFCG, PFUD]
objets: []
tables: []
liens_internes: [locked, compare-users, mass-maint]
sources:
  - https://help.sap.com/saphelp_snc70/helpdata/en/59/333a5224ecb810e10000000a44176d/content.htm
confiance: recherche
# À confirmer: SU10 : application de la plupart des modifications SU01 à plusieurs utilisateurs, verrouillage/déverrouillage possible seulement si le système l'autorise (CUA : système central) : confirmés par résumé de recherche, page non lue ; affectation par PFCG + PFUD, demande d'accès groupée GRC et procédure de départ : conservées, non confirmées
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Quand vous devez verrouiller, affecter ou retirer des rôles pour plusieurs utilisateurs en une fois, par exemple lors d’une réorganisation ou d’une série de départs.

## Diagnostic rapide

- `SU10` applique à plusieurs utilisateurs la plupart des modifications possibles dans `SU01` (aide SAP, résumé de recherche).
- Le verrouillage ou déverrouillage n’est réalisé que si le système le permet ; avec CUA, souvent seulement depuis le système central.
- Côté rôle, l’affectation de masse passe par l’onglet Utilisateur de `PFCG` avec une liste, puis la comparaison `PFUD`.
- Avec GRC, une demande d’accès groupée ou à modèle conserve les approbations et la journalisation de séparation des tâches (à confirmer).

## Procédure pas à pas

1. Constituez la liste d’utilisateurs (par liste ou par données d’adresse) et faites-la valider.
2. Dans `SU10`, sélectionnez les utilisateurs et l’opération (rôles, verrou, validité).
3. Exécutez d’abord sur un petit échantillon de test (TEST_USER01).
4. Pour les départs : verrouillez, fixez la date « Valide jusqu’au », retirez les rôles selon votre politique et conservez l’utilisateur pour l’historique d’audit.
5. Si vous passez par `PFCG`, lancez ensuite la comparaison (`PFUD`).
6. Conservez la liste et le résultat comme preuve.

## Pièges fréquents

- Modifier en masse hors du processus d’approbation GRC : la traçabilité disparaît.
- Supprimer au lieu de verrouiller : l’historique d’audit est perdu.
- Oublier la comparaison après une affectation par `PFCG`.
- Ne pas tester d’abord sur un échantillon.

## Vérification

- Le nombre d’utilisateurs traités correspond à la liste validée.
- Un échantillon montre les rôles ou verrous attendus dans `SU01`.
- La preuve (liste, date, auteur) est archivée.

## Fiches liées

[[locked]] · [[compare-users]] · [[mass-maint]]
