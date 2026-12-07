---
id: su24-custom-tcode
type: procedure
lang: fr
modes: [roles]
domaine: su24
titre: Alimenter SU24 pour une transaction Z
resume: Faire proposer les bons objets d’autorisation par PFCG pour un développement client, à partir d’une trace.
mots_cles: [su24, transaction Z, développement spécifique, proposition, trace, authority-check, pfcg]
niveau: avance
releases: [ECC, S/4 on-prem, RISE]
tcodes: [SU24, SU21, STAUTHTRACE, PFCG, SE93]
objets: [S_TCODE]
tables: []
liens_internes: [su22-vs-su24, trace, pfcg-single]
sources:
  - https://help.sap.com/docs/ABAP_PLATFORM_NEW/c6e6d078ab99452db94ed7b3b7bbcccf/1ece3075dd4e4116b23e006552374ffc.html
  - https://help.sap.com/doc/saphelp_nw74/7.4.16/en-US/9c/6a76e9725b4b12a11064bd0d083b00/content.htm
confiance: recherche
# À confirmer: procédure SU24 (statuts Yes / Yes Without Values / No, indicateurs Check / Do not check, ajout depuis la trace, règles pour ACTVT, variables organisationnelles et champs DUMMY) lue dans l'aide SAP ABAP Platform ; contrôle des objets par SU21, voyants de maintenance, transport des données SU24 et rôle de test : conservés, non confirmés par une page lue
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Un développement client (transaction Z, rapport, service) est ajouté à des rôles, mais PFCG ne propose aucun objet métier : chaque rôle est complété à la main, ce qui produit des objets « manuels » incohérents. Méthode de travail ; la maintenance des valeurs par défaut dans SU24 est décrite dans l’aide SAP (libellés cités en anglais).

## Diagnostic rapide

- Dans l’arbre PFCG, la transaction n’a que `S_TCODE` et beaucoup d’objets « manuels ».
- Les erreurs d’autorisation de l’utilisateur nomment des objets absents du rôle.
- Le développeur confirme que le code contient des `AUTHORITY-CHECK`.

## Procédure pas à pas

1. Demandez au développeur la liste des objets contrôlés par le programme (et leurs champs).
2. Vérifiez chaque objet dans `SU21` : champs et valeurs d’activité autorisées.
3. Confirmez par une trace (`STAUTHTRACE`) avec un utilisateur disposant de droits larges en développement : les objets réellement appelés apparaissent.
4. Dans `SU24`, onglet Application, saisissez la transaction (ou l’application) et exécutez : pour un développement client, la liste est vide. Ajoutez chaque objet (Object → Add Authorization Object, ou Add Object from Trace en mode modification, la trace pouvant être locale ou distante), puis fixez son statut par défaut : Yes, Yes Without Values ou No.
5. Renseignez des valeurs de champ minimales (par exemple ACTVT 03 pour un affichage) plutôt que `*`. Pour ACTVT, saisissez seulement les activités prévues dans la définition de l’objet ; laissez vides les champs que l’on ne remplit qu’au moment de définir le rôle ; les champs d’unité organisationnelle reçoivent automatiquement une variable que l’on ne modifie pas. Si aucun champ ne peut recevoir de valeur par défaut, choisissez Yes Without Values.
6. Dans un rôle de test, ajoutez la transaction au menu, relisez les données d’autorisation et vérifiez les voyants.
7. Transportez les données `SU24`, puis les rôles.

> [!AUDIT]
> Gardez la trace et la liste des objets dans le ticket : elles justifient que les valeurs proposées sont minimales.

## Pièges fréquents

- Copier les objets d’une transaction voisine sans trace : on ajoute des accès non nécessaires.
- Proposer `*` pour aller vite : tous les rôles futurs héritent de cette ouverture.
- Désactiver le contrôle (indicateur Do not check) : l’instruction AUTHORITY-CHECK renvoie alors toujours 0. L’aide SAP le réserve à des cas exceptionnels et l’interdit pour les objets Basis et RH ; si la transaction ne fonctionne pas sans l’autorisation, gardez Check, statut Yes et des valeurs adaptées.
- Oublier les contrôles conditionnels : la trace doit couvrir plusieurs scénarios (créer, modifier, afficher).
- Ne pas retester un utilisateur réel avec un rôle ne contenant que les propositions.

## Vérification

- PFCG propose les objets sans saisie manuelle pour la nouvelle transaction.
- Un utilisateur de test avec ce seul rôle exécute les scénarios sans erreur.
- Les valeurs proposées sont les plus restrictives possible.

## Fiches liées

[[su22-vs-su24]] · [[trace]] · [[pfcg-single]]
