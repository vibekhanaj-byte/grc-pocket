---
id: odata-activate
type: procedure
lang: fr
modes: [roles]
domaine: fiori
titre: "Activer un service OData"
resume: "Pour les applications dont le service n’est pas encore actif."
mots_cles: ["service OData", "MAINT_SERVICE", "alias système", "ICF", "IWSG", "S_SERVICE"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: [/IWFND/MAINT_SERVICE, SICF]
objets: []
tables: []
liens_internes: [add-tile, app-fails, fiori-su24]
sources:
  - https://help.sap.com/docs/ABAP_PLATFORM_NEW/cc0c305d2fab47bd808adcad3ca7ee9d/1b023c1cad774eeb8b85b25c86d94f87.html
  - https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/c6c3ffd90792427a9fee1a19df5b0925/fa9344533d2e6757e10000000a44538d.html
confiance: recherche
# À confirmer: activation du service et attribution des autorisations de démarrage (IWSG) lues dans l'aide SAP ; IWSV côté back-end : non confirmé
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Quand une application Fiori échoue parce que son service OData n’est pas activé (erreur 404) ou pas encore appelé.

## Diagnostic rapide

- L’aide SAP demande d’avoir activé le service et de l’avoir appelé au moins une fois avant d’affecter les autorisations de démarrage.
- Un service actif exige aussi un nœud ICF actif.
- Les autorisations de démarrage se donnent par le menu du rôle (groupe de services IWSG) ou via le catalogue.
- `S_SERVICE` avec `*` est possible mais large.

## Procédure pas à pas

1. `/IWFND/MAINT_SERVICE` → Ajouter un service → alias système (LOCAL en déploiement embarqué) → cherchez le nom technique du service dans la bibliothèque d’applications → Ajouter la sélection.
2. Package : `$TMP` pour un test local, un package transportable pour un usage réel.
3. Vérifiez que le nœud ICF est actif (vert) dans la liste des services ou avec `SICF`.
4. Affectez le service dans le rôle : sur le front-end ou le hub, menu du rôle PFCG → valeur par défaut d’autorisation « Service TADIR », type IWSG (nom `<nom technique>_<version sur quatre chiffres>`), ou ajoutez le catalogue, qui apporte les autorisations de démarrage.
5. Générez le rôle (IWSV côté back-end : non confirmé dans les sources lues).
6. Appelez le service une fois pour le tester avec un utilisateur de test.

## Pièges fréquents

- Oublier l’alias système : erreurs 500 ou 503.
- Utiliser `$TMP` pour un usage réel : rien ne se transporte.
- Affecter `S_SERVICE` avec `*` « pour que ça marche ».
- Activer le service sans vérifier le nœud ICF.

## Vérification

- Le service s’affiche actif dans `/IWFND/MAINT_SERVICE`.
- L’appel de test passe pour l’utilisateur de test.
- L’autorisation de démarrage est dans le rôle, pas en `*`.

> [!TIP]
> L’activation est le plus souvent faite par les administrateurs Basis ou Fiori ; le référent sécurité vérifie les autorisations et les rôles.

## Fiches liées

[[add-tile]] · [[app-fails]] · [[fiori-su24]]
