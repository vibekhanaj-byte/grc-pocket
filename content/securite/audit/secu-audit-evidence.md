---
id: secu-audit-evidence
type: procedure
lang: fr
modes: [securite]
domaine: audit
titre: "Dossier de preuves d’audit : que fournir et comment"
resume: "Les extraits systèmes les plus demandés par un auditeur et la façon de les produire proprement."
mots_cles: ["audit", "preuve", "evidence", "capture", "rsusr003", "itgc", "dossier"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: [RSUSR003, RSAU_READ_LOG, SUIM, RZ11]
objets: []
tables: []
liens_internes: [secu-standard-users, secu-password-policy, secu-audit-log-setup]
sources:
  - https://help.sap.com/docs/SAP_NETWEAVER_700/12a2bc096c53101493cef874af478673/3ecdaccbedc411d3a6510000e835363f.html
  - https://help.sap.com/docs/ABAP_PLATFORM_BW4HANA/280f016edb8049e998237fcbd80558e7/74406e80420e483fba6107bbc56718af.html
confiance: recherche
# À confirmer: RSUSR003 (vérification de SAP* et des mots de passe standard) lu dans l'aide « Protecting Standard Users » ; RSAU_CONFIG lu, RSAU_READ_LOG par résumé de recherche ; forme de la preuve (système, mandant, date, auteur, reproductibilité), SUIM et RZ11 comme sources de preuve : conservés, non confirmés par une page lue
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Avant une mission d’audit informatique, pour préparer à l’avance les extraits les plus demandés. Cette fiche s’appuie sur des pratiques et sur la documentation générale SAP ; aucune source officielle n’a encore été consultée pour la version actuelle.

## Diagnostic rapide

- Les demandes courantes portent sur les utilisateurs livrés, la politique de mot de passe, les accès critiques et la journalisation.
- Une preuve doit montrer le système, le client, la date et l’auteur de l’extraction.
- Les extraits doivent être reproductibles.

## Procédure pas à pas

1. Demandez la liste des contrôles et des périodes couverts par l’audit.
2. Pour chaque contrôle, listez la transaction ou le rapport qui produit la preuve.
3. Exécutez-les avec un compte nominatif dédié aux extractions.
4. Capturez l’écran avec la date, le système et le client visibles, ou exportez la liste.
5. Nommez les fichiers selon le contrôle et la date.
6. Faites relire par le propriétaire du contrôle avant envoi.
7. Archivez le dossier pour l’exercice suivant.

## Pièges fréquents

- Fournir une capture sans date ni système.
- Extraire depuis un système de test par erreur.
- Envoyer des données personnelles inutiles.
- Changer la configuration juste avant l’audit sans la documenter.

## Vérification

- Chaque contrôle a une preuve datée et traçable.
- Les extraits sont reproductibles.
- Le dossier est archivé et son accès restreint.

## Fiches liées

[[secu-standard-users]] · [[secu-password-policy]] · [[secu-audit-log-setup]]
