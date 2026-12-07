---
id: secu-sap-all-review
lang: fr
modes: [securite, roles]
domaine: utilisateurs-critiques
titre: "Revue des détenteurs de SAP_ALL et des profils très larges"
resume: "Retrouver qui détient les profils les plus puissants et décider de les retirer ou de les encadrer."
mots_cles: ["sap_all", "sap_new", "profil", "suim", "rsusr002", "s_user_pro", "pare-feu"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: [SUIM, RSUSR002, SU01]
objets: [S_USER_PRO]
tables: [UST04]
liens_internes: [critical, secu-standard-users, mass-users]
sources: []
confiance: a-verifier
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Chaque trimestre, ou après un constat d’audit sur des profils trop larges. Cette fiche s’appuie sur des pratiques et sur la documentation générale SAP ; aucune source officielle n’a encore été consultée pour la version actuelle.

## Diagnostic rapide

- Les profils `SAP_ALL` et `SAP_NEW` donnent des accès quasi illimités.
- `SUIM` permet de lister les utilisateurs par profil ; la table `UST04` associe utilisateurs et profils.
- Les comptes d’urgence légitimes doivent être identifiés et encadrés.

## Procédure pas à pas

1. Avec `SUIM`, listez les utilisateurs par profil pour `SAP_ALL` et `SAP_NEW`.
2. Classez chaque détenteur : compte d’urgence, technique, nominatif.
3. Pour les nominatifs, demandez le motif et l’approbation.
4. Retirez le profil des comptes sans motif, via le processus de changement.
5. Pour les comptes d’urgence, imposez un usage tracé et limité dans le temps.
6. Vérifiez aussi les rôles qui contiennent des droits équivalents.
7. Conservez le résultat avant/après.

## Pièges fréquents

- Ne chercher que `SAP_ALL` : des rôles personnalisés peuvent l’égaler.
- Retirer le profil d’un compte technique sans trace préalable.
- Laisser des comptes d’urgence permanents.
- Ignorer les autres clients du système.

## Vérification

- La liste des détenteurs est justifiée et approuvée.
- Aucun compte nominatif ordinaire ne détient ces profils.
- Les accès d’urgence sont tracés.

## Fiches liées

[[critical]] · [[secu-standard-users]] · [[mass-users]]
