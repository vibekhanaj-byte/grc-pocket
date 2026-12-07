---
id: grc-rm-overview
type: procedure
lang: fr
modes: [grc]
domaine: risk-management
titre: "Risk Management : identifier, évaluer, traiter, suivre"
resume: "Les étapes d’un cycle de gestion des risques dans SAP Risk Management et les rôles à prévoir."
mots_cles: ["risk management", "risque", "évaluation", "plan d’action", "indicateur", "gestion des risques"]
niveau: debutant
releases: [S/4 on-prem, RISE]
tcodes: [NWBC]
objets: []
tables: []
liens_internes: [grc-overview, grc-rm-risk-assessment]
sources:
  - https://help.sap.com/docs/SAP_RISK_MANAGEMENT/51bbedc6646d4ff5b35b9d883be390a6/88e20c58b7b345e09f30e74e6eac04ff.html
confiance: recherche
# À confirmer: NWBC comme point d'entrée (GRC 10/12) et launchpad Fiori GRC comme alternative : absents de la page lue, conservés, à confirmer
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Pour cadrer la partie sécurité d’un projet Risk Management : acteurs, périmètres et accès. Les écrans exacts varient selon la version.

## Diagnostic rapide

- Un cycle classique : identification, analyse, réponse, suivi. Point d’entrée classique : `NWBC` (GRC 10/12) ; sur les versions récentes, le launchpad Fiori GRC peut le remplacer.
- SAP Risk Management permet d’identifier et d’évaluer risques et opportunités, de choisir une stratégie de réponse et de suivre les progrès ; ses fonctions comprennent la stratégie et la planification, l’identification, l’analyse (probabilité et impact), la réponse et la surveillance, avec des indicateurs de risque clés (aide SAP).
- Chaque risque a un propriétaire, une évaluation et des mesures de réponse.
- Les indicateurs permettent de suivre l’exposition dans le temps.

## Procédure pas à pas

1. Obtenez la méthodologie de gestion des risques de l’organisation.
2. Identifiez les acteurs : propriétaire de risque, évaluateur, responsable de réponse.
3. Vérifiez les rôles d’accès de chaque acteur et leur périmètre organisationnel.
4. Faites saisir un risque d’exemple et suivez-le jusqu’à son plan de réponse.
5. Contrôlez les notifications et le workflow associé.
6. Vérifiez les accès aux rapports de synthèse.
7. Documentez le circuit dans la matrice RACI.

## Pièges fréquents

- Rôles trop larges donnant la modification de tous les risques.
- Périmètres mal définis : un propriétaire voit les risques d’une autre entité.
- Pas de séparation entre évaluateur et approbateur.
- Données d’exemple réelles dans l’environnement de test.

## Vérification

- Un risque d’exemple suit le cycle complet.
- Chaque acteur voit son périmètre seulement.
- Les rapports de synthèse sont accessibles aux bons rôles.

## Fiches liées

[[grc-overview]] · [[grc-rm-risk-assessment]]
