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
sources:
  - https://help.sap.com/doc/c517c8a4954640da8cdeca0a4b0709c5/10.1.18/en-US/loiob00ebfe8b67642f2bf854e7425840de3_EN.pdf
  - https://help.sap.com/doc/759acdedc98b4997bbba4f9fb15c9b1a/12.0.33/en-US/loio8354d295b56443c1aea86223a78565cf_en.pdf
confiance: recherche
# À confirmer: noms des jobs et fréquences confirmés par résumé de recherche seulement (PDF non lus) ; chemin SPRO à confirmer
last_reviewed: '2026-12-07'
---
SPRO → GRC → Access Control → **Synchronization Jobs**:

-   **Authorization Sync**: tcode/object metadata from back-ends.
-   **Repository Object Sync**: users, roles, profiles. Full first, then incremental. Recommended frequencies differ between sources (one SAP operations guide suggests daily; a community post suggests weekly full plus hourly incremental): follow the guide for your version.
-   **Action Usage Sync**: who used which tcode (needed for usage-based reviews).
-   **Role Usage Sync**: role usage.
-   **Firefighter Log Sync** (EAM): pulls FF session logs.
-   Batch risk analysis: refreshes the offline (dashboard) risk data.

Check runs in `SM37` (job names you scheduled; programs start with `GRAC_`). Failures usually = RFC connector issues (`SM59`).
