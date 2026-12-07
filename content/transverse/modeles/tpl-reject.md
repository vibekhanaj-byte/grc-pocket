---
id: tpl-reject
lang: fr
modes: [roles]
domaine: modeles
titre: "Demande refusée (politique)"
resume: "Refuser poliment et proposer une voie."
mots_cles: ["modèle de message", "refus", "politique", "accès d'urgence", "critique"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: []
objets: []
tables: []
liens_internes: [tpl-sod, critical]
sources: []
confiance: a-verifier
# À confirmer: modèle de message : aucune affirmation technique SAP, pas de source applicable
last_reviewed: '2026-12-07'
---

```template
Bonjour,

Nous ne pouvons pas accorder [ACCÈS] en production, car il est classé critique par notre politique d’autorisation ([raison, par exemple : permet de modifier des données en débogage]).

Si vous en avez besoin pour une correction urgente, demandez un accès d’urgence (firefighter), limité dans le temps et journalisé. Pour un besoin durable, nous pouvons étudier votre demande avec votre responsable et le propriétaire du rôle.

Cordialement,
```
