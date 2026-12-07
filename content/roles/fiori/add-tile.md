---
id: add-tile
type: procedure
lang: fr
modes: [roles]
domaine: fiori
titre: "Ajouter une tuile ou une application pour un utilisateur (de bout en bout)"
resume: "De « il me faut l’application X » à une tuile qui fonctionne."
mots_cles: ["tuile", "application Fiori", "catalogue", "service OData", "PFCG", "espace"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: [/IWFND/MAINT_SERVICE, SICF, PFCG, /UI2/FLPD_CUST]
objets: []
tables: []
liens_internes: [catalogs, odata-activate, spaces, tile-missing]
sources:
  - https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/c6c3ffd90792427a9fee1a19df5b0925/fa9344533d2e6757e10000000a44538d.html
  - https://help.sap.com/docs/ABAP_PLATFORM_NEW/cc0c305d2fab47bd808adcad3ca7ee9d/1b023c1cad774eeb8b85b25c86d94f87.html
confiance: recherche
# À confirmer: bibliothèque d'apps (Fiori apps reference library), /UI2/FLPD_CUST et IWSV côté back-end non confirmés par page lue ; ajout du catalogue au menu du rôle PFCG et autorisations de démarrage lus dans l'aide SAP
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Quand un utilisateur demande une application Fiori qu’il ne voit pas encore et qu’il faut la lui donner en respectant les autorisations.

## Diagnostic rapide

- Une tuile visible suppose un catalogue (avec tuile et mappage de cible) dans un rôle front-end, un service OData actif et un nœud ICF actif.
- Ajouter le catalogue au menu du rôle apporte automatiquement les autorisations de démarrage des services OData (aide SAP).
- Côté back-end, il faut les autorisations métier de l’application.
- En mode espaces, la tuile doit aussi figurer sur une page de l’espace du rôle.

## Procédure pas à pas

1. Cherchez l’application dans la bibliothèque de référence des applications SAP Fiori (nom ou identifiant) : notez catalogue technique, catalogue métier, services OData et rôles back-end requis.
2. Vérifiez que le catalogue métier est activé, que le service OData est actif (`/IWFND/MAINT_SERVICE`) et que le nœud ICF est actif (`SICF`).
3. `PFCG` → rôle front-end → Menu → Insérer → SAP Fiori Launchpad → catalogue du lanceur (et espace ou groupe). Les catalogues métier se gèrent avec `/UI2/FLPD_CUST` ou les outils de gestion du lanceur / gestionnaire d’applications (à confirmer).
4. Dans le menu, ajoutez aussi les services OData (souvent proposés automatiquement depuis le catalogue), puis générez les autorisations.
5. Rôle back-end : ajoutez le service OData (`R3TR IWSV`, à confirmer) et les autorisations métier, en vous appuyant sur les propositions SU24 du service.
6. En mode espaces : affectez aussi l’**espace** dans le menu du rôle et ajoutez la tuile à une **page** de cet espace.
7. Lancez la comparaison utilisateur, videz les caches si besoin, puis l’utilisateur actualise le lanceur.

## Pièges fréquents

- Ajouter la tuile sans le catalogue ou sans mappage de cible : elle s’affiche mais ne navigue pas.
- Oublier le rôle back-end : l’application s’ouvre sans données.
- Donner `S_SERVICE` avec `*` pour gagner du temps : trop large.
- Tester avec un compte à droits élevés : le problème de droits ne se voit pas.

## Vérification

- Un utilisateur de test voit la tuile et ouvre l’application avec données.
- La trace ne montre pas d’échec sur `S_SERVICE` ni sur les objets métier.
- Le changement est transporté avec le rôle et le contenu du lanceur.

## Fiches liées

[[catalogs]] · [[odata-activate]] · [[spaces]] · [[tile-missing]]
