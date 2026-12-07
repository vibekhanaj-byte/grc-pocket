---
id: connectors
lang: en
modes:
  - grc
domaine: architecture
titre: Connectors & integration scenarios
resume: Why GRC can't "see" a system.
mots_cles:
  - connector
  - integration
  - scenario
  - am
  - auth
  - prov
  - rolmg
  - supmg
  - sm59
  - connection
  - settings
niveau: intermediaire
releases:
  - GRC 12.0
tcodes:
  - SM59
objets: []
tables: []
liens_internes: []
sources: []
confiance: a-verifier
last_reviewed: '2026-12-07'
---
-   SPRO → GRC → Common Component Settings → Integration Framework → **Maintain Connectors and Connection Types** (uses `SM59` RFC destinations).
-   **Maintain Connection Settings** → assign connector to scenarios: **AM** (risk analysis), **AUTH** (auth sync), **PROV** (provisioning), **ROLMG** (role mgmt), **SUPMG** (firefighter).
-   Back-end needs the GRC plug-in installed and the RFC user authorized.
-   Test: `SM59` connection + authorization test, then a small repository sync.
