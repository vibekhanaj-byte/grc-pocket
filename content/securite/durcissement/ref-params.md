---
id: ref-params
type: reference
lang: fr
modes: [securite, roles]
domaine: durcissement
titre: "Paramètres de profil de sécurité courants"
resume: "Les paramètres à connaître, avec leur effet."
mots_cles: ["paramètres de profil", "login/", "auth/", "RZ11", "mot de passe", "verrouillage"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: [RZ11]
objets: [S_RFC, S_TCODE]
tables: []
liens_internes: [secu-password-policy, secu-audit-log-setup]
sources:
  - https://help.sap.com/docs/SAP_NETWEAVER_750/f7dd32926c1c4fcf889a4303d833a22b/4ac3f18f8c352470e10000000a42189c.html
  - https://help.sap.com/docs/ABAP_PLATFORM_NEW/c6e6d078ab99452db94ed7b3b7bbcccf/4ca0ac7a68243b9ee10000000a42189b.html?locale=en-US
confiance: a-verifier
# À confirmer: paramètres login/min_password_lng, login/fails_to_user_lock, login/failed_user_auto_unlock, login/password_expiration_time, login/disable_multi_gui_login, login/fails_to_session_end, login/no_automatic_user_sapstar et auth/rfc_authority_check : noms et effets lus dans l'aide SAP NetWeaver 7.50 (valeurs par défaut variables selon la release) ; auth/no_check_in_some_cases (résumé de recherche), auth/object_disabling_active, auth/check/calltransaction, rdisp/gui_auto_logout et rsau/enable : conservés, non confirmés par une page lue
last_reviewed: '2026-12-07'
---

Les valeurs par défaut ci-dessous viennent de l’aide SAP NetWeaver 7.50 ; elles varient selon la release, vérifiez-les avec `RZ11` dans votre système.

| Paramètre | Effet | Défaut (aide 7.50) |
| --- | --- | --- |
| `login/min_password_lng` | Longueur minimale du mot de passe | 6 (valeurs 3 à 40) |
| `login/fails_to_user_lock` | Échecs de connexion avant verrouillage | 5 (valeurs 1 à 99) |
| `login/fails_to_session_end` | Échecs avant fermeture de la session ; à régler sous la valeur de verrouillage | 3 |
| `login/failed_user_auto_unlock` | Déverrouillage automatique à minuit (0 = non) | 0 |
| `login/password_expiration_time` | Jours avant changement de mot de passe | 0 (valeurs 0 à 1000) |
| `login/disable_multi_gui_login` | Bloquer les connexions parallèles | 0 |
| `login/no_automatic_user_sapstar` | Contrôle l’utilisateur d’urgence `SAP*` | 1 |
| `auth/rfc_authority_check` | Contrôles `S_RFC` activés ou non | selon release |
| `auth/no_check_in_some_cases` | Active les indicateurs de contrôle SU24 | à confirmer |
| `auth/object_disabling_active` | Autorise la désactivation globale d’objets (`AUTH_SWITCH_OBJECTS`) | à confirmer |
| `auth/check/calltransaction` | Contrôle `S_TCODE` sur `CALL TRANSACTION` | à confirmer |
| `rdisp/gui_auto_logout` | Délai d’inactivité d’une session | à confirmer |
| `rsau/enable` | Journal d’audit de sécurité actif | à confirmer |

> [!NOTE]
> Des stratégies de sécurité propres à chaque utilisateur peuvent remplacer ces paramètres : ils ne s’appliquent alors qu’aux utilisateurs sans stratégie affectée (d’après un résumé de recherche d’aide SAP).
