---
id: pfcg-single
type: procedure
lang: fr
modes: [roles]
domaine: pfcg
titre: "Créer un rôle simple dans PFCG, pas à pas"
resume: "Le chemin standard, du rôle vide au rôle testé."
mots_cles: ["PFCG", "rôle simple", "autorisations", "profil", "génération", "statut"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: [PFCG, SU24, STAUTHTRACE, SU01]
objets: []
tables: []
liens_internes: [su24, composite, role-transport, naming]
sources:
  - https://help.sap.com/docs/ABAP_PLATFORM_NEW/ad77b44570314f6d8c3a8a807273084c/5cdeaa77d3d411d3970a0000e82de14a.html
  - https://help.sap.com/docs/SAP_NETWEAVER_740/c6e6d078ab99452db94ed7b3b7bbcccf/42271d24d86211d2961a0000e82de14a.html
confiance: recherche
# À confirmer: statuts (Standard, Maintained, Changed, Manual) et voyants lus dans l'aide SAP ; conseils de méthode (description, désactiver plutôt que supprimer, test avec trace) : issus de la version précédente, non confirmés
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Chaque fois que vous créez un rôle à partir de zéro : c’est le chemin de référence que les autres fiches supposent connu.

## Diagnostic rapide

- Le menu du rôle pilote les propositions SU24 : un menu faux donne des autorisations fausses.
- Les voyants : vert = champs remplis, jaune = champs incomplets, rouge = niveaux organisationnels vides.
- Statut Standard : valeurs SAP inchangées ; Maintained : champ vide à la livraison que vous avez rempli ; Changed : valeur SAP modifiée ; Manual : ajouté à la main (aide SAP).
- Beaucoup d’objets « Manual » indiquent que SU24 est à compléter.

## Procédure pas à pas

1. `PFCG` : saisissez le nom selon la convention, choisissez « Rôle simple ». Description : finalité, responsable et ticket.
2. Onglet Menu : ajoutez transactions, catalogues Fiori, groupes ou espaces, services OData ou web.
3. Onglet Autorisations : « Modifier les données d’autorisation ». N’utilisez un modèle que si vos standards le prévoient.
4. Renseignez d’abord les niveaux organisationnels (société, usine, organisation commerciale) via l’écran dédié, et non champ par champ.
5. Traitez les voyants jaunes et rouges : valeurs exactes dans les champs ouverts ; relisez les objets « Manual » et « Changed ».
6. Désactivez les objets inutiles au lieu de les supprimer (une fusion ultérieure les ramènerait).
7. Générez le profil, puis dans l’onglet Utilisateur, affectez un utilisateur de test (TEST_USER01) et lancez la comparaison.
8. Testez avec cet utilisateur de test, pas avec votre compte, corrigez à l’aide d’une trace, puis transportez ([[role-transport]]).

## Pièges fréquents

- Mettre `*` partout pour faire passer le voyant jaune au vert.
- Renseigner un niveau organisationnel directement dans un champ au lieu de l’écran des niveaux.
- Supprimer un objet au lieu de le désactiver : il revient à la prochaine fusion.
- Tester avec son propre compte, qui peut avoir des droits d’ailleurs.

## Vérification

- Aucun voyant rouge ni jaune restant sans justification.
- Le profil est généré et l’utilisateur de test a été comparé.
- Le test fonctionnel passe sans `SAP_ALL` ; la trace ne montre pas d’échec d’autorisation.

## Fiches liées

[[su24]] · [[composite]] · [[role-transport]] · [[naming]]
