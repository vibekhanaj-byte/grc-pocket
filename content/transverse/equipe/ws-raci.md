---
id: ws-raci
lang: fr
modes: [roles, grc]
domaine: equipe
titre: "RACI de la gestion des autorisations"
resume: "Qui décide, qui construit, qui contrôle."
mots_cles: ["RACI", "gouvernance", "responsabilités", "contrôle interne", "autorisations"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: []
objets: []
tables: []
liens_internes: [ws-role-design, uar]
sources: []
confiance: a-verifier
# À confirmer: contenu de méthode (aucune affirmation technique SAP) : pas de source SAP applicable
last_reviewed: '2026-12-07'
---

| Activité | Responsable métier | Équipe sécurité | Contrôle interne |
| --- | --- | --- | --- |
| Définir le contenu des rôles | A | R | C |
| Construire et tester les rôles | C | A/R | I |
| Approuver une demande d’accès | A/R | C | I |
| Jeu de règles SoD | C | R | A |
| Contrôles compensatoires | A/R | C | C |
| Revues d’accès | R | R (administration) | A |

> [!NOTE]
> Répartition d’exemple : alignez-la sur votre modèle de gouvernance. (R = réalise, A = rend compte, C = consulté, I = informé.)
