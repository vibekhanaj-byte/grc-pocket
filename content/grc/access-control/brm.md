---
id: brm
lang: en
modes:
  - grc
domaine: access-control
titre: 'BRM: role lifecycle methodology'
resume: 'Create roles through GRC, not PFCG.'
mots_cles:
  - brm
  - business
  - role
  - management
  - methodology
  - definition
  - maintenance
  - derivation
  - analysis
  - approval
  - generation
niveau: intermediaire
releases:
  - GRC 12.0
tcodes: []
objets: []
tables: []
liens_internes: []
sources: []
confiance: a-verifier
last_reviewed: '2026-12-07'
---
1.  **Definition**: name, type, business process, owners.
2.  **Maintain authorizations** (jumps to PFCG in the back-end).
3.  **Derivation** (for master/derived) — org value mapping.
4.  **Risk analysis**: must be clean or mitigated.
5.  **Approval** via MSMP (role approval process).
6.  **Generation** in target systems.

The methodology steps are configurable (SPRO → Role Management). Import existing PFCG roles via **Role Mass Import**.
