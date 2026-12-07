---
id: s4-obsolete-tcodes
type: procedure
lang: fr
modes: [roles]
domaine: s4
titre: T-codes obsolètes → Business Partner (XK01, XD01…)
resume: Les transactions ECC de création client et fournisseur sont remplacées par le Business Partner ; que faire des rôles qui les contiennent.
mots_cles: [obsolète, xk01, xd01, fk01, mk01, vd01, fd01, bp, business partner, simplification, menu de rôle]
niveau: intermediaire
releases: [ECC, S/4 on-prem, RISE]
tcodes: [BP, XK01, XD01, FK01, MK01, VD01, FD01, SU25, PFCG]
objets: [B_BUPA_RLT]
tables: []
liens_internes: [s4-bp-auth, su25-conversion, ref-actvt]
sources:
  - https://help.sap.com/doc/c34b5ef72430484cb4d8895d5edd12af/2023/en-US/SIMPL_OP2023.pdf
confiance: recherche
# À confirmer: XD/VD/XK/MK (et familles voisines) indisponibles dans S/4HANA on-premise, remplacées par la transaction BP avec intégration client/fournisseur obligatoire : confirmé par résumé de recherche de la liste de simplification SAP (PDF non lu) ; correspondance détaillée des transactions FD01/FK01 et autres : conservée, non confirmée
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Après conversion, ou lors d’une revue de rôles, quand des menus contiennent encore les transactions ECC de création et de modification des clients et fournisseurs. Les équivalences listées dans l’outil (page Codes → équivalences à venir) proviennent de la liste de simplification SAP ; elles restent à confirmer pour votre release.

## Diagnostic rapide

| ECC | S/4HANA |
|---|---|
| `XD01` / `XD02` / `XD03`, `VD01` / `VD02` / `VD03`, `FD01` / `FD02` / `FD03` | `BP` (rôle BP client) |
| `XK01` / `XK02` / `XK03`, `MK01` / `MK02` / `MK03`, `FK01` / `FK02` / `FK03` | `BP` (rôle BP fournisseur) |

## Procédure pas à pas

1. Listez les rôles qui contiennent les transactions obsolètes (`SUIM`, rôles par transaction).
2. Utilisez les outils de `SU25` pour remplacer les entrées obsolètes du menu ([[su25-conversion]]).
3. Ajoutez `BP` au menu et laissez PFCG proposer les objets `B_BUPA_*` ([[s4-bp-auth]]).
4. Réglez `B_BUPA_RLT` selon la population : client, fournisseur, ou les deux.
5. Retirez les transactions obsolètes après validation par le métier.
6. Informez les utilisateurs : les raccourcis et la documentation interne changent.

## Pièges fréquents

- Ajouter `BP` sans restreindre les rôles BP : un utilisateur « clients » devient aussi « fournisseurs ».
- Garder les anciennes transactions « au cas où » : elles sont inutiles et trompeuses dans l’audit.
- Oublier les rôles qui appellent ces transactions par une autre voie (rapports, variantes).

## Vérification

- Plus aucun menu de rôle ne contient les transactions obsolètes (recherche `SUIM` vide).
- Les équipes clients et fournisseurs accèdent à leur périmètre uniquement.

## Fiches liées

[[s4-bp-auth]] · [[su25-conversion]] · [[ref-actvt]]
