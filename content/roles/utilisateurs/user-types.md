---
id: user-types
type: procedure
lang: fr
modes: [roles]
domaine: utilisateurs
titre: "Quel type d’utilisateur créer ?"
resume: "Dialogue, Système, Communication, Service, Référence."
mots_cles: ["type d'utilisateur", "dialogue", "système", "communication", "service", "référence"]
niveau: debutant
releases: [S/4 on-prem, RISE]
tcodes: [SU01]
objets: []
tables: []
liens_internes: [critical, ref-tables]
sources:
  - https://help.sap.com/docs/SAP_NETWEAVER_700/12a2bc096c53101493cef874af478673/3d3272396ace5534e10000000a11405a.html
confiance: recherche
# À confirmer: les cinq types et leur finalité lus dans le guide de sécurité SAP ; lettres A/B/C/S/L, expiration du mot de passe (type Système sans expiration, Service sans changement) et règles de mot de passe par type : conservés, non confirmés par la page lue
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Quand vous créez un compte et devez choisir son type : personne réelle, tâche en arrière-plan, appel externe, accès partagé ou utilisateur de référence.

## Diagnostic rapide

- Dialogue : accès interactif individuel.
- Système : traitement en arrière-plan et communication au sein d’un système (utilisateurs RFC pour ALE, Workflow, TMS, CUA).
- Communication : communication sans dialogue pour des appels RFC externes.
- Service : utilisateur de dialogue pour un grand groupe anonyme ; Référence : non nominatif, sans connexion possible, porte des autorisations supplémentaires communes.

## Procédure pas à pas

1. Déterminez qui ou quoi se connecte : une personne, un traitement interne, un appel externe.
2. Pour une personne, choisissez Dialogue (A, d’après la pratique courante).
3. Pour une tâche interne ou une interface entre systèmes SAP, choisissez Système (B) ; pour un appel externe, Communication (C).
4. Réservez Service (S) aux accès anonymes ou partagés, avec des autorisations très restreintes, et rarement.
5. Utilisez Référence (L) seulement pour distribuer des autorisations communes à d’autres utilisateurs.
6. Donnez aux comptes techniques un rôle étroit et un propriétaire nommé.

## Pièges fréquents

- Créer un compte de Dialogue pour une interface : mot de passe expirant, connexions interactives possibles.
- Donner `SAP_ALL` à un utilisateur RFC : constat d’audit classique.
- Utiliser Service pour des personnes identifiables.
- Oublier de documenter le propriétaire d’un compte technique.

## Vérification

- Chaque compte a un type cohérent avec son usage.
- Aucun compte technique n’a de droits larges non justifiés.
- Les comptes de type Service sont rares et listés.

| Type | Connexion | Usage |
| --- | --- | --- |
| Dialogue (A) | Interactive, règles de mot de passe | Personnes |
| Système (B) | Sans dialogue | Tâches d’arrière-plan, RFC interne |
| Communication (C) | Sans dialogue | Appels RFC / API externes |
| Service (S) | Dialogue, partagé | Accès anonyme ou partagé (rarement) |
| Référence (L) | Aucune connexion | Autorisations supplémentaires référencées par d’autres |

## Fiches liées

[[critical]] · [[ref-tables]]
