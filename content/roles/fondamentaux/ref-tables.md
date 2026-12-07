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
confiance: a-verifier
# À confirmer: USR02 (données de connexion), AGR_DEFINE (définition des rôles), AGR_USERS (rôle → utilisateur), AGR_AGRS (composites), AGR_1251 (valeurs d'autorisation), AGR_TCODES confirmés par résumé de recherche ; UST04, AGR_1252, AGR_1016, AGR_HIER, AGR_BUFFI, USOBX_C/USOBT_C (confirmés ailleurs : cf. fiche su24), USH02/USH04, USR40, TSTC : à confirmer
last_reviewed: '2026-12-07'
---

| Table | Contenu |
| --- | --- |
| USR02 | Données de connexion : type, verrou, validité, dernière connexion |
| USR21 / ADRP | Utilisateur → personne / nom |
| UST04 | Utilisateur → profils |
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
