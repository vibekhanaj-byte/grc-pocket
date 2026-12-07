---
id: app-fails
lang: en
modes:
  - roles
domaine: fiori
titre: Tile visible but app fails to open
resume: 'Read the error, then check front-end → back-end.'
mots_cles:
  - could
  - not
  - open
  - app
  - error
  - '403'
  - forbidden
  - '500'
  - odata
  - app
  - could
  - not
  - be
  - opened
  - component
niveau: intermediaire
releases:
  - S/4 on-prem
  - RISE
tcodes:
  - SICF
  - /UI5/APP_INDEX_CALCULATE
  - /IWBEP/ERROR_LOG
  - /IWFND/MAINT_SERVICE
  - /IWFND/ERROR_LOG
objets:
  - S_SERVICE
  - S_START
tables: []
liens_internes:
  - fiori-debug
  - trace
  - odata-activate
sources: []
confiance: a-verifier
# À confirmer: tableau symptômes/causes (403, 404, 500) non encore vérifié
last_reviewed: '2026-12-07'
---
| Symptom | Likely cause | Check |
| --- | --- | --- |
| "Could not open app" / component not loaded | ICF node inactive or app index outdated | `SICF`, `/UI5/APP_INDEX_CALCULATE` |
| HTTP 403 on OData | Missing S_SERVICE / S_START | STAUTHTRACE front-end |
| HTTP 403 after back-end call | Missing IWSV or business auth | STAUTHTRACE back-end, `/IWBEP/ERROR_LOG` |
| HTTP 404 | Service not activated | `/IWFND/MAINT_SERVICE` |
| HTTP 500 / 503 "no system alias" | System alias missing | MAINT_SERVICE → system aliases, `/IWFND/ERROR_LOG` |
| App opens, empty list | Org values missing (no error shown) | Trace back-end: RC=4 on org fields |

> [!TIP]
> On a desktop browser: **F12 → Network**, filter "$batch" or the service name, read the response status and message. This tells you front-end vs back-end in 30 seconds.
