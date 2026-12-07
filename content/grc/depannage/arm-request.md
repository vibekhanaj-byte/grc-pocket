---
id: arm-request
lang: en
modes:
  - grc
domaine: depannage
titre: Access request stuck / not provisioned
resume: Troubleshoot ARM requests.
mots_cles:
  - request
  - stuck
  - workflow
  - msmp
  - provisioning
  - error
  - approver
  - missing
  - swi1
  - swia
  - request
  - audit
niveau: intermediaire
releases:
  - GRC 12.0
tcodes:
  - SWI1
  - SWIA
  - SLG1
  - SWU3
  - SM59
objets: []
tables: []
liens_internes:
  - msmp
  - connectors
  - sync-jobs
sources: []
confiance: a-verifier
last_reviewed: '2026-12-07'
---
1.  Open the request in NWBC → **Search Requests** → **Audit log** tab: shows path, stage, approver, errors.
2.  No approver found? Check the **agent** rule in MSMP (role owner/manager missing in user master or GRC role data).
3.  Workflow errors: `SWI1` / `SWIA` (work items), `SLG1` (application log). Workflow config: `SWU3`.
4.  Approved but not provisioned: check provisioning log in the request, connector (`SM59`), and "Provisioning" integration scenario in connector settings.
5.  Role not requestable? In role maintenance, role must be **production** status and "Allow for Access Request" set.
6.  Admin can forward/escalate the request from Request Administration (per your process).
