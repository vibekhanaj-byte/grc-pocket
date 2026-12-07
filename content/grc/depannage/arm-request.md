---
id: arm-request
type: procedure
lang: fr
modes: [grc]
domaine: depannage
titre: "Demande d’accès bloquée ou non provisionnée"
resume: "Dépanner les demandes ARM."
mots_cles: ["ARM", "demande d'accès", "workflow", "SWI1", "SLG1", "provisionnement", "agent"]
niveau: intermediaire
releases: [GRC 12.0]
tcodes: [SWI1, SWIA, SLG1, SWU3, SM59, NWBC]
objets: []
tables: []
liens_internes: [msmp, connectors, grc-overview]
sources:
  - https://help.sap.com/docs/SAP_ACCESS_CONTROL/5cae1bc9a72348389e91183714220e30/89f1e44fc5c54a59e10000000a445394.html
confiance: recherche
# À confirmer: statut de la demande, MSMP Instance Status, journal d'audit et journaux de provisionnement lus dans l'aide SAP Access Control 12.0 ; « aucun approbateur trouvé » et règles d'agent MSMP, SWI1/SWIA/SLG1/SWU3, connecteur de provisionnement et statut « production » du rôle : conservés, non confirmés par une page lue
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Quand une demande d’accès (par exemple pour TEST_USER01) reste bloquée dans un workflow ou n’est pas provisionnée après approbation.

## Diagnostic rapide

- Le journal d’audit de la demande montre le chemin, l’étape, l’approbateur et les erreurs. L’aide SAP lue décrit : Mon accueil → Request Status → sélection de la demande → Instance Status (écran MSMP Instance Status : créateur, date de création, statut du chemin, approbateurs du chemin sélectionné, journal d’audit) ; les statuts de tri sont Approved, Rejected, Decision Pending et Hold ; l’action View Provisioning Logs ouvre les journaux de provisionnement.
- « Aucun approbateur trouvé » : problème de règle d’agent (responsable ou propriétaire de rôle manquant).
- Les erreurs de workflow se lisent avec `SWI1` / `SWIA` (éléments de travail) et `SLG1` (journal applicatif) ; configuration du workflow : `SWU3`.
- Approuvée mais non provisionnée : problème de connecteur ou de scénario de provisionnement.

## Procédure pas à pas

1. Ouvrez la demande dans `NWBC` → Rechercher les demandes → onglet Journal d’audit : chemin, étape, approbateur, erreurs.
2. Aucun approbateur : vérifiez la règle d’agent dans MSMP ([[msmp]]) et que le responsable ou propriétaire de rôle est bien renseigné.
3. Erreurs de workflow : consultez `SWI1` / `SWIA` pour les éléments de travail, `SLG1` pour le journal applicatif, `SWU3` pour la configuration.
4. Approuvée mais non provisionnée : lisez le journal de provisionnement dans la demande, testez la destination `SM59` et vérifiez le scénario de provisionnement du connecteur ([[connectors]]).
5. Rôle non demandable : dans la maintenance des rôles, il doit être au statut production avec « autorisé pour la demande d’accès ».
6. L’administrateur peut transférer ou escalader la demande depuis l’administration des demandes, selon votre processus.
7. Consignez la cause dans le ticket.

## Pièges fréquents

- Relancer la demande sans corriger la règle d’agent : même blocage.
- Chercher dans `SWI1` alors que l’erreur est dans le connecteur.
- Oublier qu’un rôle non au statut production n’est pas demandable.
- Escalader sans traçabilité.

## Vérification

- La demande avance ou est clôturée.
- Le rôle est visible dans `SU01` de l’utilisateur cible après provisionnement.
- La cause racine est consignée.

## Fiches liées

[[msmp]] · [[connectors]] · [[grc-overview]]
