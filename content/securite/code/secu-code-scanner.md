---
id: secu-code-scanner
lang: fr
modes: [securite]
domaine: code
titre: "Analyse de sécurité du code ABAP : ATC et Code Inspector"
resume: "Détecter les failles dans le code spécifique avant mise en production."
mots_cles: ["atc", "sci", "code inspector", "abap test cockpit", "code vulnerability", "analyse statique"]
niveau: avance
releases: [S/4 on-prem, RISE]
tcodes: [ATC, SCI]
objets: [S_DEVELOP]
tables: []
liens_internes: [secu-custom-code-auth, secu-security-notes]
sources: []
confiance: a-verifier
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Quand votre projet contient du code spécifique (Z) et que vous voulez un contrôle automatique de sécurité dans le cycle de transport. Cette fiche s’appuie sur des pratiques et sur la documentation générale SAP ; aucune source officielle n’a encore été consultée pour la version actuelle.

## Diagnostic rapide

- L’ABAP Test Cockpit (`ATC`) exécute des jeux de vérifications sur le code ; `SCI` est l’outil historique Code Inspector.
- Des vérifications de sécurité (par exemple autorisations manquantes ou injections) peuvent faire partie des variantes, selon votre version et vos licences.
- Le résultat se lit en constats classés par priorité.

## Procédure pas à pas

1. Demandez à Basis quelle variante `ATC` est configurée dans votre paysage.
2. Vérifiez qu’une variante comprend les contrôles de sécurité disponibles dans votre version.
3. Lancez une exécution sur un paquet de développement représentatif.
4. Triez les constats : à corriger, à justifier, faux positif.
5. Créez une exception documentée pour chaque faux positif, avec approbateur.
6. Intégrez le contrôle avant la libération des transports si votre processus le permet.
7. Suivez le nombre de constats ouverts par mois.

## Pièges fréquents

- Ne regarder que le nombre de constats : leur gravité compte plus.
- Exemptions accordées sans trace.
- Lancer l’analyse seulement avant la mise en production.
- Supposer que l’analyse remplace une relecture humaine.

## Vérification

- Une exécution récente existe avec un rapport archivé.
- Les constats critiques sont corrigés ou justifiés.
- Le contrôle fait partie du processus de transport.

## Fiches liées

[[secu-custom-code-auth]] · [[secu-security-notes]]
