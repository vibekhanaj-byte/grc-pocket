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
  - https://help.sap.com/docs/ABAP_PLATFORM_NEW/ad77b44570314f6d8c3a8a807273084c/526717e0439b11d1896f0000e8322d00.html
  - https://help.sap.com/doc/saphelp_nw75/7.5.5/en-US/52/671463439b11d1896f0000e8322d00/content.htm
  - https://learning.sap.com/courses/exploring-the-authorization-concept-for-sap-s-4hana-and-sap-business-suite/investigating-installation-and-upgrade-tasks
confiance: recherche
# À confirmer: login/* et auth/rfc_authority_check lus dans l'aide NetWeaver 7.50 (valeurs par défaut variables selon la release) ; auth/no_check_in_some_cases (cours SAP), auth/object_disabling_active (aide SAP, ancienne version) et rdisp/gui_auto_logout (aide SAP ABAP Platform) lus ; auth/check/calltransaction et rsau/enable : conservés, non confirmés par une page lue (sur les releases récentes, la configuration du journal d'audit se fait principalement via RSAU_CONFIG)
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
| `auth/no_check_in_some_cases` | Active les indicateurs de contrôle SU24 (nécessaire à la maintenance des rôles) | Y par défaut (cours SAP lu) |
| `auth/object_disabling_active` | Valeur Y : autorise la désactivation globale des contrôles pour des objets choisis (`SU25` ou `AUTH_SWITCH_OBJECTS`) ; impossible pour les objets Basis et RH | selon release |
| `auth/check/calltransaction` | Contrôle `S_TCODE` sur `CALL TRANSACTION` | à confirmer |
| `rdisp/gui_auto_logout` | Délai d’inactivité en secondes avant déconnexion automatique ; les données non enregistrées sont perdues | non activé par défaut ; 0 ou paramètre supprimé = désactivé |
| `rsau/enable` | Journal d’audit de sécurité actif | à confirmer |

> [!NOTE]
> Des stratégies de sécurité propres à chaque utilisateur peuvent remplacer ces paramètres : ils ne s’appliquent alors qu’aux utilisateurs sans stratégie affectée (d’après un résumé de recherche d’aide SAP).
