---
id: uar
type: procedure
lang: fr
modes: [grc]
domaine: access-control
titre: "Campagne de revue des accès utilisateurs (UAR)"
resume: "Dérouler une campagne de revue de bout en bout."
mots_cles: ["UAR", "revue des accès", "certification", "relecteur", "Background Scheduler", "Work Inbox"]
niveau: intermediaire
releases: [GRC 12.0]
tcodes: [NWBC]
objets: []
tables: []
liens_internes: [brm, mitigation, sync-jobs, grc-overview]
sources:
  - https://learning.sap.com/courses/discovering-the-main-functionalities-of-sap-access-control/performing-user-access-review_f0a1d920-abe1-4637-9a1f-5dc9b84b37ad
confiance: recherche
# À confirmer: génération des données par planification d'arrière-plan, vérification administrateur, relecteurs responsables ou propriétaires de rôle, décisions approuver/retirer/transférer, rejets et historique lus dans le cours SAP Learning (version Fiori : Background Scheduler, Request Review, Work Inbox) ; paramètre 2007 (revue par l'administrateur) confirmé par résumé de recherche ; interface NWBC des versions classiques et synchronisations préalables : conservées, non confirmées
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Quand vous préparez ou animez une campagne périodique de revue des accès, de la planification à la preuve d’audit.

## Diagnostic rapide

- Dans l’UAR, des responsables hiérarchiques ou des propriétaires de rôle vérifient si l’accès est encore approprié (cours SAP Learning).
- Prérequis : les rôles doivent être importés dans le composant BRM.
- Les demandes sont générées automatiquement par un travail d’arrière-plan selon des critères ; les relecteurs sont des responsables hiérarchiques (demandes triées par utilisateur) ou des propriétaires de rôle (triées par rôle).
- Un relecteur approuve ou retire un accès, ou transfère la ligne ou la demande entière.

## Procédure pas à pas

1. Configurez les paramètres : type de relecteur (responsable ou propriétaire de rôle), revue administrateur oui ou non.
2. Assurez-vous que les synchronisations (dépôt et usage) sont à jour ([[sync-jobs]]).
3. Planifiez la génération des données UAR dans l’outil de planification d’arrière-plan (ou depuis `NWBC` sur les versions classiques) ; les demandes sont créées par relecteur.
4. Si la revue administrateur est active, vérifiez les relecteurs et coordinateurs, corrigez-les si besoin, puis planifiez la mise à jour du workflow pour envoyer les demandes aux relecteurs.
5. Les relecteurs traitent leurs demandes : approuver ou retirer ; les retraits génèrent des actions de déprovisionnement.
6. Traitez les rejets : un responsable peut rejeter des utilisateurs dont il n’est plus responsable ; l’administrateur génère de nouvelles demandes après correction des données de relecteur.
7. Suivez l’avancement, relancez les relecteurs, clôturez et exportez la preuve (rapport d’historique UAR).

## Pièges fréquents

- Lancer la campagne avec des données de relecteur obsolètes : demandes mal acheminées et rejets.
- Ne pas importer les rôles dans BRM au préalable.
- Oublier de planifier la mise à jour du workflow : les demandes restent chez l’administrateur.
- Clôturer sans exporter la preuve.

## Vérification

- Toutes les demandes ont une décision enregistrée.
- Les retraits approuvés sont effectifs dans les systèmes cibles.
- La preuve (rapport d’historique, dates, relecteurs) est archivée.

## Fiches liées

[[brm]] · [[mitigation]] · [[sync-jobs]] · [[grc-overview]]
