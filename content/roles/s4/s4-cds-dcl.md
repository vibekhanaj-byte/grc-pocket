---
id: s4-cds-dcl
type: procedure
lang: fr
modes: [roles]
domaine: s4
titre: Autorisations des CDS views (DCL / access control)
resume: Pourquoi une application Fiori peut montrer des données sans contrôle PFCG, ou aucune donnée du tout, selon le rôle DCL.
mots_cles: [cds, dcl, define role, access control, aspect pfcg_auth, authorizationcheck, odata, analytique]
niveau: avance
releases: [S/4 on-prem, RISE, Public Cloud]
tcodes: [PFCG, STAUTHTRACE, SU53]
objets: []
tables: []
liens_internes: [s4-rap-auth, trace, app-fails]
sources:
  - https://help.sap.com/docs/abap-cloud/abap-data-models/cds-authorization-concept
  - https://help.sap.com/doc/abapdocu_753_index_htm/7.53/en-US/abencds_f1_define_role.htm
confiance: recherche
# À confirmer: contrôle d'accès CDS (conditions littérales, conditions PFCG sur objet d'autorisation, conditions d'aspect définies par l'utilisateur) lu dans l'aide SAP ; effet de #NOT_REQUIRED sans rôle DCL (accès complet) cité de la documentation ABAP, non relu ici ; utilisation de STAUTHTRACE/SU53 pour le dépannage : conservée, non confirmée
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Une application Fiori ou un rapport basé sur des CDS views affiche une liste vide malgré un rôle correct, ou au contraire montre des données à un utilisateur qui ne devrait pas les voir. Les contrôles se jouent alors dans le contrôle d’accès CDS (DCL), pas seulement dans le code d’application.

## Diagnostic rapide

- L’annotation `@AccessControl.authorizationCheck` de la vue décide de l’application du contrôle ; avec `#NOT_REQUIRED` et sans rôle DCL, tous les utilisateurs ont un accès complet à l’entité, d’après la documentation ABAP.
- Un rôle DCL (`DEFINE ROLE`) ajoute des conditions : valeurs littérales, conditions PFCG (`ASPECT pfcg_auth`) ou conditions utilisateur.
- Sans autorisation correspondante dans PFCG, aucune donnée n’est lue.

## Procédure pas à pas

1. Identifiez la CDS view derrière l’application (outils de diagnostic Fiori, bibliothèque des applications).
2. Faites reproduire le problème par l’utilisateur et lancez `STAUTHTRACE` : les contrôles issus du DCL apparaissent comme des contrôles d’objets d’autorisation.
3. Relevez l’objet et les champs : ils correspondent à la condition `ASPECT pfcg_auth (objet, champ, …)` du rôle DCL.
4. Dans le rôle PFCG, ajoutez l’objet avec les valeurs adaptées (activités, niveaux d’organisation).
5. Rechargez les données d’autorisation, régénérez le profil, refaites la comparaison utilisateur.
6. Retestez ; contrôlez aussi l’accès indirect, car l’accès implicite ne s’applique qu’à l’accès direct à l’entité par ABAP SQL.
7. Si la vue n’a aucun rôle DCL alors qu’elle expose des données sensibles, remontez-le au développement.

> [!S4]
> Les rôles DCL sont attribués implicitement à tous les utilisateurs ; la restriction par utilisateur vient des conditions PFCG ou des conditions utilisateur, pas d’une affectation de rôle.

## Pièges fréquents

- Chercher un objet manquant dans le code de l’application alors que le contrôle est dans le DCL.
- Penser qu’une condition à plusieurs valeurs est un ET : les valeurs d’un même champ se combinent en OU, les champs d’une même autorisation en ET, plusieurs autorisations en OU.
- Oublier que `WITH PRIVILEGED ACCESS` dans une requête ABAP SQL contourne le contrôle d’accès pour cette instruction.
- Garder des contrôles classiques pour l’autorisation de démarrage : le DCL protège les données, pas le lancement de l’application.

## Vérification

- La trace ne montre plus d’échec (RC 4) sur l’objet du DCL pour le rôle testé.
- Un utilisateur sans l’autorisation voit une liste vide, comme prévu.
- Les données visibles correspondent aux niveaux d’organisation du rôle.

## Fiches liées

[[s4-rap-auth]] · [[trace]] · [[app-fails]]
