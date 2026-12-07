---
id: secu-change-documents
type: procedure
lang: fr
modes: [securite, roles]
domaine: journalisation
titre: "Historique des modifications : documents de modification"
resume: "Retrouver qui a changé un utilisateur, un rôle ou un paramètre, et quand."
mots_cles: ["documents de modification", "cdhdr", "cdpos", "scdo", "ush02", "ush04", "historique", "qui a changé"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: [SUIM, SCDO, SE16N]
objets: []
tables: [CDHDR, CDPOS, USH02, USH04]
liens_internes: [secu-audit-log-setup, who-has]
sources:
  - https://help.sap.com/docs/SUPPORT_CONTENT/abap/3353523714.html
  - https://help.sap.com/doc/saphelp_nw73ehp1/7.31.19/en-US/48/d8ff19f63a3e49e10000000a421937/content.htm
confiance: recherche
# À confirmer: CDHDR (en-tête) et CDPOS (ancienne/nouvelle valeur par champ), SCDO (objets de documents de modification), consultation via SE16 : confirmés par résumé de recherche, pages non lues ; USH02/USH04 et consultation par SUIM : non confirmés, conservés
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Quand on doit expliquer une modification d’accès : « qui a ajouté ce rôle et à quelle date ? ». Cette fiche s’appuie sur des pratiques et sur la documentation générale SAP ; aucune source officielle n’a encore été consultée pour la version actuelle.

## Diagnostic rapide

- Les modifications de nombreux objets sont enregistrées dans les tables d’en-têtes `CDHDR` et de lignes `CDPOS`.
- Pour les utilisateurs, les historiques sont aussi consultables via `SUIM` (documents de modification).
- Les tables `USH02` et `USH04` contiennent des historiques liés aux utilisateurs.

## Procédure pas à pas

1. Précisez l’objet : utilisateur, rôle, profil.
2. Ouvrez `SUIM` et choisissez la liste des documents de modification correspondante.
3. Renseignez la période et l’utilisateur ou le rôle concerné.
4. Relevez pour chaque ligne : date, auteur de la modification, ancienne et nouvelle valeur.
5. Si la période est ancienne, vérifiez la durée de conservation avec l’équipe Basis.
6. Pour un objet non couvert, cherchez son objet de modification dans `SCDO`.
7. Joignez l’extrait au ticket ou au dossier d’audit.

## Pièges fréquents

- Chercher dans `SE16N` sans filtre : tables volumineuses.
- Oublier que l’auteur peut être un utilisateur technique ou un transport.
- Supposer que tout est journalisé : vérifiez l’objet de modification.
- Exporter des données personnelles sans nécessité.

## Vérification

- Vous pouvez nommer l’auteur, la date et la valeur avant/après.
- La période demandée est couverte.
- L’extrait est archivé dans le bon dossier.

## Fiches liées

[[secu-audit-log-setup]] · [[who-has]]
