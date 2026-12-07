---
id: msmp
type: procedure
lang: fr
modes: [grc]
domaine: architecture
titre: "Carte de configuration du workflow MSMP"
resume: "Processus, règles, étapes, chemins et agents."
mots_cles: ["MSMP", "workflow", "règle initiateur", "agent", "chemin", "SAP_GRAC_ACCESS_REQUEST", "BRF+"]
niveau: avance
releases: [GRC 12.0]
tcodes: [SPRO, "BRF+"]
objets: []
tables: []
liens_internes: [arm-request, brm, grc-overview]
sources:
  - https://help.sap.com/docs/SUPPORT_CONTENT/grc/3362386908.html
confiance: recherche
# À confirmer: chemin Customizing « Maintain MSMP Workflows », identifiant SAP_GRAC_ACCESS_REQUEST, règles BRF+ d'initiateur (valeurs uniques, un seul initiateur global par processus), phases règles/chemins/mappage de route, notifications par étape : résumé de recherche (pages et PDF non lus) ; types de règles (routage, agents), fonctions BRF+ ou modules de fonction et génération d'une nouvelle version : conservés, non confirmés
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Quand vous devez comprendre ou modifier le workflow d’approbation des demandes d’accès ou d’autres processus GRC.

## Diagnostic rapide

- Chemin : Customizing GRC (Access Control → workflow) → « Maintain MSMP Workflows » (à confirmer pour votre version).
- Un type de demande est lié à un identifiant de processus MSMP ; pour les demandes d’accès : `SAP_GRAC_ACCESS_REQUEST`.
- La règle d’initiateur choisit le chemin ; les règles de routage dévient (par exemple quand un conflit SoD est détecté) ; les règles d’agent trouvent les approbateurs.
- Les règles sont souvent des fonctions BRF+ (`BRF+` / `BRFPLUS`) ou des modules de fonction ; après changement, il faut générer une nouvelle version : les demandes en cours continuent sur l’ancienne.

## Procédure pas à pas

1. Ouvrez la maintenance des workflows MSMP et sélectionnez le processus (par exemple `SAP_GRAC_ACCESS_REQUEST`).
2. Réglez les paramètres globaux du processus.
3. Maintenez les règles : initiateur, routage, agents.
4. Maintenez les agents, variables et modèles de notification.
5. Définissez les chemins et les étapes, puis le mappage de route qui relie chaque résultat de règle à un chemin.
6. Générez une nouvelle version et activez-la ; testez avec une demande pour TEST_USER01.
7. Documentez les règles et conservez l’export de la configuration avant toute modification.

## Pièges fréquents

- Oublier de générer une nouvelle version : le changement n’est pas actif.
- Résultats de règle non uniques ou plusieurs initiateurs globaux : le chemin n’est pas déterminé (à confirmer).
- Activer un jeu de configuration standard par-dessus vos règles personnalisées : elles risquent d’être écrasées (signalé dans un guide GRC).
- Tester en production.

## Vérification

- Une demande de test suit le chemin attendu et atteint les bons agents.
- La version active est la dernière générée.
- La configuration précédente est sauvegardée.

## Fiches liées

[[arm-request]] · [[brm]] · [[grc-overview]]
