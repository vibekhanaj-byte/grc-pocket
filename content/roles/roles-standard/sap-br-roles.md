---
id: sap-br-roles
type: procedure
lang: fr
modes: [roles]
domaine: roles-standard
titre: "Rôles métier SAP_BR_* : copier et adapter"
resume: Les rôles livrés sont des modèles. Comment les retrouver, les copier dans l’espace client et les affiner.
mots_cles: [sap_br, rôle métier, business role, catalogue métier, copie, espace de noms client, modèle]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: [PFCG, STC01]
objets: []
tables: []
liens_internes: [fiori-first-redesign, catalogs, add-tile, derived]
sources:
  - https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/021b182b0c47416c8fafed67ebfd78a9/3a739dda36f144ceb151ff0cacb55b48.html
  - https://learning.sap.com/courses/exploring-the-authorization-concept-for-sap-fiori-on-sap-s-4hana/explaining-sap-fiori-authorization-model
confiance: recherche
# À confirmer: préfixe SAP_BR_ des rôles métier et catalogues métier de forme SAP_<domaine>_BC_… (exemple lu : SAP_BR_BILLING_SPECIALIST_ISU avec SAP_ISU_BC_BIL_SPECIALIST) lus dans l'aide SAP ; livraison des rôles comme modèles et exclusion d'un usage productif direct : résumé de recherche d'un guide de bonnes pratiques SAP (2018) ; copie dans l'espace de noms client et STC01 : conservés, non confirmés ; blogs SAP Community cités par la version précédente : illisibles (HTTP 403)
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Au démarrage d’un projet de rôles S/4HANA, ou quand on vous demande « quel rôle SAP donne cette application ? ». Selon les billets SAP cités en source, SAP livre des rôles métier comme points de départ à copier puis affiner, et non comme rôles productifs.

## Diagnostic rapide

- Le préfixe `SAP_BR_` désigne par convention un rôle d’autorisation représentant un rôle métier (exemple lu dans l’aide SAP : `SAP_BR_BILLING_SPECIALIST_ISU`, associé au catalogue `SAP_ISU_BC_BIL_SPECIALIST`, donc de forme `SAP_<domaine>_BC_…`) ; les catalogues métier suivent par convention `SAP_BC_` (certains anciens catalogues y échappent).
- Les rôles et catalogues SAP ne se modifient pas : on les copie dans l’espace de noms client.

## Procédure pas à pas

1. Dans la bibliothèque des applications Fiori, repérez le rôle métier correspondant au poste ciblé et ses catalogues.
2. Dans `PFCG`, ouvrez le rôle `SAP_BR_*` et lisez son menu (catalogues, éventuellement espaces et pages).
3. Copiez-le dans votre espace de noms selon votre convention de nommage ; la copie PFCG recopie ce que le rôle contient et rien de plus.
4. Retirez ce qui n’est pas nécessaire (catalogues superflus) ou ajoutez des catalogues métier supplémentaires pour composer votre propre rôle.
5. Complétez les autorisations : niveaux d’organisation, valeurs de champs, services OData côté back-end.
6. Pour traiter beaucoup de rôles d’un coup, regardez les listes de tâches d’activation de contenu (voir `STC01`) plutôt que PFCG rôle par rôle ; vérifiez le nom exact de la liste pour votre release.
7. Testez avec un utilisateur de test et analysez les écarts par une trace.

## Pièges fréquents

- Affecter directement le rôle `SAP_BR_*` aux utilisateurs : il n’est pas conçu pour la production et contient souvent plus que nécessaire.
- Copier sans réviser les niveaux d’organisation : les listes restent vides sans erreur.
- Mélanger un rôle copié et un rôle créé de zéro pour le même poste : doublons et conflits de SoD.
- Ne pas documenter l’écart avec le modèle SAP : la prochaine montée de version rend la comparaison pénible.

## Vérification

- Le rôle copié est dans l’espace client, avec propriétaire et description renseignés.
- Les catalogues du menu correspondent aux tâches validées avec le métier.
- Une analyse de risques (ARA) ne remonte pas de conflit non attendu.

## Fiches liées

[[fiori-first-redesign]] · [[catalogs]] · [[add-tile]] · [[derived]]
