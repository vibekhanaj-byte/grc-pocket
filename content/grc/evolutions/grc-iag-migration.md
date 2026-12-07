---
id: grc-iag-migration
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
  - https://learning.sap.com/courses/sap-cloud-identity-access-governance-implementation-and-configuration/explaining-sap-cloud-identity-access-governance
confiance: a-verifier
# À confirmer: le cours SAP Learning contient une leçon « Differences Between SAP Access Control and SAP Cloud IAG » (titre vu, contenu non lu) : étapes de migration non vérifiées
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Quand une organisation envisage de déplacer des fonctions d’Access Control vers le service cloud. Aucune source officielle n’a été consultée pour cette version : validez chaque étape avec la documentation SAP.

## Diagnostic rapide

- Une migration se prépare par capacité : analyse de risques, demandes, certification.
- Les règles de séparation des tâches doivent être reprises et revalidées.
- Les demandes en cours doivent être terminées ou reprises.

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
