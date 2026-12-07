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
sources:
  - https://help.sap.com/docs/SAP_ACCESS_CONTROL/5cae1bc9a72348389e91183714220e30/4f5faf0595052892e10000000a42189b.html
  - https://help.sap.com/doc/759acdedc98b4997bbba4f9fb15c9b1a/12.0.33/en-US/loio8354d295b56443c1aea86223a78565cf_en.pdf
confiance: recherche
# À confirmer: terminologie (firefighter, ID, owner, controller) lue sur l'aide ; paramètre 4010, GRAC_EAM et logs seulement par recherche ; nom de rôle SAP_GRAC_SPM_FFID : conservé, non retrouvé dans les sources lues, non contredit
last_reviewed: '2026-12-07'
---
-   Objects: **Firefighter ID** (user in back-end, type often Service/Dialog with broad role), **Owner**, **Controller** (reviews logs), **Firefighter** (the person).
-   Launch: `GRAC_EAM` (or the EAM launchpad), choose system & FF ID, enter reason code + description.
-   FF ID needs the FF role (`SAP_GRAC_SPM_FFID` or a copy) and must be marked as FF ID in the back end (parameter / role per your config). The role name was not found in the public sources read: to confirm.
-   The role of the FF ID is defined per your EAM configuration (a configuration parameter, 4010 according to the 12.0 configuration guide seen in search results; the role name `SAP_GRAC_SPM_FFID` previously listed here could not be confirmed and was removed). SAP's guide also lists sample owner/controller roles that must be copied to the customer namespace before use.
-   Logs need: **Firefighter Log Sync** job, security audit log (`SM20`/`RSAU_READ_LOG`) and statistics (STAD) active in back-end.
-   EAM parameters: SPRO → **Maintain Configuration Settings** (4000-series).

> [!TIP]
> "Can't log on with FFID" → FF ID locked/expired, user not assigned in GRC, connector down, or session already open by someone else.
