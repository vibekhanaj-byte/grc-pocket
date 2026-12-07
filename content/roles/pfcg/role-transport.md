---
id: role-transport
type: procedure
lang: fr
modes: [roles]
domaine: pfcg
titre: "Transporter correctement les rôles"
resume: "Ce qui part dans quelle demande de transport."
mots_cles: ["transport", "PFCG", "PRGN_CUST", "PROFILE_TRANSPORT", "rôle composite", "affectations"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: [PFCG, SE10, SM30, SUPC, STMS]
objets: []
tables: []
liens_internes: [transport-auth, derived, caches]
sources:
  - https://help.sap.com/docs/ABAP_PLATFORM_NEW/c6e6d078ab99452db94ed7b3b7bbcccf/6d7c8cfd410ea040aadf92e1f78107a4.html
confiance: recherche
# À confirmer: options de transport (rôles simples d'un composite, profils générés, affectations utilisateurs, PROFILE_TRANSPORT, comparaison de masse) lues dans l'aide SAP ; USER_REL_IMPORT et risque d'écrasement des affectations confirmés par résumé de recherche ; transport du contenu Fiori à part : conservé, non confirmé
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Chaque fois qu’un rôle passe du développement vers un système de test ou de production.

## Diagnostic rapide

- PFCG → sélectionner le rôle → Transporter le rôle : écran « Transport de masse des rôles » (aide SAP).
- Deux options par défaut pilotées par des commutateurs de Customizing : transporter aussi les rôles simples d’un composite, et les profils générés.
- Une boîte de dialogue demande si les affectations d’utilisateurs et les données de personnalisation partent aussi.
- Les profils partent avec les rôles, sauf si `PROFILE_TRANSPORT` = NO dans la table `PRGN_CUST` du système source.

## Procédure pas à pas

1. Dans `PFCG`, sélectionnez le rôle et choisissez Transporter le rôle (camion).
2. Cochez « aussi les rôles simples » pour un composite modifié ; incluez les dérivés avec leur maître.
3. Dans la boîte de dialogue, décidez des affectations d’utilisateurs : en général, non (voir pièges).
4. Saisissez la demande de transport (une demande de Customizing, visible dans `SE10`).
5. Importez dans le système cible via `STMS`.
6. Si les profils ne sont pas transportés (`PROFILE_TRANSPORT` = NO), générez-les dans la cible avec `SUPC` ou `PFCG`.
7. Lancez la comparaison utilisateur dans la cible (rapport `PFCG_TIME_DEPENDENCY` ou comparaison de masse), puis traitez le contenu Fiori à part ([[caches]]).

## Pièges fréquents

- Transporter les affectations : elles remplacent toutes les affectations du rôle dans la cible ; en environnement CUA, SAP déconseille de les transporter.
- Oublier le maître quand on transporte un dérivé, ou l’inverse.
- Penser que le contenu Fiori (catalogues, espaces) voyage avec le rôle : il a ses propres demandes (à confirmer).
- Ne pas régénérer le profil dans la cible quand il n’est pas transporté.

## Vérification

- La demande contient les rôles attendus (`SE10`).
- Dans la cible, le profil est généré et l’utilisateur de test comparé.
- Les affectations de production n’ont pas été écrasées.

Pour bloquer l’import des affectations dans un système, la documentation indique d’ajouter dans `PRGN_CUST` (via `SM30`) la ligne `USER_REL_IMPORT` = `NO` (d’après un résumé de recherche d’aide SAP).

## Fiches liées

[[transport-auth]] · [[derived]] · [[caches]]
