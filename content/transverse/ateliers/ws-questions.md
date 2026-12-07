---
id: ws-questions
type: methode
lang: fr
modes: [roles, grc]
domaine: ateliers
titre: "Questions de découverte pour les responsables métier"
resume: "Les questions qui font apparaître les vrais besoins."
mots_cles: ["atelier", "questions", "responsable métier", "besoins", "rôles"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: []
objets: []
tables: []
liens_internes: [ws-role-design, ws-sod]
sources: []
confiance: a-verifier
# À confirmer: contenu de méthode (aucune affirmation technique SAP) : pas de source SAP applicable
last_reviewed: '2026-12-07'
---

## Objectif

Collecter auprès du métier tout ce qui sert à concevoir un rôle juste : tâches, périmètre organisationnel, séparations de tâches, propriétaire.

## Préparation

- Identifier le poste ou le processus concerné et son responsable métier.
- Extraire, si possible, les applications réellement utilisées (données d’usage) pour confronter les réponses.
- Prévoir 45 minutes avec un animateur et un scribe.

## Déroulé minuté

1. **5 min** : rappeler l’objectif et ce qui sera décidé.
2. **15 min** : tâches du poste (quotidiennes, mensuelles, clôture annuelle) ; qui crée, qui consulte, qui approuve ou libère.
3. **10 min** : périmètre organisationnel (sociétés, divisions, organisations commerciales, centres de coûts) et besoins temporaires.
4. **10 min** : tâches qui ne doivent jamais être faites par la même personne ; contraintes réglementaires (SOX, RGPD, droit local) ; usage Fiori, SAP GUI ou mobile.
5. **5 min** : nommer le propriétaire du rôle et valider les prochaines dates.

## Questions à poser

- Quelles tâches ce poste réalise-t-il chaque jour, chaque mois, à la clôture annuelle ?
- Quelles sociétés, divisions, organisations commerciales, centres de coûts sont concernés ?
- Qui doit **créer**, qui doit seulement **consulter**, qui **approuve ou libère** ?
- Quelles tâches ne doivent jamais être faites par la même personne ?
- Y a-t-il des besoins temporaires (clôture, audits, projets) ? → accès limité dans le temps ou accès d’urgence.
- Quels rapports utilisez-vous vraiment ? (Les données d’usage valent mieux que la mémoire.)
- Fiori, SAP GUI, ou les deux ? Usage mobile ?
- Qui est propriétaire de ce rôle et approuve les changements futurs ?
- Y a-t-il des contraintes réglementaires (SOX, RGPD, droit local) ?

## Livrables

- Liste des tâches par poste, avec le niveau d’accès (créer, consulter, approuver).
- Périmètre organisationnel validé par le métier.
- Liste des conflits de séparation des tâches à traiter.
- Nom du propriétaire du rôle.

## Pièges

- Se fier à la mémoire des participants : confrontez toujours leurs réponses aux données d’usage.
- Oublier les besoins périodiques (clôture, audit) : ils reviennent ensuite en tickets urgents.
- Quitter l’atelier sans propriétaire du rôle nommé : personne n’approuvera les changements.
- Parler en termes techniques : décrivez les tâches avec les mots du métier.
