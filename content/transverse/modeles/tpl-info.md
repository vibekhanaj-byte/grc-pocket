---
id: tpl-info
type: modele
lang: fr
modes: [roles]
domaine: modeles
titre: "Informations complémentaires nécessaires"
resume: "Demander exactement ce qu’il vous faut."
mots_cles: ["modèle de message", "informations", "SU53", "diagnostic"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: []
objets: []
tables: []
liens_internes: [missing-auth, tpl-done]
sources: []
confiance: a-verifier
# À confirmer: modèle de message : aucune affirmation technique SAP, pas de source applicable
last_reviewed: '2026-12-07'
---

## Contexte d’usage

Premier message à un utilisateur qui signale un refus d’autorisation sans fournir de détail. À envoyer avant toute analyse.

## Texte FR

```template
Bonjour,

Merci pour votre demande. Pour analyser le problème d’autorisation, merci de :
1. Reproduire l’erreur.
2. Juste après, saisir /nSU53 dans le champ de commande et nous envoyer une capture d’écran.
3. Nous indiquer la transaction ou l’application Fiori, le système et le mandant, ce que vous vouliez faire (créer, modifier, afficher) et pour quelle société ou division.

Dès réception, nous analyserons et reviendrons vers vous.

Cordialement,
```

## Texte EN

```template
Hello,

Thank you for your request. To analyse the authorization issue, please:
1. Reproduce the error.
2. Right after it, type /nSU53 in the command field and send us a screenshot.
3. Tell us the transaction or Fiori app, the system and client, what you wanted to do (create, change, display) and for which company code or plant.

Once we have it, we will analyse and get back to you.

Kind regards,
```
