---
id: ref-objects
type: reference
lang: fr
modes: [roles]
domaine: fondamentaux
titre: "Objets d’autorisation courants par domaine"
resume: "Aide-mémoire des objets fréquemment rencontrés."
mots_cles: ["objets d'autorisation", "S_TCODE", "S_RFC", "F_BKPF_BUK", "M_BEST_EKO", "SU21"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: [SU21]
objets: []
tables: []
liens_internes: [ref-actvt, critical]
sources:
  - https://learning.sap.com/courses/exploring-the-authorization-concept-for-sap-s-4hana-and-sap-business-suite/explaining-elements-and-terminology-of-the-abap-authorization-concept
confiance: recherche
# À confirmer: l'aide lue confirme S_TCODE, S_START, S_PROGRAM, S_RFC, S_TABU_DIS, S_TABU_NAM, S_TABU_CLI, S_TABU_LIN et F_BKPF_BUK (exemple) ; les autres objets de la liste (FI, CO, MM, SD, partenaire, RH) sont à confirmer dans SU21 ; F_BKPF_BUK, F_KNA1_BUK, F_LFA1_APP et M_RECH_BUK cités comme exemples dans le cours SAP Learning lu (documents, partie société du maître client, application fournisseur, déblocage de factures par société)
last_reviewed: '2026-12-07'
---

| Domaine | Objets |
| --- | --- |
| Basis | S_TCODE, S_START, S_SERVICE, S_RFC, S_TABU_DIS, S_TABU_NAM, S_PROGRAM, S_BTCH_JOB, S_SPO_DEV, S_GUI |
| Administration des utilisateurs | S_USER_GRP, S_USER_AGR, S_USER_PRO, S_USER_AUT, S_USER_TCD, S_USER_VAL |
| FI | F_BKPF_BUK, F_BKPF_KOA, F_BKPF_BLA, F_LFA1_BUK, F_LFA1_APP, F_KNA1_BUK, F_REGU_BUK |
| CO | K_CSKS, K_CCA, K_ORDER |
| MM | M_BEST_BSA, M_BEST_EKO, M_BEST_WRK, M_BANF_WRK, M_MATE_WRK, M_MSEG_WMB |
| SD | V_VBAK_VKO, V_VBAK_AAT, V_VBRK_VKO, V_KNA1_VKO |
| Partenaire d’affaires | B_BUPA_GRP, B_BUPA_RLT, B_BUPA_FDG |
| RH | P_ORGIN, P_ORGINCON, PLOG, P_PERNR |

> [!NOTE]
> Utilisez `SU21` pour lire les champs et la documentation de chaque objet.
