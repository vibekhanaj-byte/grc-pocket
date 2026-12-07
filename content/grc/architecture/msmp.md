---
id: msmp
lang: en
modes:
  - grc
domaine: architecture
titre: MSMP workflow configuration map
resume: Process → rules → stages → paths → agents.
mots_cles:
  - msmp
  - workflow
  - process
  - id
  - stage
  - path
  - rule
  - brf+
  - agent
  - initiator
  - routing
niveau: avance
releases:
  - GRC 12.0
tcodes:
  - BRF+
objets: []
tables: []
liens_internes: []
sources: []
confiance: a-verifier
last_reviewed: '2026-12-07'
---
-   SPRO → GRC → General Settings → Workflow → **Maintain MSMP Workflows**.
-   Steps: process global settings → maintain rules → maintain agents → variables/templates → paths & stages → route mapping → generate versions.
-   **Initiator rule** picks the path (e.g. request type, risk exists). **Routing rules** detour (e.g. SoD found → security stage). **Agent rules** find approvers.
-   Rules are often BRF+ functions (`BRF+` / `BRFPLUS`) or function modules.
-   Always **generate a new version** after changes — active requests continue on the old version.

> [!NOTE]
> Process ID for access requests: `SAP_GRAC_ACCESS_REQUEST`.
