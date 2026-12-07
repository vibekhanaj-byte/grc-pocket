---
id: eam
lang: en
modes:
  - grc
domaine: access-control
titre: 'Firefighter (EAM): setup & common issues'
resume: Emergency access that passes audits.
mots_cles:
  - firefighter
  - ffid
  - eam
  - emergency
  - controller
  - owner
  - log
  - report
  - grac_eam
  - superuser
niveau: intermediaire
releases:
  - GRC 12.0
tcodes:
  - GRAC_EAM
  - RSAU_READ_LOG
objets: []
tables: []
liens_internes:
  - sync-jobs
  - ref-audit-log
sources: []
confiance: a-verifier
last_reviewed: '2026-12-07'
---
-   Objects: **Firefighter ID** (user in back-end, type often Service/Dialog with broad role), **Owner**, **Controller** (reviews logs), **Firefighter** (the person).
-   Launch: `GRAC_EAM` (or the EAM launchpad), choose system & FF ID, enter reason code + description.
-   FF ID needs the FF role (`SAP_GRAC_SPM_FFID` or copy) and must be marked as FF ID in the back-end (parameter / role per your config).
-   Logs need: **Firefighter Log Sync** job, security audit log (`SM20`/`RSAU_READ_LOG`) and statistics (STAD) active in back-end.
-   EAM parameters: SPRO → **Maintain Configuration Settings** (4000-series).

> [!TIP]
> "Can't log on with FFID" → FF ID locked/expired, user not assigned in GRC, connector down, or session already open by someone else.
