---
id: fiori-debug
lang: en
modes:
  - roles
domaine: fiori
titre: Fiori debugging toolkit
resume: 'Every tool, in order of usefulness.'
mots_cles:
  - debug
  - fiori
  - f12
  - network
  - console
  - ui5
  - diagnostics
  - ctrl
  - alt
  - shift
  - error
  - log
  - gateway
  - client
niveau: intermediaire
releases:
  - S/4 on-prem
  - RISE
tcodes:
  - /IWFND/ERROR_LOG
  - /IWBEP/ERROR_LOG
  - /IWFND/GW_CLIENT
  - /IWFND/TRACES
  - /UI2/FLIA
  - /UI2/FLC
  - STAUTHTRACE
objets: []
tables: []
liens_internes: []
sources:
  - https://help.sap.com/docs/SAP_FIORI_OVERVIEW/47d8a2e60bf2442c8e0675961953eef6/900486cbf1234b638289d41d5fbb5366.html
confiance: recherche
# À confirmer: raccourcis Ctrl+Alt+Shift+P/S, sap-ui-debug et /IWFND/TRACES non confirmés ; confirmé : /UI2/FLIA, App Support
last_reviewed: '2026-12-07'
---
-   **Browser F12**: Network (failed calls, status codes), Console (UI5 errors).
-   **Ctrl+Alt+Shift+P**: UI5 technical information (versions, app component). **Ctrl+Alt+Shift+S**: UI5 diagnostics / support tool.
-   User menu → **About**: app ID, component, framework version.
-   `/IWFND/ERROR_LOG` (gateway hub) and `/IWBEP/ERROR_LOG` (back-end): OData errors with user and timestamp.
-   `/IWFND/GW_CLIENT`: replay the OData call as the user's request to isolate UI vs service.
-   `/IWFND/TRACES`: payload trace for a user.
-   `/UI2/FLIA`: why does this user (not) see this intent? `/UI2/FLC`: launchpad content consistency checks.
-   `STAUTHTRACE` on front-end and back-end.
-   URL parameter `sap-ui-debug=true` for readable UI5 sources (slow).
