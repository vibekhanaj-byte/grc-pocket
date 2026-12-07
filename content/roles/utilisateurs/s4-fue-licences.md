---
id: s4-fue-licences
type: procedure
lang: fr
modes: [roles]
domaine: utilisateurs
titre: "Licences S/4HANA : FUE et impact des rôles"
resume: Pourquoi un rôle trop riche fait grimper la classification d’un utilisateur, et comment le détecter avant l’audit de licences.
mots_cles: [fue, full use equivalent, licence, advanced, core, self-service, classification, rôle, professionnel, limité]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: [SUIM, PFCG, SU01]
objets: []
tables: []
liens_internes: [critical, role-design-principles, user-types, compare-users]
sources:
  - https://assets.dm.ux.sap.com/webinars/sap-user-groups-k4u/pdfs/210316_rise_with_sap_s4hana_cloud_license_overview.pdf
  - https://assets.cdn.sap.com/agreements/product-policy/css/service-specifications/rise-with-sap-s4hana-cloud-private-edition-service-description-guide-english-v3-2021a.pdf
confiance: recherche
# À confirmer: ratios 1 FUE = 1 Advanced / 5 Core / 30 Self-Service / 0,5 Developer Access confirmés par résumé de recherche des guides de description de service (2021-2023, PDF non lus) ; à revérifier dans le guide en vigueur : les ratios et exclusions varient selon le document
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Avant un audit de licences ou lors d’un projet S/4HANA, pour comprendre l’effet des rôles sur le coût. Les règles contractuelles changent : cette fiche donne la logique, pas le montant. Le contrat et les documents de licence SAP en vigueur chez vous font foi.

## Diagnostic rapide

D’après un document SAP de 2021 (présentation RISE), les ratios de référence sont :

| Type d’usage | Équivalent FUE |
|---|---|
| Advanced | 1 FUE par utilisateur |
| Core | 1 FUE pour 5 utilisateurs |
| Self-Service | 1 FUE pour 30 utilisateurs |
| Developer Access | 0,5 FUE par utilisateur (selon ce document) |

Le type Core inclut les capacités du Self-Service. Les correspondances avec les anciens types (Professional, Limited Professional) sont approximatives.

## Procédure pas à pas

1. Obtenez de l’équipe licences la table de classification (rôle/application → type d’usage) en vigueur.
2. Listez les utilisateurs par rôle avec `SUIM` (utilisateurs par rôles).
3. Repérez les utilisateurs dont un seul rôle impose le type le plus élevé.
4. Pour chacun, demandez au responsable : l’utilisateur fait-il vraiment cette tâche ?
5. Si non, retirez ou remplacez le rôle (révision des rôles, voir [[role-design-principles]]).
6. Séparez les rôles « avancés » dans des rôles dédiés pour ne pas contaminer des rôles de masse.
7. Mesurez avant/après et conservez le résultat pour la discussion avec l’équipe licences.

## Pièges fréquents

- Classer selon le titre du poste plutôt que selon les rôles réellement affectés.
- Un rôle large « pour simplifier » qui fait basculer des centaines d’utilisateurs.
- Oublier les utilisateurs techniques et de communication : leur traitement dépend des règles du contrat.
- Utiliser un chiffre de blog ou de conseil comme argument de négociation : citez le document contractuel.

## Vérification

- Chaque utilisateur Advanced est justifié par un rôle et une tâche réelle.
- La liste rôles → type d’usage est à jour et approuvée par l’équipe licences.
- Le suivi trimestriel compare le nombre d’utilisateurs par type.

## Fiches liées

[[critical]] · [[role-design-principles]] · [[user-types]] · [[compare-users]]
