---
id: fiori-su24
type: procedure
lang: fr
modes: [roles]
domaine: fiori
titre: "SU24 pour les services OData"
resume: "Faire proposer par les rôles Fiori les bonnes autorisations back-end."
mots_cles: ["SU24", "IWSG", "IWSV", "service OData", "TADIR Service", "PFCG"]
niveau: avance
releases: [S/4 on-prem, RISE]
tcodes: [SU24, PFCG]
objets: []
tables: []
liens_internes: [su24, odata-activate, fiori-arch]
sources:
  - https://learning.sap.com/courses/exploring-the-authorization-concept-for-sap-fiori-on-sap-s-4hana/creating-business-roles-for-sap-fiori-content
confiance: recherche
# À confirmer: IWSG pour le menu de rôle PFCG, IWSV côté back-end (propositions métier), logique catalogue → services OData → autorisations lus dans l'aide et les cours SAP ; format du nom IWSG (version sur quatre chiffres) et propositions livrées par SAP pour les services standard : conservés, non confirmés
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Quand un rôle Fiori ne propose pas les bonnes autorisations back-end pour un service OData, standard ou développé chez vous (service Z).

## Diagnostic rapide

- Dans `SU24`, choisissez le type **Service TADIR** puis `R3TR IWSG` (métadonnées du groupe de services de la passerelle, front-end ; confirmé pour les menus de rôle PFCG dans l’aide SAP) ou `R3TR IWSV` (service back-end ; non confirmé dans les sources lues).
- Format du nom IWSG : `<nom technique>_<version sur quatre chiffres avec zéros>`.
- SAP livre des propositions pour les services standard ; les services Z demandent que vous les maintenez à partir d’une trace.
- Dans `PFCG`, ajouter le service au menu récupère ces propositions, comme pour une transaction.
- Selon le cours SAP Learning lu, les services OData portent les valeurs par défaut des autorisations métier proposées par SAP ; ajouter un catalogue au menu du rôle détermine les services OData du catalogue et inclut leurs autorisations (autorisation de démarrage du fournisseur de données et du fournisseur de modèle, plus les autorisations métier). SAP recommande d’ajouter le catalogue : les autorisations suivent ses évolutions. Pour une application héritée, ajouter la transaction ou l’application Web Dynpro au menu a le même effet, mais le catalogue est plus efficace.

## Procédure pas à pas

1. Identifiez le service OData (standard ou Z) et son type d’objet (IWSG ou IWSV).
2. Tracez l’application pour relever les objets d’autorisation réellement contrôlés côté back-end ([[trace]]).
3. Dans `SU24`, créez ou ouvrez l’entrée du service (type Service TADIR).
4. Ajoutez les objets relevés avec leurs valeurs proposées, sans `*` injustifié.
5. Dans `PFCG`, ajoutez le service au menu du rôle et vérifiez que les propositions apparaissent.
6. Transportez la maintenance SU24 puis régénérez les rôles concernés.

## Pièges fréquents

- Maintenir le mauvais type (IWSG contre IWSV) : les propositions n’apparaissent pas. Selon le cours SAP Learning lu, les valeurs par défaut SU24 des objets IWSG ne contiennent que les autorisations de démarrage (front-end), tandis que celles des objets IWSV contiennent surtout les objets d’autorisation métier utilisés à l’exécution du service (back-end).
- Oublier le zéro de tête de la version dans le nom IWSG.
- Compter sur des propositions SAP pour un service Z : elles n’existent pas.
- Ne pas retracer après un changement du service.

## Vérification

- Le service ajouté au menu apporte les objets et valeurs attendus.
- Aucun objet « Manuel » inutile n’est resté dans le rôle.
- L’application fonctionne avec l’utilisateur de test sans `*` sur les objets métier.

## Fiches liées

[[su24]] · [[odata-activate]] · [[fiori-arch]]
