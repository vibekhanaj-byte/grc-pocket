---
id: spaces
type: procedure
lang: fr
modes: [roles]
domaine: fiori
titre: "Espaces et pages : liste de contrôle de mise en place"
resume: "Faire passer les utilisateurs des groupes aux espaces."
mots_cles: ["espaces", "pages", "lanceur Fiori", "groupes obsolètes", "PFCG", "catalogue"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: [PFCG]
objets: []
tables: []
liens_internes: [catalogs, add-tile, tile-missing]
sources:
  - https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/c6c3ffd90792427a9fee1a19df5b0925/fa9344533d2e6757e10000000a44538d.html
  - https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/22bbe89ef68b4d0e98d05f0d56a7f6c8/3c49e1a27806488689b2ad7c67e77291.html
confiance: recherche
# À confirmer: paramètres d'activation des espaces à documenter depuis le guide de votre release ; apps Manage Launchpad Spaces/Pages et rôle SAP_FLP_ADMIN vus seulement via recherche ; noms de paramètres SPACES / SPACES_ENABLE_USER et chemin Menu → Insert → Launchpad Space : conservés, non retrouvés, non contredits ; espaces/pages comme option standard remplaçant les groupes, affectation de l'espace dans le menu du rôle : lus dans l'aide SAP
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Quand vous migrez le lanceur d’un modèle à groupes vers des espaces et des pages, ou que vous rattachez une application à un espace.

## Diagnostic rapide

- Espaces et pages sont l’option standard de structuration du lanceur et remplacent la page d’accueil à base de groupes (aide SAP).
- Un espace est affecté à l’utilisateur selon son rôle ; il contient une ou plusieurs pages.
- Seul le catalogue autorise l’application ; l’espace ne fait que la disposition.
- Groupes et ancienne page d’accueil sont obsolètes et seront supprimés dans une version future (aide SAP).

## Procédure pas à pas

1. Activez les espaces et les pages dans la configuration du lanceur (noms de paramètres précédemment cités : `SPACES` = true et éventuellement `SPACES_ENABLE_USER` ; non retrouvés dans les sources lues : à confirmer et à suivre dans le guide de votre release).
2. Créez pages et espaces avec les applications « Manage Launchpad Pages » et « Manage Launchpad Spaces » (ou partez de contenus livrés par SAP).
3. Dans `PFCG`, menu du rôle → SAP Fiori Launchpad → Espace, et ajoutez le catalogue sous Catalogues du lanceur. Autre chemin cité précédemment : `PFCG` → Menu → Insérer → Espace du lanceur (à confirmer).
4. Vérifiez que le même rôle (ou un autre rôle de l’utilisateur) porte les **catalogues métier** de toutes les tuiles de la page, sinon la tuile est masquée.
5. Transportez pages et espaces, puis invalidez les caches ([[caches]]).

## Pièges fréquents

- Croire que l’espace donne l’accès : sans catalogue, la tuile n’apparaît pas.
- Garder des groupes en parallèle : double maintenance et obsolescence.
- Oublier de transporter pages et espaces avec le rôle.
- Ne pas invalider les caches après l’import.

## Vérification

- L’utilisateur de test voit son espace et la page avec les tuiles attendues.
- Chaque tuile de la page est portée par un catalogue d’un rôle de l’utilisateur.
- Les pages et espaces sont dans une demande de transport.

## Fiches liées

[[catalogs]] · [[add-tile]] · [[tile-missing]]
