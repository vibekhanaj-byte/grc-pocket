---
id: ref-params
lang: en
modes:
  - securite
  - roles
domaine: durcissement
titre: Security profile parameters
resume: Check with RZ11 (display) / RSPFPAR.
mots_cles:
  - profile
  - parameters
  - login
  - password
  - rfc
  - rz11
  - auth
  - no_check
niveau: intermediaire
releases:
  - S/4 on-prem
  - RISE
tcodes: []
objets:
  - S_RFC
  - S_TCODE
tables: []
liens_internes: []
sources: []
confiance: a-verifier
last_reviewed: '2026-12-07'
---
| Parameter | Purpose |
| --- | --- |
| login/min_password_lng | Minimum password length |
| login/fails_to_user_lock | Failed logons before lock |
| login/failed_user_auto_unlock | Auto-unlock at midnight (0 = no) |
| login/password_expiration_time | Days until password change |
| login/disable_multi_gui_login | Block parallel logons |
| auth/rfc_authority_check | S_RFC checks on/off |
| auth/no_check_in_some_cases | Enables SU24 check indicators |
| auth/object_disabling_active | Allows global object disabling (AUTH_SWITCH_OBJECTS) |
| auth/check/calltransaction | S_TCODE check on CALL TRANSACTION |
| rdisp/gui_auto_logout | Idle session timeout |
| rsau/enable | Security audit log active |
