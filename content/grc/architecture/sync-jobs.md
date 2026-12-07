---
id: sync-jobs
lang: en
modes:
  - grc
domaine: architecture
titre: Synchronization jobs (and why results look wrong)
resume: Stale data = wrong answers.
mots_cles:
  - sync
  - jobs
  - repository
  - object
  - sync
  - authorization
  - sync
  - action
  - usage
  - role
  - usage
  - ffid
  - log
  - sm37
niveau: avance
releases:
  - GRC 12.0
tcodes:
  - SM37
  - SM59
objets: []
tables: []
liens_internes: []
sources: []
confiance: a-verifier
last_reviewed: '2026-12-07'
---
SPRO → GRC → Access Control → **Synchronization Jobs**:

-   **Authorization Sync**: tcode/object metadata from back-ends.
-   **Repository Object Sync**: users, roles, profiles. Full first, incremental daily.
-   **Action Usage Sync**: who used which tcode (needed for usage-based reviews).
-   **Role Usage Sync**: role usage.
-   **Firefighter Log Sync** (EAM): pulls FF session logs.
-   Batch risk analysis: refreshes the offline (dashboard) risk data.

Check runs in `SM37` (job names you scheduled; programs start with `GRAC_`). Failures usually = RFC connector issues (`SM59`).
