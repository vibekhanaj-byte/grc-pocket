---
id: secu-password-policy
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
sources: []
confiance: a-verifier
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Pour cadrer ou auditer les règles de mot de passe d’un système AS ABAP, et répondre à la question « quel est le paramètre qui fait cela ? ». Les paramètres cités sont ceux de la fiche de référence ; les valeurs recommandées dépendent de votre politique de sécurité.

## Diagnostic rapide

| Besoin | Paramètre |
|---|---|
| Longueur minimale | `login/min_password_lng` |
| Verrouillage après échecs | `login/fails_to_user_lock` |
| Déverrouillage automatique à minuit | `login/failed_user_auto_unlock` |
| Durée de validité | `login/password_expiration_time` |
| Connexions parallèles | `login/disable_multi_gui_login` |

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
