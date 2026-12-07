---
id: locked
lang: en
modes:
  - roles
domaine: utilisateurs
titre: User locked / password reset
resume: Unlock safely and know the lock reason.
mots_cles:
  - locked
  - password
  - reset
  - su01
  - incorrect
  - logon
  - lock
  - usr02
  - uflag
niveau: debutant
releases:
  - S/4 on-prem
  - RISE
tcodes:
  - SU01
objets: []
tables:
  - USR02
liens_internes: []
sources: []
confiance: a-verifier
last_reviewed: '2026-12-07'
---
1.  `SU01` → user → **Lock/Unlock** (padlock). The dialog shows the lock reason: incorrect logons, admin lock, global (CUA) lock.
2.  For password: **Change password** → generate initial password; the user must change it at first logon.
3.  Check validity dates on the **Logon data** tab — an expired "Valid through" looks like a lock to the user.
4.  With CUA, do it in the central system (`SU01` there) or the change gets overwritten.

| USR02-UFLAG | Meaning |
| --- | --- |
| 0 | Not locked |
| 32 | Locked globally by CUA admin |
| 64 | Locked locally by admin |
| 128 | Locked: too many incorrect logons |

> [!NOTE]
> Values can combine (e.g. 192 = 64+128). Lock threshold: parameter `login/fails_to_user_lock`.
