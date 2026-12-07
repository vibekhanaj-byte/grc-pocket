---
id: grc-overview
type: reference
lang: fr
modes: [grc]
domaine: architecture
titre: "GRC Access Control : les cinq modules"
resume: "Qui fait quoi dans SAP Access Control."
mots_cles: ["Access Control", "ARA", "ARM", "BRM", "EAM", "UAR", "modules"]
niveau: intermediaire
releases: [GRC 12.0]
tcodes: [NWBC, SPRO]
objets: []
tables: []
liens_internes: [ara-run, brm, uar, msmp, eam]
sources:
  - https://learning.sap.com/courses/exploring-the-fundamentals-of-sap-system-security/describing-sap-access-control_d8e2aac1-e2ff-4d2e-ae86-d06fcfaa1f85
confiance: recherche
# À confirmer: analyse et remédiation des risques, provisionnement par workflow, gestion des rôles, accès d'urgence et revue des accès confirmés par le cours SAP Learning lu ; sigles ARA/ARM/BRM/EAM/UAR, point d'entrée NWBC (ou lanceur Fiori GRC sur les versions récentes) et chemin SPRO : conservés, non confirmés par la page lue
last_reviewed: '2026-12-07'
---

SAP Access Control regroupe plusieurs processus qui fonctionnent ensemble : analyse et remédiation des risques, provisionnement (demandes d’accès avec workflow), gestion des rôles, accès d’urgence, et revues d’accès (cours SAP Learning).

| Module | Rôle |
| --- | --- |
| ARA — Access Risk Analysis | Règles de séparation des tâches et d’accès critiques, analyse des risques, mitigation |
| ARM — Access Request Management | Demandes, approbations (workflow MSMP), provisionnement |
| BRM — Business Role Management | Cycle de vie des rôles : conception, contrôle des risques, approbation, génération |
| EAM — Emergency Access Management | Identifiants d’urgence (firefighter), journaux, revue des journaux |
| UAR / revue SoD | Revues périodiques des accès utilisateurs et de la séparation des tâches |

Point d’entrée classique : `NWBC` (GRC 10/12) ; sur les versions récentes, le lanceur Fiori GRC peut le remplacer (à confirmer). Configuration : `SPRO` → Governance, Risk and Compliance → Access Control (chemin à confirmer pour votre version).

Le cours indique aussi que le moteur d’analyse est intégré au workflow de provisionnement et à la gestion des rôles, pour repérer les risques avant d’accorder l’accès en production.
