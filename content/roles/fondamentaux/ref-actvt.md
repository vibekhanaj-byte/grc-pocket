---
id: ref-actvt
type: reference
lang: fr
modes: [roles]
domaine: fondamentaux
titre: "Valeurs d’activité (ACTVT)"
resume: "Les codes d’activité courants et leur sens."
mots_cles: ["ACTVT", "activité", "01", "02", "03", "06", "SU21"]
niveau: debutant
releases: [S/4 on-prem, RISE]
tcodes: [SU21]
objets: []
tables: []
liens_internes: [ref-objects, display-role]
sources:
  - https://help.sap.com/doc/saphelp_nw73ehp1/7.31.19/en-US/48/8d1c05ae444e6ee10000000a421937/content.htm
  - https://learning.sap.com/courses/exploring-the-authorization-concept-for-sap-s-4hana-and-sap-business-suite/explaining-elements-and-terminology-of-the-abap-authorization-concept
confiance: recherche
# À confirmer: 01, 02, 03, 05, 06, 08, 24 et F4 confirmés par le cours SAP Learning lu (valeurs de S_USER_GRP) ; 16 (exécuter) par l'aide de S_RFC (résumé de recherche) ; 07, 10, 43, 70 et A9 : conservés, non confirmés par une page lue (consulter SU21 / table TACT) ; le sens exact de 22 et 70 varie selon l'objet
last_reviewed: '2026-12-07'
---

| Valeur | Sens |
| --- | --- |
| 01 | Créer / générer |
| 02 | Modifier |
| 03 | Afficher |
| 05 | Verrouiller |
| 06 | Supprimer |
| 07 | Activer / générer |
| 08 | Afficher les documents de modification |
| 10 | Comptabiliser |
| 16 | Exécuter |
| 22 | Affecter |
| 24 | Archiver |
| 43 | Libérer |
| 70 | Administrer |
| A9 | Envoyer |
| F4 | Aide à la saisie |

> [!NOTE]
> Chaque objet n’accepte que certaines valeurs : consultez la documentation de l’objet dans `SU21`. Selon le cours SAP Learning lu, la table `TACT` (visible par `SM30`) contient toutes les activités possibles et la table `TACTZ` (visible par `SE16`) les activités valides pour chaque objet. Le sens d’une valeur peut dépendre de l’objet : pour `S_USER_GRP`, le cours donne 22 = ajouter des utilisateurs à des rôles, 78 = affecter, 36 = maintenance étendue, 50 = déplacer, 68 = modéliser, PP = définir un mot de passe productif.
