---
id: catalogs
type: procedure
lang: fr
modes: [roles]
domaine: fiori
titre: "Catalogues, groupes, espaces et pages expliqués"
resume: "Le vocabulaire dont tout atelier Fiori a besoin."
mots_cles: ["catalogue", "groupe", "espace", "page", "mappage de cible", "catalogue technique", "catalogue métier"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: [/UI2/FLPD_CUST, /UI2/FLPCM_CUST, /UI2/FLPD_CONF, /UI2/FLPCM_CONF, /UI2/FLPAM]
objets: []
tables: []
liens_internes: [spaces, fiori-arch, tile-missing, add-tile]
sources:
  - https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/22bbe89ef68b4d0e98d05f0d56a7f6c8/3c49e1a27806488689b2ad7c67e77291.html
  - https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/22bbe89ef68b4d0e98d05f0d56a7f6c8/fa9344533d2e6757e10000000a44538d.html?version=2023.latest
confiance: recherche
# À confirmer: catalogue (tuiles, mappages de cible), catalogues techniques livrés comme référentiel, groupes remplacés par espaces et pages, ajout du catalogue au menu du rôle lus dans l'aide SAP ; motifs de noms SAP_TC_* / SAP_*_BC_*, outils spécifiques au mandant ou inter-mandants et gestionnaire d'applications /UI2/FLPAM : conservés, non confirmés ; recommandation de copie en catalogues Z : non confirmée
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Avant de concevoir ou d’expliquer le contenu du lanceur Fiori : qui voit quoi, et qui autorise quoi.

## Diagnostic rapide

- Un catalogue est un ensemble d’applications mises à disposition et autorisées pour les utilisateurs ; techniquement : tuiles et mappages de cible (aide SAP).
- SAP livre des catalogues techniques utilisables comme référentiel pour créer vos catalogues et groupes métier par rôle ; les catalogues métier se rattachent au menu du rôle.
- Un mappage de cible (objet sémantique + action) mène à l’application : sans mappage, la tuile ne navigue pas.
- Espaces et pages sont l’option standard et remplacent la page d’accueil à base de groupes ; groupes et ancienne page d’accueil sont obsolètes (aide SAP).

## Procédure pas à pas

1. Identifiez la tâche métier et l’application qui la porte.
2. Repérez dans les catalogues SAP le catalogue métier qui contient la tuile et son mappage de cible.
3. Ajoutez ce catalogue au menu du rôle `PFCG` (SAP Fiori Launchpad → Catalogues) : il accorde l’application et ajoute les autorisations de démarrage des services OData.
4. Ajoutez l’espace du rôle pour l’affichage (les pages s’y rattachent).
5. Pour modifier du contenu, copiez les catalogues seulement si nécessaire ; préférez les catalogues SAP et masquez les tuiles en trop via les espaces et pages (à confirmer).
6. Outils : `/UI2/FLPD_CUST` / `/UI2/FLPCM_CUST` (mandant), `/UI2/FLPD_CONF` / `/UI2/FLPCM_CONF` (inter-mandants), gestionnaire d’applications `/UI2/FLPAM` (distinction à confirmer).

## Pièges fréquents

- Croire qu’un groupe ou un espace autorise l’application : seul le catalogue (via le rôle) l’accorde.
- Affecter un catalogue technique à des utilisateurs : il sert de référentiel.
- Copier tous les catalogues SAP en catalogues Z sans besoin.
- Tuile affichée mais mappage de cible absent : la navigation échoue.

## Vérification

- Le rôle contient le catalogue et les services OData attendus.
- La tuile s’affiche et l’application s’ouvre pour l’utilisateur de test.
- Les références du gestionnaire de contenu sont toutes résolues.

## Fiches liées

[[spaces]] · [[fiori-arch]] · [[tile-missing]] · [[add-tile]]
