---
id: secu-btp-role-collections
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
sources: []
confiance: a-verifier
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Pour revoir les accès d’un compte global ou d’un sous-compte BTP. Les noms d’écrans évoluent ; confirmez-les dans la documentation du produit.

## Diagnostic rapide

- Sur BTP, les utilisateurs reçoivent des rôles regroupés dans des collections de rôles.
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
