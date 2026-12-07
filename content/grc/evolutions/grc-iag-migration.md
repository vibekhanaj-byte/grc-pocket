---
id: grc-iag-migration
type: procedure
lang: fr
modes: [grc]
domaine: evolutions
titre: "Cohabitation et migration d’Access Control vers le cloud"
resume: "Les étapes d’une migration progressive et les points de contrôle sécurité."
mots_cles: ["migration", "cohabitation", "ruleset", "règles", "iag", "access control", "pilote"]
niveau: avance
releases: [S/4 on-prem, RISE]
tcodes: []
objets: []
tables: []
liens_internes: [grc-cloud-iag-overview, ruleset, arm-request]
sources:
  - https://learning.sap.com/courses/sap-cloud-identity-access-governance-implementation-and-configuration/exploring-hybrid-landscape-scenarios
confiance: a-verifier
# À confirmer: pont IAG Bridge (SAP Cloud IAG utilisable comme pont pour demander des accès et analyser les risques d'applications cloud depuis SAP Access Control) lu sur SAP Learning ; absence de chemin de migration direct 10.1 → IAG (billet SAP de 2018) et reprise des règles par synchronisations plutôt que par export/import : résumé de recherche de billets de la communauté (illisibles, 403), à confirmer ; étapes de migration de la fiche : non confirmées
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Quand une organisation envisage de déplacer des fonctions d’Access Control vers le service cloud. Aucune source officielle n’a été consultée pour cette version : validez chaque étape avec la documentation SAP.

## Diagnostic rapide

- Une migration se prépare par capacité : analyse de risques, demandes, certification.
- Les règles de séparation des tâches doivent être reprises et revalidées.
- Les demandes en cours doivent être terminées ou reprises.
- D’après SAP Learning, SAP Cloud Identity Access Governance peut aussi servir de **pont** (IAG Bridge) : SAP Access Control reste en place et crée des demandes d’accès et des analyses de risques pour des applications cloud. Des billets de la communauté (non lus) indiquent qu’il n’existe pas de chemin de migration direct depuis SAP Access Control 10.1 et que l’export/import direct des jeux de règles n’est pas pris en charge : à confirmer.

## Procédure pas à pas

1. Inventoriez règles, demandes ouvertes et campagnes de certification en cours.
2. Choisissez la capacité pilote et un périmètre de systèmes restreint.
3. Reprenez ou recréez les règles de séparation des tâches et validez-les avec les métiers.
4. Connectez les systèmes du pilote et vérifiez la synchronisation des utilisateurs.
5. Exécutez en parallèle l’ancienne et la nouvelle analyse et comparez les résultats.
6. Basculez le pilote après validation, puis étendez par vagues.
7. Documentez les écarts et leur traitement.

## Pièges fréquents

- Basculer les demandes en cours : elles peuvent être perdues.
- Règles reprises sans revalidation métier.
- Deux outils actifs sans propriétaire clair par capacité.
- Oublier la communication aux approbateurs.

## Vérification

- Les résultats des deux outils sont comparés sur le pilote.
- Aucune demande n’est perdue.
- Les approbateurs sont formés avant la bascule.

## Fiches liées

[[grc-cloud-iag-overview]] · [[ruleset]] · [[arm-request]]
