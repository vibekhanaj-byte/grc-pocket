---
id: derived
type: procedure
lang: fr
modes: [roles]
domaine: pfcg
titre: "Rôles maître et dérivés (niveaux organisationnels)"
resume: "Un rôle maître, plusieurs copies différenciées par les niveaux organisationnels."
mots_cles: ["rôle dérivé", "rôle maître", "niveau organisationnel", "dériver", "héritage"]
niveau: avance
releases: [S/4 on-prem, RISE]
tcodes: [PFCG, SU24]
objets: []
tables: []
liens_internes: [composite, mass-maint, role-design-principles]
sources:
  - https://learning.sap.com/courses/exploring-the-authorization-concept-for-sap-s-4hana-and-sap-business-suite/implementing-a-derived-role-strategy
  - https://help.sap.com/docs/ABAP_PLATFORM_NEW/ad77b44570314f6d8c3a8a807273084c/5cdeaa77d3d411d3970a0000e82de14a.html
confiance: recherche
# À confirmer: héritage du menu, génération et transfert des niveaux organisationnels lus dans le cours SAP Learning (cite la note SAP 314513) ; promotion d'un champ en niveau organisationnel et statut des rapports PFCG_ORGFIELD_* : titre de la note 2625102 vu seulement dans un résultat de recherche
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Quand plusieurs rôles ont le même contenu fonctionnel et ne diffèrent que par les valeurs organisationnelles (société BUKRS 1010 ou 2020, usine, organisation commerciale).

## Diagnostic rapide

- Un rôle dérivé hérite du menu et des fonctions du rôle référencé ; les affectations d’utilisateurs ne sont pas héritées (cours SAP Learning).
- Le menu se maintient uniquement dans le rôle d’origine ; les changements s’appliquent immédiatement à tous les rôles dérivés.
- Les niveaux organisationnels ne sont transférés qu’à la première modification des données d’autorisation du rôle dérivé, et ne sont pas écrasés s’ils sont déjà renseignés (le cours cite la note SAP 314513).
- La relation d’héritage peut être supprimée, mais pas rétablie.

## Procédure pas à pas

1. Créez et testez le rôle maître : menu complet, autorisations complètes, niveaux organisationnels génériques.
2. Créez le rôle dérivé dans `PFCG` et renseignez « Dériver du rôle » (Derive from Role) dans l’onglet Description.
3. Enregistrez : le menu hérité apparaît tout de suite et n’est pas modifiable dans le dérivé.
4. Dans l’onglet Autorisations, copiez les données depuis le rôle maître pour le remplissage initial, puis renseignez les niveaux organisationnels propres au dérivé.
5. Après chaque évolution du maître, utilisez « Generate derived roles » pour pousser les changements et générer les profils.
6. Transportez le maître et les dérivés ensemble ([[role-transport]]).
7. Si un champ autre qu’un niveau organisationnel doit varier (par exemple un type de document), créez des maîtres séparés ; la promotion d’un champ en niveau organisationnel passe par des rapports `PFCG_ORGFIELD_CREATE` (et voisins) signalés obsolètes par la note SAP 2625102 (titre vu dans une recherche, à vérifier dans votre système).

## Pièges fréquents

- Modifier à la main les autorisations d’un dérivé : elles risquent d’être remplacées à la prochaine génération depuis le maître.
- Croire que les niveaux organisationnels se mettent à jour partout : ils ne sont transférés qu’à la première modification.
- Dériver un rôle qui contient des variations de fond (pas seulement organisationnelles) : préférez des rôles distincts.
- Supprimer la relation d’héritage sans le vouloir : l’opération est irréversible.

## Vérification

- Chaque dérivé pointe vers le bon maître (champ « Dériver du rôle »).
- Les valeurs organisationnelles du dérivé correspondent à son périmètre (BUKRS 1010 pour le dérivé de la société 1010, par exemple).
- Le profil du dérivé est généré et comparé après chaque poussée depuis le maître.

## Fiches liées

[[composite]] · [[mass-maint]] · [[role-design-principles]]
