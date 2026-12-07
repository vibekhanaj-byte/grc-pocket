---
id: role-not-working
type: procedure
lang: fr
modes: [roles]
domaine: depannage
titre: "Rôle affecté, mais l’utilisateur ne peut toujours pas agir"
resume: "Liste de contrôle quand l’affectation semble correcte mais que l’accès échoue."
mots_cles: ["rôle non effectif", "profil généré", "comparaison utilisateur", "SU56", "composite", "dérivé"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: [PFUD, SU56, STAUTHTRACE, SU01, PFCG]
objets: []
tables: []
liens_internes: [missing-auth, transport-auth, composite, derived]
sources:
  - https://help.sap.com/docs/ABAP_PLATFORM_NEW/c6e6d078ab99452db94ed7b3b7bbcccf/6d7c8cfd410ea040aadf92e1f78107a4.html
  - https://help.sap.com/docs/SAP_NETWEAVER_740/c6e6d078ab99452db94ed7b3b7bbcccf/42271d24d86211d2961a0000e82de14a.html
  - https://learning.sap.com/courses/exploring-the-authorization-concept-for-sap-s-4hana-and-sap-business-suite/identifying-authorization-checks-in-the-sap-system
confiance: recherche
# À confirmer: comparaison utilisateur (PFUD, rapport PFCG_TIME_DEPENDENCY), composite sans autorisations, tampon utilisateur construit à la connexion et SU56 lus dans les pages SAP ; dates de validité dans l'onglet Rôles de SU01, voyant vert de génération et planification quotidienne de PFCG_TIME_DEPENDENCY : conservés, non confirmés
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Quand l’utilisateur (par exemple TEST_USER01) a bien le rôle dans `SU01` mais l’accès échoue quand même.

## Diagnostic rapide

- Le tampon utilisateur est construit à la connexion : une modification de rôle n’agit qu’après reconnexion ; `SU56` affiche le tampon courant.
- Un rôle composite ne porte aucune autorisation : les droits sont dans les rôles simples.
- Un rôle dérivé hérite du maître : un changement du maître doit être poussé.
- Les profils générés n’arrivent dans le maître utilisateur qu’après la comparaison.

## Procédure pas à pas

1. Vérifiez les dates de validité de l’affectation (`SU01`, onglet Rôles) : futures ou expirées ?
2. Vérifiez que le profil est généré : dans `PFCG`, onglet Autorisations, voyant vert (rouge ou jaune = non généré).
3. Lancez la comparaison utilisateur : `PFCG` → onglet Utilisateur → Comparaison utilisateur, ou en masse avec `PFUD`. L’onglet Profils de `SU01` doit lister le profil.
4. Demandez une reconnexion puis regardez `SU56`.
5. Pour un composite, contrôlez les rôles simples qu’il contient.
6. Pour un dérivé, vérifiez que le maître a bien été poussé (Generate derived roles).
7. Vérifiez le système et le mandant, et que le transport est bien importé en production.
8. Si l’échec persiste, lancez une trace (`STAUTHTRACE`).

## Pièges fréquents

- Chercher un défaut d’autorisation alors que la validité de l’affectation est expirée.
- Oublier la comparaison utilisateur après une génération.
- Croire qu’un composite porte des droits.
- Tester sans reconnexion.

## Vérification

- Après comparaison et reconnexion, `SU56` contient les autorisations attendues.
- Le test fonctionnel passe.
- La cause est consignée pour éviter la répétition.

> [!TIP]
> Planifier le rapport `PFCG_TIME_DEPENDENCY` chaque jour applique automatiquement les dates de validité (planification conseillée dans l’aide SAP pour la comparaison ; fréquence à confirmer).

## Fiches liées

[[missing-auth]] · [[transport-auth]] · [[composite]] · [[derived]]
