---
id: tpl-done
type: modele
lang: fr
modes: [roles]
domaine: modeles
titre: "Résolu"
resume: "Message de clôture avec consigne de test."
mots_cles: ["modèle de message", "clôture", "résolu", "SU53"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: []
objets: []
tables: []
liens_internes: [tpl-info, tpl-approval]
sources: []
confiance: a-verifier
# À confirmer: modèle de message : aucune affirmation technique SAP, pas de source applicable
last_reviewed: '2026-12-07'
---

## Contexte d’usage

Clôture d’un ticket une fois l’autorisation ajoutée (rôle modifié ou transport importé).

## Texte FR

```template
Bonjour,

L’autorisation a été ajoutée via [rôle / transport]. Merci de vous déconnecter puis de vous reconnecter (ou d’actualiser le lanceur et de vider le cache du navigateur), puis de réessayer.

Si le problème persiste, répondez avec une nouvelle capture de SU53 et nous rouvrirons le ticket.

Cordialement,
```

## Texte EN

```template
Hello,

The authorization has been added via [role / transport]. Please log off and log on again (or refresh the launcher and clear the browser cache), then try again.

If the problem persists, reply with a new SU53 screenshot and we will reopen the ticket.

Kind regards,
```
