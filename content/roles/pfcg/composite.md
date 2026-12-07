---
id: composite
type: procedure
lang: fr
modes: [roles]
domaine: pfcg
titre: "Rôles composites : quand et comment"
resume: "Regrouper des rôles simples pour les affecter par métier."
mots_cles: ["composite", "rôle collectif", "rôle métier", "regrouper", "comparaison utilisateur"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: [PFCG, PFUD]
objets: []
tables: []
liens_internes: [pfcg-single, derived, role-design-principles]
sources:
  - https://help.sap.com/docs/SAP_NETWEAVER_740/c6e6d078ab99452db94ed7b3b7bbcccf/42271d24d86211d2961a0000e82de14a.html
confiance: recherche
# À confirmer: définition, création, menu, onglet Utilisateurs et comparaison lus dans l'aide SAP ; équivalence avec les rôles métier de GRC (BRM) et analyse SoD au niveau composite : conservées de la version précédente, non confirmées
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Quand des utilisateurs ont besoin de plusieurs rôles simples et que vous voulez leur affecter un seul objet. Exemples fictifs : « Comptable fournisseurs » = consultation FI + saisie de factures + consultation fournisseurs.

## Diagnostic rapide

- Un rôle composite contient des rôles simples et aucune donnée d’autorisation propre (aide SAP).
- SAP ne distingue pas les noms de rôles simples et composites : une convention de nommage est nécessaire.
- On ne peut pas inclure un rôle composite dans un rôle composite.
- L’utilisateur reçoit automatiquement les rôles simples associés lors de la comparaison utilisateur.

## Procédure pas à pas

1. Dans `PFCG`, saisissez le nom du rôle selon votre convention de nommage.
2. Choisissez « Créer un rôle collectif » (Create collective role), puis enregistrez.
3. Dans l’onglet Rôles, ajoutez les rôles simples (aide à la recherche pour les lister).
4. Si besoin, lisez le menu avec « Read menu » et réorganisez-le dans l’onglet Menu : cela ne modifie pas les menus des rôles simples.
5. Dans l’onglet Utilisateurs, saisissez les utilisateurs un par un (par exemple TEST_USER01) ou utilisez la sélection par critères.
6. Lancez « Comparer les utilisateurs » : les données de l’utilisateur sont mises à jour après la comparaison.
7. Modifiez l’affectation uniquement dans le rôle composite : dans les rôles simples, les utilisateurs venant du composite apparaissent sur fond gris.

## Pièges fréquents

- Affecter à la fois le composite et ses rôles simples : doublons et revues d’accès illisibles.
- Oublier la comparaison utilisateur : l’utilisateur ne reçoit pas les nouveaux rôles.
- Imaginer qu’on peut imbriquer des composites : c’est interdit.
- Chercher des autorisations dans le composite : il n’en contient pas, elles sont dans les rôles simples.

## Vérification

- Chaque composite ne contient que des rôles simples.
- Après comparaison, l’utilisateur de test voit les rôles simples attendus (`SU01`, onglet Rôles).
- Les conflits de séparation des tâches ont été analysés sur la combinaison finale (à confirmer dans votre outil GRC).

## Fiches liées

[[pfcg-single]] · [[derived]] · [[role-design-principles]]
