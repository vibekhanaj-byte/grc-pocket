---
id: secu-password-policy
type: procedure
lang: fr
modes: [securite]
domaine: authentification
titre: "Politique de mot de passe et paramètres login/*"
resume: Les paramètres de profil qui gouvernent la longueur, l’expiration, le verrouillage et les connexions multiples.
mots_cles: [login, mot de passe, min_password_lng, fails_to_user_lock, password_expiration_time, disable_multi_gui_login, rz11, usr40]
niveau: intermediaire
releases: [S/4 on-prem, RISE, ECC]
tcodes: [RZ11, SU01, SM04]
objets: []
tables: [USR02, USR40]
liens_internes: [ref-params, locked, secu-standard-users]
sources:
  - https://help.sap.com/docs/SAP_NETWEAVER_750/f7dd32926c1c4fcf889a4303d833a22b/4ac3f18f8c352470e10000000a42189c.html
confiance: recherche
# À confirmer: noms, effets et valeurs par défaut des cinq paramètres lus dans l'aide NetWeaver 7.50 (défauts variables selon la release ; l'aide indique aussi des stratégies de sécurité par utilisateur qui remplacent ces paramètres) ; table USR40 (mots de passe interdits), modification via RZ11 retombant à la valeur du profil au redémarrage et complexité multi-paramètres : conservés, non confirmés
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Pour cadrer ou auditer les règles de mot de passe d’un système AS ABAP, et répondre à la question « quel est le paramètre qui fait cela ? ». Les paramètres cités sont ceux de la fiche de référence ; les valeurs recommandées dépendent de votre politique de sécurité.

## Diagnostic rapide

| Besoin | Paramètre |
|---|---|
| Longueur minimale | `login/min_password_lng` (défaut 6, valeurs 3 à 40 dans l’aide NetWeaver 7.50) |
| Verrouillage après échecs | `login/fails_to_user_lock` (défaut 5, valeurs 1 à 99 ; l’aide SU01 de l’autre release mentionne douze échecs) |
| Déverrouillage automatique à minuit | `login/failed_user_auto_unlock` (défaut 0 : verrou illimité ; 1 : levé à minuit) |
| Durée de validité | `login/password_expiration_time` (jours ; défaut 0, valeurs 0 à 1000) |
| Connexions parallèles | `login/disable_multi_gui_login` (défaut 0 ; 1 bloque les connexions multiples dans le même mandant) |

## Procédure pas à pas

1. Récupérez votre politique de sécurité (longueur, complexité, durée, tentatives).
2. Lisez chaque valeur actuelle avec `RZ11` (affichage) et notez-la.
3. Comparez avec la politique, paramètre par paramètre ; consignez les écarts.
4. Planifiez la modification dans le profil d’instance via votre processus de changement (jamais en direct en production).
5. Préparez un message aux utilisateurs si une règle devient plus stricte (longueur, expiration).
6. Contrôlez la liste des mots de passe interdits (table `USR40`) et mettez-la à jour.
7. Après changement, testez un compte de test (changement de mot de passe, verrouillage).

## Pièges fréquents

- Modifier un paramètre dynamique avec `RZ11` : il retombe à sa valeur de profil au redémarrage.
- Régler l’expiration pour les utilisateurs techniques : un compte système peut bloquer des interfaces (voir [[user-types]]).
- Supposer qu’un seul paramètre suffit : la complexité dépend de plusieurs réglages.
- Une exception « temporaire » jamais retirée.

## Vérification

- Les valeurs en `RZ11` correspondent à la politique après redémarrage.
- Un compte de test échoue avec un mot de passe trop court et se verrouille au seuil prévu.
- Les exceptions sont listées avec propriétaire et date de fin.

## Fiches liées

[[ref-params]] · [[locked]] · [[secu-standard-users]]
