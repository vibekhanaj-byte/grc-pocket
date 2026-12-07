---
id: ws-raci
type: methode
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

## Objectif

Clarifier qui décide, qui construit et qui contrôle dans la gestion des autorisations.

## Préparation

- Organigramme des équipes métier, sécurité et contrôle interne.
- Liste des activités courantes : définition des rôles, demandes d’accès, SoD, revues d’accès.
- Le modèle de gouvernance existant, à confronter à la matrice d’exemple ci-dessous.

## Déroulé minuté

1. **10 min** : présenter les activités et la légende (R = réalise, A = rend compte, C = consulté, I = informé).
2. **20 min** : remplir la matrice activité par activité avec les trois parties.
3. **10 min** : trancher les activités sans « A » unique ou sans « R ».
4. **5 min** : planifier la publication et la revue annuelle de la matrice.

| Activité | Responsable métier | Équipe sécurité | Contrôle interne |
| --- | --- | --- | --- |
| Définir le contenu des rôles | A | R | C |
| Construire et tester les rôles | C | A/R | I |
| Approuver une demande d’accès | A/R | C | I |
| Jeu de règles SoD | C | R | A |
| Contrôles compensatoires | A/R | C | C |
| Revues d’accès | R | R (administration) | A |

> [!NOTE]
> Répartition d’exemple : alignez-la sur votre modèle de gouvernance.

## Livrables

- Matrice RACI validée par les trois parties.
- Liste des activités sans responsable à traiter.

## Pièges

- Deux « A » sur la même ligne : personne ne rend vraiment compte.
- Placer l’équipe sécurité comme approbateur des accès métier : elle ne connaît pas le besoin.
- Ne pas publier la matrice : elle n’est consultée qu’en cas de litige.
