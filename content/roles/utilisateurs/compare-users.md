---
id: compare-users
type: procedure
lang: fr
modes: [roles]
domaine: utilisateurs
titre: "« Donne-moi les mêmes accès que mon collègue »"
resume: "À faire de façon contrôlée, sans copier un utilisateur."
mots_cles: ["comparer des utilisateurs", "mêmes accès", "RSUSR050", "SUIM", "copie d'utilisateur"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: [SUIM, RSUSR050, SU01]
objets: []
tables: []
liens_internes: [who-has, mass-users, role-design-principles]
sources:
  - https://help.sap.com/docs/ABAP_PLATFORM_NEW/c6e6d078ab99452db94ed7b3b7bbcccf/12342a299bb21847863aac7894d90564.html
confiance: recherche
# À confirmer: SUIM → Comparaisons et rapport RSUSR050 (variantes utilisateurs, rôles, profils, autorisations ; comparaison entre systèmes) lus dans l'aide SAP ; pratique de gouvernance (demande d'accès par rôle, confirmation du besoin par le responsable, accès obsolètes des collègues) : conservée, non confirmée par une page lue
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Quand un utilisateur ou son responsable demande « les mêmes accès » qu’un collègue.

## Diagnostic rapide

- La copie d’utilisateur reprend aussi les reliquats d’accès et les accès de dépannage.
- Il faut comparer des rôles, pas des profils.
- Le besoin métier doit être confirmé par le responsable : les collègues gardent souvent des accès obsolètes.

## Procédure pas à pas

1. Comparez les deux utilisateurs : `SUIM` → Comparaisons (variante « From Users »), ou le rapport `RSUSR050`. Selon l’aide SAP lue, ce rapport compare deux utilisateurs, rôles (y compris composites), profils ou autorisations, dans le même système ou entre systèmes (destinations RFC `SM59` requises) ; pour un rôle composite, il liste les rôles simples puis compare les objets d’autorisation.
2. Listez l’écart en rôles, pas en profils.
3. Demandez au responsable de confirmer le besoin métier pour chaque rôle manquant.
4. Faites passer chaque rôle manquant par la demande d’accès normale (GRC) pour conserver approbations et contrôles SoD.
5. Conservez la comparaison et les approbations dans le ticket.

## Pièges fréquents

- Copier l’utilisateur avec `SU01` en production : on copie les reliquats et les accès d’urgence.
- Comparer les profils au lieu des rôles.
- Accorder tout l’écart sans validation du besoin.
- Contourner l’approbation parce que « c’est la même chose que Paul ».

## Vérification

- Chaque rôle accordé a une approbation tracée.
- Aucun accès d’urgence n’a été copié.
- Le contrôle SoD est passé sur la combinaison finale.

## Fiches liées

[[who-has]] · [[mass-users]] · [[role-design-principles]]
