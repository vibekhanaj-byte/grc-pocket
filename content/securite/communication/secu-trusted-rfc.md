---
id: secu-trusted-rfc
type: procedure
lang: fr
modes: [securite]
domaine: communication
titre: "Relations de confiance RFC (Trusted RFC) et S_RFCACL"
resume: "Comment un système « de confiance » appelle l’autre sans mot de passe, et comment contrôler ces relations."
mots_cles: ["trusted rfc", "s_rfcacl", "smt1", "confiance", "rfcsysacl", "sso"]
niveau: avance
releases: [S/4 on-prem, RISE]
tcodes: [SMT1, SM59, STAUTHTRACE]
objets: [S_RFCACL, S_RFC]
tables: [RFCSYSACL]
liens_internes: [secu-rfc-hardening, rfc-auth]
sources:
  - https://help.sap.com/docs/SAP_NETWEAVER_700/108f625f6c53101491e88dc4cf51a6cc/48956eb194cc73e9e10000000a42189b.html
  - https://help.sap.com/docs/SAP_NETWEAVER_700/108f625f6c53101491e88dc4cf51a6cc/4895128d94cc73eae10000000a42189b.html
confiance: recherche
# À confirmer: SMT1, rôle trusted/trusting et S_RFCACL confirmés par page lue ; champs RFC_SYSID/RFC_CLIENT/RFC_USER, table RFCSYSACL et exclusion de S_RFCACL de SAP_ALL confirmés seulement par résumé de recherche
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Quand une interface « sans mot de passe » existe entre deux systèmes et que vous devez en valider le périmètre. Cette fiche s’appuie sur des pratiques et sur la documentation générale SAP ; aucune source officielle n’a encore été consultée pour la version actuelle.

## Diagnostic rapide

- Une relation de confiance est déclarée dans le système appelé, dit « trusting », avec `SMT1` ; le système appelant est le « trusted » (aide SAP). Les entrées sont stockées dans la table `RFCSYSACL` (d’après des résultats de recherche). Le système appelant utilise une destination `SM59` vers le système appelé.
- L’objet `S_RFCACL` décide quels systèmes, clients et utilisateurs sont acceptés ; un `*` dans ces champs élargit fortement la confiance.
- Le risque : compromettre un système de confiance donne accès à tous ceux qui lui font confiance.
- L’aide SAP signale la fonction `AUTHORITY_CHECK_TRUSTED_SYSTEM` pour contrôler à l’avance les droits des utilisateurs connectés.

## Procédure pas à pas

1. Dans chaque système appelé, ouvrez `SMT1` et listez les systèmes de confiance.
2. Supprimez les relations sans usage connu, après validation du propriétaire de l’interface.
3. Avec `SUIM`, cherchez les rôles contenant `S_RFCACL` et lisez les champs `RFC_SYSID`, `RFC_CLIENT`, `RFC_USER`.
4. Refusez les valeurs `*` : listez les systèmes, clients et utilisateurs attendus.
5. Vérifiez les destinations `SM59` correspondantes : option « utilisateur courant » ou compte fixe.
6. Tracez un appel avec `STAUTHTRACE` côté appelé pour confirmer l’objet vérifié.
7. Documentez le schéma de confiance (qui fait confiance à qui) et planifiez sa revue.

## Pièges fréquents

- Considérer la confiance comme symétrique : elle ne l’est pas.
- Laisser une confiance vers un système décommissionné ou copié.
- Accorder `S_RFCACL` avec `*` à un rôle de support.
- Ne contrôler que la production alors qu’un système de test de confiance y accède.

## Vérification

- La liste `SMT1` correspond au schéma de confiance documenté.
- Aucun rôle ne porte `S_RFCACL` avec `*` non justifié.
- Le schéma est relu au moins une fois par an.

## Fiches liées

[[secu-rfc-hardening]] · [[rfc-auth]]
