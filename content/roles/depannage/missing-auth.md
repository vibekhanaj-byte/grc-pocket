---
id: missing-auth
lang: en
modes:
  - roles
domaine: depannage
titre: User gets "You are not authorized…" in SAP GUI
resume: The 5-minute standard procedure for any missing-authorization ticket.
mots_cles:
  - su53
  - 'no'
  - authorization
  - missing
  - auth
  - error
  - message
niveau: intermediaire
releases:
  - S/4 on-prem
  - RISE
tcodes:
  - SU53
  - STAUTHTRACE
  - SUIM
  - PFUD
objets:
  - S_USER_GRP
tables: []
liens_internes:
  - trace
  - role-not-working
  - tpl-info
  - tpl-done
sources: []
confiance: a-verifier
last_reviewed: '2026-12-07'
---
1.  Ask the user to reproduce the error, then immediately run `/nSU53` and send a screenshot. If they can't, run `SU53` yourself → **Authorization Values → Display for other user** (needs S_USER_GRP display + newer release).
2.  Read the failed check: **object, field, value** requested vs. what the user has.
3.  If SU53 is unclear or shows an unrelated check, start a trace: `STAUTHTRACE` → filter by user → user reproduces → evaluate. Look for **RC=4/12** lines.
4.  Find which role _should_ carry the value: `SUIM` → Roles by authorization values, or ask the process owner which business role covers the task.
5.  Check it isn't a **segregation-of-duties** risk: run a simulation in GRC ARA before adding it.
6.  Get approval per your process, change the role in DEV (never directly in PRD), transport, and do the user comparison (`PFUD`) if needed.
7.  Ask the user to log off/on and retest; close with the reply template.

> [!TIP]
> **Rule of thumb:** SU53 shows only the _last_ failed check. A program may fail several checks silently — the trace sees all of them.

> [!WARNING]
> Never add `*` to fix a ticket fast. Add the exact value you saw in the trace.
