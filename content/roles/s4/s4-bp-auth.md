---
id: s4-bp-auth
type: procedure
lang: fr
modes: [roles]
domaine: s4
titre: "Business Partner : autorisations B_BUPA_*"
resume: "Séparer client et fournisseur dans un modèle unifié : rôles BP, groupes d’autorisation, groupes de champs, et objets classiques conservés."
mots_cles: [business partner, bp, b_bupa_rlt, b_bupa_grp, b_bupa_fdg, cvi, client, fournisseur, v_kna1_vko, m_lfm1_eko]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: [BP, PFCG, SU53, STAUTHTRACE]
objets: [B_BUPA_RLT, B_BUPA_GRP, B_BUPA_FDG, V_KNA1_VKO, V_KNA1_BRG, M_LFM1_EKO]
tables: []
liens_internes: [s4-obsolete-tcodes, trace, missing-auth, display-role]
sources:
  - https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/6d31005aa10649649041a0b205f5f4f7/00673b5856de0846e10000000a441470.html
confiance: recherche
# À confirmer: B_BUPA_GRP (groupe d'autorisation), B_BUPA_RLT (rôles BP) et B_BUPA_FDG (groupes de champs) lus dans l'aide SAP ; limitation de B_BUPA_FDG à la transaction BP (pas Fiori), V_KNA1_VKO/V_KNA1_BRG/M_LFM1_EKO en complément : conservés, non confirmés ; sources de la version précédente (blogs SAP Community) illisibles (HTTP 403)
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Dans S/4HANA, clients et fournisseurs sont créés dans le Business Partner (transaction `BP`). Les équipes clients ou fournisseurs ont donc besoin d’accès au BP, mais seulement à leur périmètre.

## Diagnostic rapide

- `B_BUPA_RLT` : quels rôles BP (client, fournisseur, etc.) l’utilisateur peut traiter ; c’est le premier levier pour séparer les deux populations.
- `B_BUPA_GRP` : accès selon le groupe d’autorisation du partenaire (champ AUGRP).
- `B_BUPA_FDG` : restriction par groupe de champs ; ne vaut que dans la transaction `BP`, pas dans les applications Fiori.
- Les objets classiques (`V_KNA1_VKO`, `V_KNA1_BRG` côté client ; `M_LFM1_EKO` côté fournisseur) restent nécessaires en complément.

## Procédure pas à pas

1. Listez les populations : équipe clients, équipe fournisseurs, équipe commune, consultation seule.
2. Pour chaque rôle, restreignez `B_BUPA_RLT` aux rôles BP utiles.
3. Accordez explicitement le rôle général : sans lui, la création d’un partenaire échoue, car tout partenaire naît avec le rôle général.
4. Si vous séparez des partenaires sensibles, posez un groupe d’autorisation et contrôlez-le avec `B_BUPA_GRP`.
5. Pour limiter l’écran du BP, utilisez `B_BUPA_FDG`, en vérifiant que vos utilisateurs passent par la transaction `BP`.
6. Ajoutez les objets classiques client ou fournisseur correspondant à votre périmètre.
7. Testez avec une trace : création, modification, affichage, pour chacun des rôles BP.

## Pièges fréquents

- Croire que le BP remplace les autorisations classiques : les contrôles par société, vente ou achat restent en vigueur.
- Oublier le rôle général dans `B_BUPA_RLT`.
- Utiliser `B_BUPA_FDG` en pensant qu’il protège aussi les applications Fiori.
- Laisser `ACTVT` trop large dans les rôles « consultation » (voir [[display-role]]).

## Vérification

- Un utilisateur « clients » ne voit pas les rôles fournisseurs dans `BP`, et inversement.
- La trace ne montre aucun échec sur les objets `B_BUPA_*` pour les scénarios prévus.
- Les rôles consultation ne permettent aucune modification.

## Fiches liées

[[s4-obsolete-tcodes]] · [[trace]] · [[missing-auth]] · [[display-role]]
