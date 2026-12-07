---
id: odata-activate
lang: en
modes:
  - roles
domaine: fiori
titre: Activate an OData service
resume: For apps whose service isn't active yet.
mots_cles:
  - activate
  - odata
  - service
  - maint_service
  - system
  - alias
  - add
  - service
  - iwfnd
niveau: intermediaire
releases:
  - S/4 on-prem
  - RISE
tcodes:
  - /IWFND/MAINT_SERVICE
  - SICF
objets: []
tables: []
liens_internes: []
sources:
  - https://help.sap.com/docs/ABAP_PLATFORM_NEW/cc0c305d2fab47bd808adcad3ca7ee9d/1b023c1cad774eeb8b85b25c86d94f87.html
  - https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/c6c3ffd90792427a9fee1a19df5b0925/fa9344533d2e6757e10000000a44538d.html
confiance: recherche
# À confirmer: IWSV côté back-end non confirmé
last_reviewed: '2026-12-07'
---
1.  `/IWFND/MAINT_SERVICE` → **Add Service** → system alias (LOCAL for embedded) → search the technical service name from the apps library → Add selected.
2.  Package: `$TMP` for local test, a transportable package for real use.
3.  Check the **ICF node** is active (green) in the service list or `SICF`.
4.  Assign the service in the role: on the front-end/hub, PFCG role menu → Authorization Default **TADIR Service**, object type **IWSG** (name `<technical name>_<four-digit version>`), or add the catalog, which brings the start authorizations automatically; the alternative `S_SERVICE = *` is possible but broad. Then generate the role. (IWSV on the back end: not confirmed in the sources read.)

> [!TIP]
> Usually Basis/Fiori admins activate services; the security referee verifies authorizations and roles.
