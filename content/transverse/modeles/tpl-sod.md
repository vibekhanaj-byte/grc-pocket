---
id: tpl-sod
type: modele
lang: fr
modes: [roles, grc]
domaine: modeles
titre: "Conflit de séparation des tâches détecté"
resume: "Expliquer le risque sans jargon."
mots_cles: ["modèle de message", "SoD", "conflit", "mitigation", "accès d'urgence"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: []
objets: []
tables: []
liens_internes: [mitigation, ara-run, tpl-reject]
sources: []
confiance: a-verifier
# À confirmer: modèle de message : aucune affirmation technique SAP, pas de source applicable
last_reviewed: '2026-12-07'
---

## Contexte d’usage

Une demande d’accès crée un conflit de séparation des tâches ; on présente les options au demandeur et à son responsable.

## Texte FR

```template
Bonjour,

Avant d’accorder cet accès, nous avons lancé une analyse de risques. Ajouter [RÔLE] vous permettrait à la fois de [FONCTION A] et de [FONCTION B], ce qui constitue un risque de séparation des tâches ([ID DU RISQUE], niveau [NIVEAU]).

Options :
1. Un autre membre de l’équipe réalise [FONCTION B].
2. Accès limité dans le temps, avec un contrôle compensatoire approuvé par [PROPRIÉTAIRE DU CONTRÔLE].
3. Accès d’urgence (firefighter) pour une tâche ponctuelle, avec revue des journaux.

Merci de nous dire quelle option votre responsable approuve.

Cordialement,
```

## Texte EN

```template
Hello,

Before granting this access, we ran a risk analysis. Adding [ROLE] would let you both [FUNCTION A] and [FUNCTION B], which is a segregation-of-duties risk ([RISK ID], level [LEVEL]).

Options:
1. Another team member performs [FUNCTION B].
2. Time-limited access with a compensating control approved by [CONTROL OWNER].
3. Emergency (firefighter) access for a one-off task, with log review.

Please tell us which option your manager approves.

Kind regards,
```
