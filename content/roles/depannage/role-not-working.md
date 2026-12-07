---
id: role-not-working
lang: en
modes:
  - roles
domaine: depannage
titre: Role assigned but the user still can't do it
resume: Checklist when assignment looks correct but access fails.
mots_cles:
  - user
  - comparison
  - pfud
  - profile
  - not
  - generated
  - buffer
  - su56
  - validity
  - date
niveau: intermediaire
releases:
  - S/4 on-prem
  - RISE
tcodes:
  - PFUD
  - SU56
  - STAUTHTRACE
objets: []
tables: []
liens_internes:
  - missing-auth
  - trace
sources: []
confiance: a-verifier
last_reviewed: '2026-12-07'
---
1.  **Validity dates** of the assignment in SU01 → Roles tab. Future-dated or expired?
2.  **Profile generated?** PFCG → Authorizations tab must show a green light; a red/yellow status means not generated.
3.  **User comparison**: PFCG → User tab → **User Comparison**, or mass via `PFUD`. The profile tab in SU01 must list the role's profile.
4.  **Log off/on** – the user buffer is built at logon. `SU56` shows the current buffer.
5.  **Composite roles** carry no authorizations themselves – check the singles inside.
6.  **Derived role**: was the parent changed but not pushed down ("Generate derived roles")?
7.  Right client/system? Transport imported to PRD?
8.  Still failing → trace (`STAUTHTRACE`).

> [!TIP]
> Schedule report `PFCG_TIME_DEPENDENCY` daily so validity dates are applied automatically.
