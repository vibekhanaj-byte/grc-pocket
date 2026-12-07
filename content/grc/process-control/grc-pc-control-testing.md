---
id: grc-pc-control-testing
type: procedure
lang: fr
modes: [grc]
domaine: process-control
titre: "Cycle de test d’un contrôle : de la planification à l’anomalie"
resume: "Les étapes d’une campagne de test et les points où elle se bloque."
mots_cles: ["test de contrôle", "campagne", "planification", "anomalie", "testeur", "relecture", "workflow"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: [SWI1, SLG1]
objets: []
tables: []
liens_internes: [grc-pc-overview, msmp]
sources:
  - https://help.sap.com/docs/SAP_PROCESS_CONTROL/74fc088a06694c7cad380378ce809cd4/8d7b629aded1461f8fd381a44b50e955.html
  - https://learning.sap.com/courses/discovering-the-key-functionalities-of-sap-process-control/understanding-the-concept-of-planning-in-sap-process-control
confiance: recherche
# À confirmer: tests manuels (plans de test) et création d'anomalies confirmés par l'aide lue ; planificateur, relecture et chemins de menu confirmés seulement par recherche ; dépannage workflow (SWI1/SLG1) non confirmé
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Quand une campagne de test de contrôles ne démarre pas ou que des tâches n’arrivent pas aux bons acteurs. Les noms d’écrans varient selon la version.

## Diagnostic rapide

- Une campagne planifie des tests pour un périmètre, avec des testeurs affectés.
- Les résultats déclenchent relecture, approbation et, en cas d’écart, une anomalie.
- Les blocages courants viennent des affectations, du workflow ou des rôles.

## Procédure pas à pas

1. Vérifiez que le contrôle est actif et rattaché à l’organisation concernée.
2. Contrôlez que la planification est publiée pour la période.
3. Vérifiez que le testeur est affecté et possède les rôles d’accès nécessaires.
4. Si la tâche n’arrive pas, consultez le workflow avec `SWI1` pour repérer l’étape en erreur.
5. Cherchez les messages d’erreur applicatifs dans `SLG1`.
6. Relancez la tâche après correction et confirmez la réception.
7. Documentez la cause pour les campagnes suivantes.

## Pièges fréquents

- Affecter un testeur sans rôle applicatif : la tâche n’apparaît pas.
- Tester sans preuve jointe.
- Clôturer sans traiter l’anomalie créée.
- Modifier le contrôle en cours de campagne.

## Vérification

- Le testeur reçoit la tâche et peut saisir son résultat.
- Un écart crée bien une anomalie suivie.
- La campagne est clôturée avec preuves.

## Fiches liées

[[grc-pc-overview]] · [[msmp]]
