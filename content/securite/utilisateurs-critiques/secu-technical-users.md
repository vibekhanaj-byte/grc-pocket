---
id: secu-technical-users
lang: fr
modes: [securite]
domaine: utilisateurs-critiques
titre: "Comptes techniques : propriétaire, type et droits minimaux"
resume: "Cadrer les comptes utilisés par les interfaces et les jobs, sans les laisser devenir des super-utilisateurs."
mots_cles: ["compte technique", "système", "communication", "interface", "mot de passe", "propriétaire"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: [SU01, SUIM, STAUTHTRACE]
objets: [S_RFC]
tables: [USR02]
liens_internes: [user-types, secu-rfc-hardening, secu-sap-all-review]
sources: []
confiance: a-verifier
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Pour inventorier et assainir les comptes de type système ou communication utilisés par les interfaces. Cette fiche s’appuie sur des pratiques et sur la documentation générale SAP ; aucune source officielle n’a encore été consultée pour la version actuelle.

## Diagnostic rapide

- Les types Système et Communication ne servent pas à la connexion interactive.
- Un compte technique sans propriétaire et sans trace d’usage est un risque.
- Leur mot de passe ne suit pas toujours la même expiration que celui des comptes nominatifs.

## Procédure pas à pas

1. Listez les comptes par type avec `SUIM` ou `SU01`.
2. Attribuez un propriétaire et un motif à chaque compte.
3. Vérifiez le type : un compte de type Dialogue utilisé par une interface est un écart.
4. Relevez les rôles ; remplacez les profils larges par des rôles ciblés.
5. Validez les droits avec une trace `STAUTHTRACE` sur le trafic réel.
6. Stockez les mots de passe dans un coffre et planifiez leur rotation coordonnée.
7. Revoyez la liste à échéance fixe.

## Pièges fréquents

- Un compte partagé entre plusieurs interfaces.
- Changer un mot de passe sans prévenir l’interface.
- Compte de type Dialogue pour un traitement automatique.
- Aucun propriétaire connu après un départ.

## Vérification

- Chaque compte technique a propriétaire, type correct et rôles minimaux.
- Les mots de passe sont en coffre.
- La revue est datée.

## Fiches liées

[[user-types]] · [[secu-rfc-hardening]] · [[secu-sap-all-review]]
