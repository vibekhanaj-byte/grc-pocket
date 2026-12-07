---
id: tpl-approval
type: modele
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

## Contexte d’usage

L’autorisation manquante est identifiée, mais son attribution demande une approbation (rôle sensible, propriétaire de rôle, workflow d’accès).

## Texte FR

```template
Bonjour,

Nous avons identifié l’autorisation manquante : [objet / activité / valeur organisationnelle]. Elle fait partie du rôle [NOM DU RÔLE], dont le propriétaire est [PROPRIÉTAIRE DU RÔLE].

Son attribution demande une approbation. Merci de soumettre une demande d’accès pour ce rôle dans GRC (ou de demander à votre responsable de l’approuver ici). Une fois approuvée, l’accès sera provisionné sous [DÉLAI].

Cordialement,
```

## Texte EN

```template
Hello,

We identified the missing authorization: [object / activity / organizational value]. It belongs to the role [ROLE NAME], owned by [ROLE OWNER].

Granting it requires approval. Please submit an access request for this role in GRC (or ask your manager to approve it here). Once approved, access will be provisioned within [TIMEFRAME].

Kind regards,
```
