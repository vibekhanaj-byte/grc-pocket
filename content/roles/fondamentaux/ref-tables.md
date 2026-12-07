---
id: ref-tables
type: reference
lang: fr
modes: [roles]
domaine: fondamentaux
titre: "Tables utiles : utilisateurs, rôles, autorisations"
resume: "Où se trouvent les données d’utilisateurs et de rôles."
mots_cles: ["USR02", "AGR_USERS", "AGR_DEFINE", "AGR_1251", "UST04", "tables de rôles"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: [SE16N]
objets: []
tables: [TDDAT, USR02]
liens_internes: [ref-objects, table-access]
sources:
  - https://help.sap.com/docs/SUPPORT_CONTENT/basis/3354611388.html
confiance: recherche
# À confirmer: USR02, AGR_DEFINE, AGR_USERS, AGR_AGRS, AGR_1251, AGR_1252, TSTC, TDDAT, USOBX/USOBT et leurs versions _C, TOBJ, TPGP lus dans l'aide SAP « SAP Tables Useful For Basis Admin » (qui cite USR04 pour les profils affectés à l'utilisateur) ; UST04, AGR_TEXTS, USR21 / ADRP, AGR_1016, AGR_TCODES, AGR_HIER / AGR_BUFFI, USH02 / USH04 et USR40 : conservés, non confirmés par une page lue ; noms à vérifier dans SE11
last_reviewed: '2026-12-07'
---

| Table | Contenu |
| --- | --- |
| USR02 | Données de connexion : type, verrou, validité, dernière connexion |
| USR21 / ADRP | Utilisateur → personne / nom |
| UST04 | Utilisateur → profils |
| USR04 | Profils affectés à l’utilisateur (aide SAP lue) |
| TOBJ | Objets d’autorisation |
| TPGP | Groupes d’autorisation ABAP/4 |
| AGR_USERS | Rôle → affectations d’utilisateurs avec dates |
| AGR_DEFINE | Rôles (avec le rôle parent pour les dérivés) |
| AGR_TEXTS | Descriptions des rôles |
| AGR_AGRS | Composite → rôles simples |
| AGR_1251 | Valeurs d’autorisation des rôles |
| AGR_1252 | Valeurs organisationnelles des rôles |
| AGR_1016 | Rôle → nom de profil |
| AGR_TCODES | Rôle → transactions |
| AGR_HIER / AGR_BUFFI | Menu du rôle (y compris entrées Fiori) |
| USOBX_C / USOBT_C | Indicateurs de contrôle / propositions SU24 |
| TSTC / TSTCT | Transactions / textes |
| USH02 / USH04 | Historiques : données de connexion / autorisations |
| USR40 | Mots de passe interdits |
| TDDAT | Table → groupe d’autorisation |

> [!NOTE]
> Les noms exacts peuvent varier d’une release à l’autre : vérifiez-les dans `SE11` avant de les utiliser dans un rapport.
