---
id: fiori-debug
type: procedure
lang: fr
modes: [roles]
domaine: fiori
titre: "Boîte à outils de débogage Fiori"
resume: "Chaque outil, par ordre d’utilité."
mots_cles: ["débogage Fiori", "ERROR_LOG", "GW_CLIENT", "FLIA", "App Support", "STAUTHTRACE"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: [/IWFND/ERROR_LOG, /IWBEP/ERROR_LOG, /IWFND/GW_CLIENT, /IWFND/TRACES, /UI2/FLIA, /UI2/FLC, STAUTHTRACE]
objets: []
tables: []
liens_internes: [app-fails, trace, tile-missing]
sources:
  - https://help.sap.com/docs/SAP_FIORI_OVERVIEW/47d8a2e60bf2442c8e0675961953eef6/900486cbf1234b638289d41d5fbb5366.html
confiance: recherche
# À confirmer: raccourcis Ctrl+Alt+Shift+P/S, sap-ui-debug et /IWFND/TRACES non confirmés ; confirmé par l'aide : /UI2/FLIA, App Support (menu utilisateur), gestionnaire de contenu, sap-statistics=true
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Quand une application Fiori échoue et que vous devez choisir l’outil qui isole le plus vite la cause : interface, service OData ou autorisation.

## Diagnostic rapide

- « App Support » (menu utilisateur) diagnostique les erreurs d’autorisation, de passerelle et d’exécution (aide SAP).
- `/UI2/FLIA` indique si une intention se résout et quel catalogue ou rôle manque.
- Les journaux d’erreurs OData existent côté passerelle (`/IWFND/ERROR_LOG`) et côté back-end (`/IWBEP/ERROR_LOG`).
- L’outil de trace d’autorisation doit être lancé sur le front-end et sur le back-end.

## Procédure pas à pas

1. Navigateur F12 : onglet Réseau (appels en échec, codes de statut) et Console (erreurs UI5).
2. Menu utilisateur → À propos : identifiant de l’application, composant, version du framework. Raccourcis Ctrl+Alt+Shift+P (informations techniques UI5) et Ctrl+Alt+Shift+S (diagnostic UI5), à confirmer.
3. `/IWFND/ERROR_LOG` (hub passerelle) et `/IWBEP/ERROR_LOG` (back-end) : erreurs OData avec utilisateur et horodatage.
4. `/IWFND/GW_CLIENT` : rejouer l’appel OData pour isoler l’interface du service ; `/IWFND/TRACES` : trace des charges utiles pour un utilisateur (à confirmer).
5. `/UI2/FLIA` : pourquoi cet utilisateur voit-il (ou non) cette intention ? `/UI2/FLC` : contrôles de cohérence du contenu du lanceur (à confirmer).
6. `STAUTHTRACE` sur le front-end et sur le back-end ([[trace]]).
7. Paramètre d’URL `sap-ui-debug=true` pour des sources UI5 lisibles (lent, à confirmer).

## Pièges fréquents

- Lire seulement le journal du front-end : l’erreur est souvent côté back-end.
- Oublier de retirer les paramètres de débogage de l’URL après le test.
- Tracer sans filtre sur l’utilisateur : trace illisible.
- Confondre un contrôle sonde avec une vraie erreur d’autorisation.

## Vérification

- La cause est localisée : interface, service, autorisation ou configuration.
- La correction a été retestée avec l’utilisateur de test.
- Les traces sont désactivées.

## Fiches liées

[[app-fails]] · [[trace]] · [[tile-missing]]
