---
id: role-design-principles
type: procedure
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

## Quand utiliser cette fiche

Lors de la revue d’un nouveau rôle ou d’un rôle modifié, avant son transport en production.

## Diagnostic rapide

- Le moindre privilège : valeurs exactes, jokers seulement s’ils sont justifiés et documentés.
- Rôles simples par tâche, composites (ou rôles métier) par fonction.
- Pas de conflit de séparation des tâches à l’intérieur d’un rôle simple.
- Les niveaux organisationnels passent par la dérivation, pas par des copies de rôles.

## Procédure pas à pas

1. Vérifiez que le rôle est lié à une tâche précise et qu’il a un propriétaire nommé.
2. Relisez les valeurs : aucun `*` non justifié, activités minimales.
3. Contrôlez la séparation de la consultation et de la maintenance ([[display-role]]).
4. Comptez les objets « Manual » : s’ils sont nombreux, corrigez `SU24` plutôt que le rôle ([[su24]]).
5. Lancez l’analyse de séparation des tâches et des accès critiques.
6. Vérifiez que Fiori et SAP GUI donnent les mêmes droits back-end pour la même tâche.
7. Rattachez la demande de changement à un ticket avant transport.

## Pièges fréquents

- Valider un rôle parce qu’il fonctionne, sans relire ses valeurs.
- Copier un rôle par société au lieu de dériver.
- Rôle sans propriétaire : personne ne peut approuver un changement.
- Accepter des exceptions sans trace écrite.

## Vérification

- Le propriétaire du rôle est documenté.
- L’analyse SoD est propre ou les conflits sont mitigés et documentés.
- Chaque changement est traçable jusqu’à un ticket.

## Fiches liées

[[composite]] · [[derived]] · [[pfcg-single]] · [[su24]]
