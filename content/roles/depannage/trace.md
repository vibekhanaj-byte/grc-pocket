---
id: trace
lang: en
modes:
  - roles
domaine: depannage
titre: Running an authorization trace (STAUTHTRACE / ST01)
resume: 'When SU53 is not enough: capture every check the user hits.'
mots_cles:
  - stauthtrace
  - st01
  - trace
  - system
  - trace
  - rc=4
  - rc=12
niveau: intermediaire
releases:
  - S/4 on-prem
  - RISE
tcodes:
  - STAUTHTRACE
  - ST01
  - STUSERTRACE
objets:
  - S_SERVICE
  - S_START
tables: []
liens_internes:
  - missing-auth
  - app-fails
sources: []
confiance: a-verifier
last_reviewed: '2026-12-07'
---
1.  `STAUTHTRACE` → tick **Authorization check**, enter the user in the filter, and **Activate trace**. Choose "System-wide" if available so all app servers are covered (otherwise the user may land on another server).
2.  User reproduces the transaction or Fiori app.
3.  **Deactivate trace** → **Evaluate**. Filter return codes: **RC 0** = passed, **RC 4** = object present, value missing, **RC 12** = object missing entirely.
4.  Double-click a line to see the calling program – useful to tell a real check from a "probe" check that the program tolerates.
5.  Switch trace off. Leaving it on fills the trace files and costs performance.

> [!TIP]
> For Fiori on a hub (separate gateway) system, trace **both** front-end and back-end: front-end shows S_SERVICE/S_START, back-end shows the business checks.

> [!NOTE]
> `ST01` is the older trace (also RFC, SQL). `STUSERTRACE` is the long-term user trace (good for building roles from real usage, requires profile parameter `auth/auth_user_trace`).
