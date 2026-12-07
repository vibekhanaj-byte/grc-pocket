---
id: secu-btp-role-collections
type: procedure
lang: fr
modes: [securite]
domaine: hana-btp
titre: "SAP BTP : rôles, collections de rôles et fournisseur d’identité"
resume: "Comment les accès sont donnés sur la plateforme cloud et où se trouvent les risques."
mots_cles: ["btp", "role collection", "ias", "idp", "xsuaa", "cloud", "administrateur"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: []
objets: []
tables: []
liens_internes: [user-types, critical]
sources:
  - https://help.sap.com/docs/btp/sap-business-technology-platform/role-collections-and-roles-in-global-accounts-directories-and-subaccounts
  - https://help.sap.com/docs/btp/sap-business-technology-platform/define-role-collection
confiance: recherche
# À confirmer: collections par défaut, rôles regroupés, portée par compte lus dans l'aide SAP ; mappage fournisseur d'identité vers groupes et affectation dans le cockpit confirmés seulement par résumé de recherche ; utilisateurs techniques et clés d'accès : non confirmés (absents), conservés
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Pour revoir les accès d’un compte global ou d’un sous-compte BTP. Les noms d’écrans évoluent ; confirmez-les dans la documentation du produit.

## Diagnostic rapide

- Sur BTP, les utilisateurs reçoivent des rôles regroupés dans des collections de rôles. Les collections sont propres à un compte : celles du compte global n’existent pas dans les sous-comptes, et inversement (aide SAP).
- SAP fournit des collections d’administration par défaut (Global Account Administrator, Subaccount Administrator, Directory Administrator, Cloud Connector Administrator, Destination Administrator, etc.) qu’on ne peut ni modifier ni supprimer, et des collections « Viewer » en lecture seule (aide SAP).
- L’authentification passe par un fournisseur d’identité de confiance.
- Les administrateurs du compte global et des sous-comptes ont des droits étendus.

## Procédure pas à pas

1. Listez les comptes globaux et sous-comptes avec leur propriétaire.
2. Identifiez les administrateurs de chaque niveau et leur nombre.
3. Listez les collections de rôles et les utilisateurs ou groupes assignés.
4. Repérez les collections d’administration assignées à des groupes larges.
5. Vérifiez le fournisseur d’identité et la règle de mappage vers les groupes.
6. Contrôlez les utilisateurs techniques et leurs clés d’accès.
7. Documentez la revue et planifiez-en la répétition.

## Pièges fréquents

- Donner l’administration à un groupe entier du fournisseur d’identité.
- Oublier les comptes techniques et leurs identifiants.
- Mélanger environnements de test et de production dans un même sous-compte.
- Se limiter aux utilisateurs : les groupes portent aussi des droits.

## Vérification

- Chaque administrateur est nominatif et justifié.
- Les collections sensibles ont un propriétaire.
- Les identifiants techniques sont inventoriés.

## Fiches liées

[[user-types]] · [[critical]]
