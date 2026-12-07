---
id: mass-maint
type: procedure
lang: fr
modes: [roles]
domaine: pfcg
titre: "Maintenance de masse des rôles : conseils"
resume: "Régénérer, comparer et mettre à jour de nombreux rôles."
mots_cles: ["masse", "SUPC", "PFUD", "génération", "profils", "rôles dérivés"]
niveau: avance
releases: [S/4 on-prem, RISE]
tcodes: [SUPC, PFUD, PFCG, SE38]
objets: []
tables: []
liens_internes: [derived, role-transport, transport-auth]
sources:
  - https://help.sap.com/docs/ABAP_PLATFORM_NEW/c6e6d078ab99452db94ed7b3b7bbcccf/6d7c8cfd410ea040aadf92e1f78107a4.html
confiance: recherche
# À confirmer: SUPC (génération de masse) et comparaison de masse PFUD / rapport PFCG_TIME_DEPENDENCY lus dans l'aide SAP ; PFCG_MASS_VAL (« là où disponible »), PFCG_ORGFIELD_ROLES et téléchargement/chargement de rôle pour sauvegarde : conservés, non confirmés ; statut obsolète des rapports PFCG_ORGFIELD_CREATE/DELETE/UPGRADE : titre de la note 2625102 vu dans une recherche, contenu non lu
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Après des changements SU24, des imports ou des évolutions de rôles maîtres, quand il faut régénérer ou comparer beaucoup de rôles d’un coup.

## Diagnostic rapide

- `SUPC` : génération de masse des profils (après des changements SU24 ou des imports).
- `PFUD` : comparaison de masse du maître utilisateur ; dans PFCG, Utilitaires → Comparaison de masse (Mass Comparison).
- Le rapport `PFCG_TIME_DEPENDENCY` peut être planifié en arrière-plan pour la comparaison (aide SAP).
- Pour les rôles dérivés, « Generate derived roles » s’applique sur chaque maître après changement.

## Procédure pas à pas

1. Listez les rôles concernés (par maître, par domaine ou par transport).
2. Générez les profils avec `SUPC` pour l’ensemble des rôles concernés.
3. Pour les rôles dérivés, relancez « Generate derived roles » à partir de chaque maître modifié.
4. Lancez la comparaison utilisateur de masse (`PFUD` ou rapport `PFCG_TIME_DEPENDENCY`).
5. Si votre release propose `PFCG_MASS_VAL` (à vérifier dans `SE38`), utilisez-le pour modifier des valeurs dans plusieurs rôles.
6. Sauvegardez avant de modifier : PFCG → Rôle → Télécharger / Charger (fichier texte).
7. Évitez de planifier autour des rapports `PFCG_ORGFIELD_CREATE`, `_DELETE` et `_UPGRADE` : signalés obsolètes par la note SAP 2625102 (titre vu en recherche) ; `PFCG_ORGFIELD_ROLES` est cité par des discussions de la communauté comme diagnostic des rôles dont les niveaux ont été modifiés à la main (statut actuel non confirmé).

## Pièges fréquents

- Promettre un rapport de masse sans vérifier qu’il existe dans votre release (`SE38`).
- Régénérer sans sauvegarde préalable des rôles.
- Oublier la comparaison utilisateur : les profils générés n’arrivent pas dans le maître utilisateur sans elle.
- Lancer la génération de masse en pleine journée sur un système de production chargé.

## Vérification

- Les profils de tous les rôles concernés sont à l’état « généré ».
- La comparaison de masse s’est terminée sans erreur (journal de l’exécution).
- Un utilisateur de test (TEST_USER01) a bien les droits attendus après l’opération.

## Fiches liées

[[derived]] · [[role-transport]] · [[transport-auth]]
