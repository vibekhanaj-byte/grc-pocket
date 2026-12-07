---
id: brm
type: procedure
lang: fr
modes: [grc]
domaine: access-control
titre: "BRM : la méthodologie de cycle de vie des rôles"
resume: "Créer les rôles dans GRC plutôt que directement dans PFCG."
mots_cles: ["BRM", "gestion des rôles", "méthodologie", "génération", "dérivation", "rôle métier"]
niveau: intermediaire
releases: [GRC 12.0]
tcodes: [NWBC, PFCG, SPRO]
objets: []
tables: []
liens_internes: [grc-overview, derived, composite, msmp]
sources:
  - https://help.sap.com/docs/SAP_ACCESS_CONTROL/5cae1bc9a72348389e91183714220e30/4f956da32dee3359e10000000a421937.html?version=12.0.16
confiance: recherche
# À confirmer: sept procédures de la maintenance de rôle, paramétrage par « Define Methodology Processes and Steps », rôles métier notifiés par e-mail lus dans l'aide SAP ; maintenance des autorisations dans PFCG puis synchronisation, dérivation guidée, génération au premier plan ou en arrière-plan : confirmés par résumé de recherche ; import en masse de rôles et chemin SPRO exact : conservés, non confirmés
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Quand l’organisation décide de créer et de modifier les rôles via GRC, avec contrôle des risques et approbation, au lieu de passer directement par `PFCG`.

## Diagnostic rapide

- L’aide SAP décrit un cadre standard et centralisé pour concevoir, tester et maintenir les rôles ; l’exemple de processus est personnalisable.
- Les procédures : définir les rôles, maintenir les autorisations, dériver les rôles, analyser les risques d’accès, approuver, générer, maintenir les cas de test.
- Les étapes se paramètrent dans le Customizing « Define Methodology Processes and Steps » (Governance, Risk and Compliance → Access Control → Role Management) puis par l’activation du BC set correspondant.
- Quand vous modifiez un rôle métier, les utilisateurs affectés sont prévenus par e-mail après « Update Assignment ».

## Procédure pas à pas

1. Définition : nom, type, processus métier, propriétaires.
2. Maintenance des autorisations : l’écran renvoie vers `PFCG` dans le système back-end, puis on synchronise les changements (à confirmer).
3. Dérivation pour les rôles maîtres et dérivés : correspondance des valeurs organisationnelles.
4. Analyse des risques : le résultat doit être propre ou mitigé ([[ara-run]]).
5. Approbation via le workflow MSMP du processus d’approbation des rôles ([[msmp]]).
6. Génération dans les systèmes cibles (au premier plan ou en arrière-plan) ; la liste des rôles générés garde la trace.
7. Cas de test : rédigez et conservez-les avec le rôle.
8. Importez les rôles existants avec l’import en masse de rôles (à confirmer).

## Pièges fréquents

- Modifier un rôle directement dans `PFCG` après l’avoir importé dans BRM : les deux versions divergent.
- Désactiver l’étape d’analyse des risques « pour aller plus vite ».
- Oublier que les rôles métier sont des collections de rôles simples : les phases autorisations, dérivation et génération ne s’y appliquent pas.
- Ne pas notifier les utilisateurs après modification d’un rôle métier.

## Vérification

- Chaque rôle a un propriétaire et un historique d’approbation.
- L’analyse des risques est propre ou mitigée avant la génération.
- La liste des rôles générés indique où, quand et par qui.

## Fiches liées

[[grc-overview]] · [[derived]] · [[composite]] · [[msmp]]
