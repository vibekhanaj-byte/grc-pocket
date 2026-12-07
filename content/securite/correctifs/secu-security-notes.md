---
id: secu-security-notes
type: procedure
lang: fr
modes: [securite]
domaine: correctifs
titre: "Notes de sécurité SAP : processus de traitement"
resume: "Suivre le Patch Day, évaluer l’exposition et appliquer les correctifs avec preuve."
mots_cles: ["patch day", "notes de sécurité", "snote", "cvss", "correctif", "vulnérabilité"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: [SNOTE]
objets: []
tables: []
liens_internes: [secu-audit-evidence, secu-code-scanner]
sources:
  - https://support.sap.com/en/my-support/knowledge-base/security-notes-news.html
confiance: recherche
# À confirmer: Patch Day le deuxième mardi du mois, notes avec priorité et score CVSS confirmés par résumé de recherche des bulletins SAP ; procédure SNOTE non confirmée par une source lue
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Chaque mois, après la publication des notes de sécurité, pour décider de ce qui s’applique à votre paysage. Cette fiche s’appuie sur des pratiques et sur la documentation générale SAP ; aucune source officielle n’a encore été consultée pour la version actuelle.

## Diagnostic rapide

- SAP publie ses notes de sécurité selon un calendrier mensuel (le « Patch Day »).
- Chaque note indique les composants et versions concernés et un score de gravité (CVSS).
- `SNOTE` permet d’implémenter les corrections applicables sous forme de correctifs de code.

## Procédure pas à pas

1. Récupérez la liste mensuelle des notes de sécurité sur le portail de support SAP.
2. Filtrez par composants et versions réellement installés dans votre paysage.
3. Priorisez par score de gravité et par exposition (système accessible depuis Internet ou non).
4. Pour chaque note retenue, lisez les prérequis et les actions manuelles.
5. Implémentez dans DEV avec `SNOTE`, testez, puis transportez selon votre processus.
6. Pour les corrections hors `SNOTE` (noyau, support packages), planifiez la fenêtre avec Basis.
7. Consignez le statut de chaque note : appliquée, non applicable, reportée avec justification.

## Pièges fréquents

- Traiter toutes les notes sans filtrer : charge ingérable.
- Appliquer en production sans passer par DEV et test.
- Oublier les actions manuelles décrites dans la note.
- Ne pas tracer les notes « non applicables » : l’audit demande le raisonnement.

## Vérification

- Un registre mensuel liste chaque note et sa décision.
- Les notes critiques sont appliquées dans le délai de votre politique.
- Les systèmes exposés sont traités en premier.

## Fiches liées

[[secu-audit-evidence]] · [[secu-code-scanner]]
