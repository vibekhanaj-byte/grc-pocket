---
id: role-design-principles
type: methode
lang: fr
modes: [roles]
domaine: pfcg
titre: "Principes de conception des rôles (la liste de contrôle du relecteur)"
resume: "Ce qu’il faut exiger dans chaque revue de rôle."
mots_cles: ["conception", "moindre privilège", "revue de rôle", "SoD", "propriétaire de rôle"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: [PFCG, SU24]
objets: []
tables: []
liens_internes: [composite, derived, pfcg-single, su24]
sources: []
confiance: a-verifier
# À confirmer: principes de gouvernance issus de pratiques courantes ; aucune page SAP publique ne les énonce comme règles : à valider avec votre gouvernance
last_reviewed: '2026-12-07'
---

## Objectif

Disposer d’une liste de contrôle commune pour relire chaque rôle nouveau ou modifié avant son transport en production.

## Préparation

- Le rôle à relire, son ticket de changement et le nom de son propriétaire.
- L’accès à l’analyse de séparation des tâches et des accès critiques.
- La convention de nommage et les principes de gouvernance de votre organisation.

## Déroulé minuté

1. **5 min** : vérifier que le rôle est lié à une tâche précise et qu’il a un propriétaire nommé.
2. **10 min** : relire les valeurs : aucun `*` non justifié, activités minimales (moindre privilège).
3. **5 min** : contrôler la séparation de la consultation et de la maintenance ([[display-role]]).
4. **10 min** : compter les objets « Manual » ; s’ils sont nombreux, corriger `SU24` plutôt que le rôle ([[su24]]).
5. **10 min** : lancer l’analyse de séparation des tâches et des accès critiques.
6. **5 min** : vérifier que Fiori et SAP GUI donnent les mêmes droits back-end pour la même tâche.
7. **5 min** : rattacher la demande de changement à un ticket avant le transport.

## Livrables

- Rôle relu, avec un propriétaire documenté.
- Analyse SoD propre, ou conflits mitigés et documentés.
- Trace écrite de chaque exception acceptée.

## Pièges

- Valider un rôle parce qu’il fonctionne, sans relire ses valeurs.
- Copier un rôle par société au lieu de dériver : les niveaux organisationnels passent par la dérivation ([[derived]]).
- Rôle sans propriétaire : personne ne peut approuver un changement.
- Accepter des exceptions sans trace écrite.

Ces principes sont des bonnes pratiques de gouvernance, non des règles énoncées par SAP : à valider avec votre gouvernance. Voir aussi [[composite]] et [[pfcg-single]].
