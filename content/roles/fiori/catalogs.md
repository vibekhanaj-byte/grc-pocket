---
id: catalogs
lang: en
modes:
  - roles
domaine: fiori
titre: 'Catalogs, groups, spaces & pages explained'
resume: The vocabulary every workshop needs.
mots_cles:
  - technical
  - catalog
  - business
  - catalog
  - group
  - space
  - page
  - target
  - mapping
  - tile
  - flpd
niveau: intermediaire
releases:
  - S/4 on-prem
  - RISE
tcodes:
  - /UI2/FLPD_CUST
  - /UI2/FLPCM_CUST
  - /UI2/FLPD_CONF
  - /UI2/FLPCM_CONF
  - /UI2/FLPAM
objets: []
tables: []
liens_internes: []
sources: []
confiance: a-verifier
last_reviewed: '2026-12-07'
---
-   **Technical catalog** (SAP-delivered, e.g. SAP_TC_\*): repository of all tiles/target mappings of an area. Not assigned to users.
-   **Business catalog** (SAP_\*_BC_\*): subset referencing tiles of technical catalogs, by task. **This** is what you put in roles — it grants the app.
-   **Target mapping**: semantic object + action → app. No mapping = tile can't navigate.
-   **Group** (classic): what appears on the home page. Layout only, not an authorization.
-   **Space & page** (newer layout): space assigned to role menu, page holds sections of tiles. Layout only — the catalog still authorizes.
-   Client-specific tools (`/UI2/FLPD_CUST`, `/UI2/FLPCM_CUST`) vs cross-client (`/UI2/FLPD_CONF`, `/UI2/FLPCM_CONF`). App manager: `/UI2/FLPAM`.

> [!TIP]
> Copy SAP business catalogs to Z-catalogs only if you must change content — prefer SAP catalogs and deactivate extra tiles via spaces/pages.
