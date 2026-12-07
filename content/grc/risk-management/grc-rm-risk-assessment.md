---
id: grc-rm-risk-assessment
type: procedure
lang: fr
modes: [grc]
domaine: risk-management
titre: "Campagne d’évaluation des risques : accès et blocages"
resume: "Faire évaluer les risques par les bons acteurs et diagnostiquer les évaluations qui n’arrivent pas."
mots_cles: ["évaluation des risques", "campagne", "évaluateur", "workflow", "périmètre", "questionnaire"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: [SWI1, SLG1]
objets: []
tables: []
liens_internes: [grc-rm-overview, msmp]
sources:
  - https://help.sap.com/docs/SAP_RISK_MANAGEMENT/51bbedc6646d4ff5b35b9d883be390a6/88e20c58b7b345e09f30e74e6eac04ff.html
  - https://help.sap.com/docs/SAP_RISK_MANAGEMENT/51bbedc6646d4ff5b35b9d883be390a6/42ebb279dec54989ac412b848c429ffd.html
confiance: a-verifier
# À confirmer: la notion de « campagne d'évaluation » et les étapes de dépannage (SWI1/SLG1) n'ont pas été retrouvées dans les sources publiques ; à confirmer sur le guide de votre version ; processus de gestion des risques (phases planification, identification, analyse, réponse, surveillance) lu dans l'aide SAP Risk Management 12.0 SP29
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Lorsqu’une campagne d’évaluation est lancée et que des évaluateurs ne reçoivent rien. Les noms exacts d’écrans varient selon la version.

## Diagnostic rapide

- Une campagne cible des risques et des évaluateurs sur une période.
- Le processus de gestion des risques décrit par l’aide SAP (12.0) comprend la planification, l’identification, l’analyse (probabilité et impact, qualitatif ou quantitatif), la réponse (mesures, propriétaire, cycles de revue) et la surveillance (rapports, indicateurs de risque clés). Les réponses peuvent s’appuyer sur des contrôles de SAP Process Control si l’application est installée et sous licence.
- Un évaluateur sans rôle ou sans périmètre ne voit aucune tâche.
- Les erreurs de workflow se lisent dans les journaux techniques.

## Procédure pas à pas

1. Vérifiez le statut de la campagne et la période.
2. Contrôlez les risques inclus et leur propriétaire.
3. Vérifiez l’affectation et les rôles de chaque évaluateur.
4. Pour une tâche absente, consultez `SWI1` et repérez l’étape en erreur.
5. Cherchez le message d’erreur dans `SLG1`.
6. Corrigez l’affectation ou le rôle, puis relancez.
7. Confirmez avec l’évaluateur et consignez la cause.

## Pièges fréquents

- Lancer la campagne avant d’avoir attribué les rôles.
- Remplacer un évaluateur en cours de campagne sans reprise des tâches.
- Évaluations validées sans relecture.
- Négliger les notifications : les évaluateurs ne savent pas qu’ils ont une tâche.

## Vérification

- Chaque évaluateur reçoit et traite sa tâche.
- Les résultats remontent dans les rapports.
- La cause du blocage est documentée.

## Fiches liées

[[grc-rm-overview]] · [[msmp]]
