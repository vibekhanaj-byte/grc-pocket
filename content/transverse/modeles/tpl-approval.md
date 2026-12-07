---
id: tpl-approval
lang: fr
modes: [roles, grc]
domaine: modeles
titre: "Approbation requise"
resume: "Quand la correction nécessite une approbation du métier."
mots_cles: ["modèle de message", "approbation", "responsable", "propriétaire de rôle"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: []
objets: []
tables: []
liens_internes: [tpl-info, tpl-done]
sources: []
confiance: a-verifier
# À confirmer: modèle de message : aucune affirmation technique SAP, pas de source applicable
last_reviewed: '2026-12-07'
---

```template
Bonjour,

Nous avons identifié l’autorisation manquante : [objet / activité / valeur organisationnelle]. Elle fait partie du rôle [NOM DU RÔLE], dont le propriétaire est [PROPRIÉTAIRE DU RÔLE].

Son attribution demande une approbation. Merci de soumettre une demande d’accès pour ce rôle dans GRC (ou de demander à votre responsable de l’approuver ici). Une fois approuvée, l’accès sera provisionné sous [DÉLAI].

Cordialement,
```
