---
id: locked
type: procedure
lang: fr
modes: [roles]
domaine: utilisateurs
titre: "Utilisateur verrouillé et réinitialisation de mot de passe"
resume: "Déverrouiller sans risque et connaître la cause du verrou."
mots_cles: ["verrou", "déverrouiller", "mot de passe", "SU01", "USR02", "UFLAG", "CUA"]
niveau: debutant
releases: [S/4 on-prem, RISE]
tcodes: [SU01]
objets: []
tables: [USR02]
liens_internes: [mass-users, user-types, missing-auth]
sources:
  - https://help.sap.com/docs/ABAP_PLATFORM_NEW/e815bb97839a4d83be6c4fca48ee5777/4cb5f7ac9cb33c94e10000000a42189c.html
confiance: recherche
# À confirmer: verrouiller/déverrouiller, effet à la prochaine connexion, verrou automatique après douze échecs libéré à minuit, verrou explicite persistant et Changer le mot de passe lus dans l'aide SAP ; valeurs UFLAG (0, 32, 64, 128), paramètre login/fails_to_user_lock, validité de l'onglet Données de connexion et travail dans le système central CUA : conservés, non confirmés par la page lue
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Quand un utilisateur (par exemple TEST_USER01) ne peut plus se connecter : verrou administrateur, trop d’échecs, validité dépassée ou verrou global.

## Diagnostic rapide

- Selon l’aide SU01 lue, le système verrouille l’utilisateur après douze tentatives de connexion échouées par défaut, et ce verrou automatique est levé à minuit. L’aide NetWeaver 7.50 sur les paramètres donne d’autres valeurs par défaut (`login/fails_to_user_lock` = 5, `login/failed_user_auto_unlock` = 0) : les valeurs dépendent de la release, lisez-les avec `RZ11`.
- Un verrou posé explicitement par un administrateur reste en vigueur jusqu’à ce que vous l’enlevez.
- Le verrouillage ou déverrouillage ne prend effet qu’à la prochaine connexion de l’utilisateur.
- Une date « Valide jusqu’au » dépassée ressemble à un verrou pour l’utilisateur.

## Procédure pas à pas

1. Dans `SU01`, saisissez l’utilisateur et choisissez Verrouiller/Déverrouiller : le dialogue indique la raison (échecs, verrou administrateur, verrou global CUA).
2. Vérifiez dans l’onglet Données de connexion les dates de validité.
3. Pour le mot de passe, choisissez Changer le mot de passe : le nouveau mot de passe doit respecter les règles de mot de passe.
4. Communiquez le mot de passe initial par un canal sûr ; l’utilisateur doit le changer à la première connexion (à confirmer pour votre paramétrage).
5. Avec CUA, faites l’opération dans le système central, sinon le changement sera écrasé (à confirmer).
6. Notez l’opération dans le ticket de support.

## Pièges fréquents

- Déverrouiller sans comprendre la cause : une attaque par force brute continue.
- Oublier que la validité dépassée n’est pas un verrou.
- Travailler dans un système fils CUA : le changement est écrasé.
- Communiquer le mot de passe initial par un canal non sûr.

## Vérification

- L’utilisateur peut se connecter et doit changer son mot de passe.
- Le motif du verrou est documenté dans le ticket.
- Aucun autre compte n’a été déverrouillé par erreur.

| USR02-UFLAG | Sens |
| --- | --- |
| 0 | Non verrouillé |
| 32 | Verrouillé globalement par l’administrateur CUA |
| 64 | Verrouillé localement par un administrateur |
| 128 | Verrouillé : trop de connexions incorrectes |

> [!NOTE]
> Les valeurs peuvent se combiner (192 = 64 + 128). Seuil de verrouillage : paramètre `login/fails_to_user_lock`. Valeurs et paramètre conservés de la version précédente (à confirmer).

## Fiches liées

[[mass-users]] · [[user-types]] · [[missing-auth]]
