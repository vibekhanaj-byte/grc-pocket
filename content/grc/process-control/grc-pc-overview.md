---
id: grc-pc-overview
type: procedure
lang: fr
modes: [grc]
domaine: process-control
titre: "Process Control : vue d’ensemble et vocabulaire"
resume: "À quoi sert SAP Process Control, ses objets principaux et ce qu’il apporte face à Access Control."
mots_cles: ["process control", "contrôle interne", "évaluation", "test", "anomalie", "sox", "processus"]
niveau: debutant
releases: [S/4 on-prem, RISE]
tcodes: [NWBC]
objets: []
tables: []
liens_internes: [grc-overview, grc-pc-control-testing]
sources:
  - https://help.sap.com/docs/SAP_PROCESS_CONTROL/74fc088a06694c7cad380378ce809cd4/8d7b629aded1461f8fd381a44b50e955.html
confiance: recherche
# À confirmer: NWBC comme point d'entrée (GRC 10/12) et launchpad Fiori GRC comme alternative : absents de la page lue, conservés, à confirmer
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Pour situer Process Control dans le paysage GRC avant de poser les premières questions au projet. Les écrans et noms exacts varient selon la version : confirmez-les dans votre système.

## Diagnostic rapide

- Process Control documente processus, risques et contrôles, puis organise leur test et leur évaluation. Point d’entrée classique : `NWBC` (GRC 10/12) ; sur les versions récentes, le launchpad Fiori GRC peut le remplacer.
- Process Control propose la documentation des contrôles (structure d’organisation, catalogue de processus, objectifs de contrôle et risques, contrôles au niveau entité, cycle de vie des politiques), l’évaluation (enquêtes d’auto-évaluation, tests d’efficacité manuels ou automatisés), la certification, et des rapports (aide SAP).
- Les résultats remontent sous forme d’évaluations et d’anomalies à traiter.
- Il se distingue d’Access Control, centré sur les accès et les conflits de séparation des tâches.

## Procédure pas à pas

1. Obtenez du projet la liste des processus, sous-processus et contrôles retenus.
2. Identifiez les rôles métier : propriétaire de contrôle, testeur, relecteur.
3. Vérifiez la configuration des organisations et des périmètres.
4. Contrôlez les rôles d’accès applicatifs de chacun de ces acteurs.
5. Faites un test de bout en bout sur un contrôle d’exemple.
6. Validez que les anomalies créées déclenchent bien le workflow attendu.
7. Documentez les responsabilités dans la matrice RACI du projet.

## Pièges fréquents

- Confondre contrôle dans le système cible et contrôle documenté dans Process Control.
- Rôles applicatifs trop larges pour les propriétaires de contrôle.
- Périmètres d’organisation mal définis : les acteurs ne voient pas leurs contrôles.
- Pas de plan de reprise des anomalies ouvertes.

## Vérification

- Un contrôle d’exemple traverse tout le cycle.
- Les acteurs voient uniquement leur périmètre.
- Les rôles de chaque acteur sont documentés.

## Fiches liées

[[grc-overview]] · [[grc-pc-control-testing]]
