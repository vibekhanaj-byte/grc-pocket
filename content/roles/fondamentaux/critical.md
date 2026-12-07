---
id: critical
type: reference
lang: fr
modes: [roles, securite]
domaine: fondamentaux
titre: "Autorisations critiques : à surveiller en priorité"
resume: "Les objets et profils dont l’attribution mérite toujours une justification."
mots_cles: ["critique", "SAP_ALL", "S_DEVELOP", "S_TABU_DIS", "S_RFC", "SoD"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: []
objets: [S_USER_GRP, S_USER_AGR, S_USER_PRO, S_TABU_DIS, S_TABU_NAM, S_TCODE, S_RFC, S_PROGRAM]
tables: []
liens_internes: [ref-objects, display-role]
sources:
  - https://help.sap.com/docs/SAP_NETWEAVER_700/12a2bc096c53101493cef874af478673/787a553efd234644e10000000a114084.html
confiance: a-verifier
# À confirmer: SAP_ALL (profil composite, aucune affectation courante, compte d'urgence) confirmé par l'aide lue ; S_DEVELOP débogage/remplacement, S_ADMI_FCD, S_BTCH_ADM, SM49/SM69, S_DATASET, S_LOG_COM et la liste des risques : conservés de la version précédente, non confirmés
last_reviewed: '2026-12-07'
---

| Objet / profil | Risque |
| --- | --- |
| Profils SAP_ALL / SAP_NEW | Tout. Accès d’urgence seulement (firefighter). |
| S_DEVELOP avec ACTVT 02 + OBJTYPE DEBUG | Déboguer et remplacer : modifier n’importe quelle valeur à l’exécution |
| S_USER_GRP / S_USER_AGR / S_USER_PRO (modification) | Administration des utilisateurs et des rôles |
| S_TABU_DIS / S_TABU_NAM avec ACTVT 02 | Modification directe de tables |
| S_TCODE avec SE16N, SE38, SA38, SM49 / SM69 | Affichage de données, exécution de tout programme, commandes système |
| S_ADMI_FCD | Fonctions d’administration du système |
| S_BTCH_ADM = Y | Gérer tous les travaux d’arrière-plan |
| S_RFC avec `*` | Appeler n’importe quelle fonction à distance |
| SCC4 / SE06 en modification | Ouvrir le client ou le système aux modifications |
| S_PROGRAM, S_DATASET, S_LOG_COM | Groupes de programmes, système de fichiers, commandes système |

Selon le guide de sécurité SAP, `SAP_ALL` est un profil composite qui contient toutes les autorisations : il ne devrait pas être attribué à des utilisateurs courants.
