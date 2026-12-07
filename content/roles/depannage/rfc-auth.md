---
id: rfc-auth
lang: en
modes:
  - roles
  - securite
domaine: depannage
titre: RFC call fails with authorization error
resume: S_RFC and the calling user.
mots_cles:
  - s_rfc
  - rfc
  - user
  - function
  - group
  - sm59
  - communication
  - user
niveau: intermediaire
releases:
  - S/4 on-prem
  - RISE
tcodes:
  - STAUTHTRACE
objets:
  - S_RFC
tables: []
liens_internes: []
sources: []
confiance: a-verifier
# À confirmer: rapport RSUSR_S_RFC introuvable dans la recherche (retiré de la fiche) ; S_RFC : champs RFC_TYPE/RFC_NAME/ACTVT 16 à confirmer sur une page d'aide lue ; rapport RSUSR_S_RFC : conservé avec réserve, non confirmé, non contredit
last_reviewed: '2026-12-07'
---
1.  Identify **which user** the RFC runs as: the user in the SM59 destination (calling side) or the current user (trusted RFC).
2.  Trace that user in the **target** system with `STAUTHTRACE`.
3.  Typical misses: **S_RFC** (RFC_TYPE FUGR/FUNC, RFC_NAME function group or module, ACTVT 16), and **S_RFCACL** for trusted RFC.
4.  Add the function group/module named in the trace — never `*`.

> [!NOTE]
> Report `RSUSR_S_RFC`? Not on every release (not confirmed in public SAP sources): to confirm.
> To find who holds `S_RFC`, use `SUIM` (roles/users by authorization values on `S_RFC`) and confirm with a trace. We could not confirm a dedicated `S_RFC` report in public SAP sources, so none is named here.
