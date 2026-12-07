---
id: fiori-su24
lang: en
modes:
  - roles
domaine: fiori
titre: SU24 for OData services
resume: Make Fiori roles propose the right back-end auths.
mots_cles:
  - su24
  - odata
  - iwsg
  - iwsv
  - tadir
  - service
  - proposals
  - fiori
niveau: avance
releases:
  - S/4 on-prem
  - RISE
tcodes:
  - SU24
objets: []
tables: []
liens_internes: []
sources:
  - https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/c6c3ffd90792427a9fee1a19df5b0925/fa9344533d2e6757e10000000a44538d.html
confiance: a-verifier
# À confirmer: IWSG confirmé pour le menu de rôle ; rôle de SU24 et IWSV non confirmés
last_reviewed: '2026-12-07'
---
-   In `SU24`, choose type **TADIR Service** → `R3TR IWSG` (gateway service group metadata, front-end; confirmed for PFCG role menus on SAP Help) or `R3TR IWSV` (back-end service; not confirmed in the sources read). Name format for IWSG: `<technical name>_<four-digit version with leading zeros>`.
-   SAP delivers proposals for standard services; custom Z-services need you to maintain them from a trace.
-   In PFCG, adding the service to the menu pulls these proposals like a transaction would.
