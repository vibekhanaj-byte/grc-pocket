---
id: ws-train
type: methode
lang: fr
modes: [roles, grc]
domaine: equipe
titre: "Former l’équipe : plan d’intégration"
resume: "Amener un nouveau collègue à l’autonomie."
mots_cles: ["formation", "intégration", "plan", "équipe", "montée en compétence"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: []
objets: []
tables: []
liens_internes: [pfcg-single, missing-auth]
sources: []
confiance: a-verifier
# À confirmer: contenu de méthode (aucune affirmation technique SAP) : pas de source SAP applicable
last_reviewed: '2026-12-07'
---

## Objectif

Amener un nouveau collègue à traiter seul des tickets simples d’autorisation en quatre semaines.

## Préparation

- Un système bac à sable et un utilisateur de test (ex. TEST_USER01).
- Un parrain désigné et un créneau hebdomadaire de revue.
- Une sélection de tickets passés, anonymisés.

## Déroulé minuté

1. **Semaine 1 (1 h 00 par jour de théorie, le reste en pratique)** : concepts (utilisateurs, rôles, profils, objets) ; travaux pratiques `SU01`, `PFCG`, `SU53`, `SUIM` dans le bac à sable.
2. **Semaine 2 (30 min de revue par jour)** : tickets en observation, traces, bases de `SU24`.
3. **Semaine 3 (30 min de revue par jour)** : architecture Fiori, tickets de tuiles, bases de GRC (analyse et demandes d’accès).
4. **Semaine 4 (15 min de revue par ticket)** : traite seul des tickets simples ; le parrain relit chaque changement avant le transport.
5. **Chaque mois (30 min)** : revue de cas intéressants, à ajouter à cette application (Mes notes).

## Livrables

- Checklist d’intégration cochée.
- Trois tickets traités seul et relus.
- Notes personnelles dans l’application.

## Pièges

- Donner des droits de production dès la semaine 1.
- Former uniquement sur la théorie : sans tickets réels, rien ne s’ancre.
- Supprimer la relecture trop tôt : les erreurs de rôle se paient en production.
