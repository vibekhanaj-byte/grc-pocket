---
id: secu-tls-strust
lang: fr
modes: [securite]
domaine: communication
titre: "Certificats et chiffrement : STRUST et ICM"
resume: "Où sont les certificats du système, quand ils expirent, et ce que le serveur accepte comme connexions."
mots_cles: ["strust", "tls", "https", "certificat", "pse", "smicm", "expiration"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: [STRUST, SMICM, SM59]
objets: []
tables: []
liens_internes: [secu-icf-services, secu-gateway-acl]
sources: []
confiance: a-verifier
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Avant l’expiration d’un certificat, ou pour vérifier que les accès HTTP passent bien en HTTPS. Cette fiche s’appuie sur des pratiques et sur la documentation générale SAP ; aucune source officielle n’a encore été consultée pour la version actuelle.

## Diagnostic rapide

- `STRUST` gère les environnements de sécurité (PSE) et les certificats associés.
- `SMICM` montre les services actifs du serveur HTTP et leurs ports.
- Les destinations `SM59` HTTPS s’appuient sur ces certificats.

## Procédure pas à pas

1. Ouvrez `STRUST` et listez les PSE utilisés par le système.
2. Pour chaque certificat, relevez l’émetteur et la date de fin de validité.
3. Planifiez le renouvellement bien avant l’échéance, avec le propriétaire du service.
4. Dans `SMICM`, listez les services actifs ; repérez les ports HTTP non chiffrés.
5. Vérifiez dans `SM59` les destinations HTTPS et leur PSE.
6. Testez une connexion après chaque renouvellement.
7. Notez dates et responsables dans votre calendrier de contrôle.

## Pièges fréquents

- Laisser expirer un certificat : l’interface tombe sans alerte claire.
- Importer la chaîne sans la racine nécessaire.
- Garder un port HTTP ouvert « pour les tests ».
- Modifier un PSE sans sauvegarde préalable.

## Vérification

- Aucun certificat n’expire sans renouvellement planifié.
- Les accès utilisateurs passent en HTTPS.
- Les destinations HTTPS se connectent après changement.

## Fiches liées

[[secu-icf-services]] · [[secu-gateway-acl]]
