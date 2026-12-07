---
id: fiori-arch
type: reference
lang: fr
modes: [roles]
domaine: fiori
titre: "L’architecture d’autorisation Fiori en une image"
resume: "Ce qui est contrôlé, et où."
mots_cles: ["architecture Fiori", "front-end", "back-end", "S_SERVICE", "S_START", "hub", "embedded"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: []
objets: [S_SERVICE, S_START, S_TCODE]
tables: []
liens_internes: [catalogs, app-fails, fiori-su24]
sources:
  - https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/22bbe89ef68b4d0e98d05f0d56a7f6c8/3c49e1a27806488689b2ad7c67e77291.html
  - https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/22bbe89ef68b4d0e98d05f0d56a7f6c8/fa9344533d2e6757e10000000a44538d.html?version=2023.latest
confiance: recherche
# À confirmer: contenu du lanceur (catalogues, espaces/pages), services OData et autorisations de démarrage définies par ces services, rôle front-end avec catalogue + autorisations de démarrage lus dans l'aide SAP ; répartition par couche (S_SERVICE IWSG/IWSV, S_START, S_TCODE) et déploiement embarqué/hub : conservés, non entièrement confirmés
last_reviewed: '2026-12-07'
---

Selon l’aide SAP, l’utilisateur a besoin de deux choses : le **contenu du lanceur** (catalogues, espaces et pages, groupes) qui décide ce qui s’affiche, et les **autorisations** pour utiliser le lanceur, démarrer les applications et accéder à la logique et aux données métier.

| Couche | Se trouve dans | Autorisation |
| --- | --- | --- |
| Contenu du lanceur | Front-end | Catalogue métier / espace / page dans le menu PFCG |
| Démarrage de l’application (OData) | Front-end | S_SERVICE (TADIR IWSG) ou S_START |
| Données métier | Back-end | S_SERVICE (IWSV) + objets classiques (F_*, M_*, V_*…) |
| Applications GUI / WebDynpro | Back-end | S_TCODE / S_START + objets métier |

**Déploiement embarqué** (S/4HANA) : front-end et back-end dans le même système, un seul rôle peut tout porter. **Hub** : passerelle séparée, rôle front-end (catalogue + autorisations de démarrage) et rôle back-end (IWSV + autorisations métier). Sur un hub, citer explicitement les services dans le menu du rôle contrôle les requêtes qui passent la passerelle (aide SAP).

> [!TIP]
> Une tuile s’affiche : le front-end est correct. L’application s’ouvre mais sans données ou avec une erreur : autorisation du back-end.
