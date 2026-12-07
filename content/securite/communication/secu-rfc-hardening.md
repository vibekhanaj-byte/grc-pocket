---
id: secu-rfc-hardening
type: procedure
lang: fr
modes: [securite]
domaine: communication
titre: "Durcir les appels RFC : S_RFC, destinations et utilisateurs techniques"
resume: "Qui peut appeler quoi par RFC, avec quel compte, et comment le vérifier sans casser les interfaces."
mots_cles: ["rfc", "s_rfc", "sm59", "destination", "interface", "auth/rfc_authority_check"]
niveau: avance
releases: [S/4 on-prem, RISE]
tcodes: [SM59, RZ11, STAUTHTRACE, SUIM]
objets: [S_RFC, S_RFCACL]
tables: [RFCDES]
liens_internes: [rfc-auth, secu-trusted-rfc, critical]
sources:
  - https://help.sap.com/docs/SAP_NETWEAVER_700/108f625f6c53101491e88dc4cf51a6cc/4895128d94cc73eae10000000a42189b.html
  - https://help.sap.com/docs/SAP_NETWEAVER_700/108f625f6c53101491e88dc4cf51a6cc/48956eb194cc73e9e10000000a42189b.html
confiance: recherche
# À confirmer: page de l'aide NetWeaver 7.0 : vérifier les valeurs de auth/rfc_authority_check dans le guide de sécurité de votre release (une source de recherche mentionne que la valeur 0 est déconseillée et que 9 limite aux entrées FUNC) ; champs RFC_TYPE / RFC_NAME / ACTVT = 16 : information d'origine conservée, absente de la page lue, non contredite
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Pour une revue des interfaces RFC d’un système, ou après un constat d’audit sur des droits S_RFC trop larges. Cette fiche s’appuie sur des pratiques et sur la documentation générale SAP ; aucune source officielle n’a encore été consultée pour la version actuelle.

## Diagnostic rapide

- L’objet `S_RFC` contrôle quelles fonctions ou groupes de fonctions un utilisateur peut appeler à distance (champs `RFC_TYPE`, `RFC_NAME`, `ACTVT` = 16) ; d’après l’aide SAP, il vérifie si l’utilisateur défini dans la destination peut appeler le groupe de fonctions du module appelé. Il doit aussi couvrir les groupes techniques de la communication : `SYST` pour les appels RFC depuis des systèmes externes, `ERFC` et `ARFC` pour les appels tRFC/qRFC entre systèmes SAP (aide SAP).
- Le contrôle automatique n’a lieu que si le paramètre `auth/rfc_authority_check` vaut 1 (aide SAP) ; lisez sa valeur avec `RZ11`. Entre systèmes, il ne s’applique pas aux systèmes reconnus comme « de confiance » ([[secu-trusted-rfc]]).
- Les destinations sont dans `SM59` (table `RFCDES`) ; le compte utilisé est celui de la destination ou, pour une confiance, l’utilisateur courant.

## Procédure pas à pas

1. Listez les destinations RFC avec `SM59`, par type de connexion, et identifiez leur propriétaire.
2. Pour chaque destination, notez le compte de connexion et vérifiez qu’il s’agit d’un utilisateur technique dédié, pas d’un compte nominatif.
3. Lisez `auth/rfc_authority_check` avec `RZ11` et comparez à votre politique.
4. Recherchez avec `SUIM` les rôles contenant `S_RFC` avec `*` en `RFC_NAME` (groupe de fonctions) ; chaque cas est un écart à justifier.
5. Pour un compte technique donné, démarrez une trace `STAUTHTRACE`, laissez passer le trafic, puis relevez les fonctions réellement appelées.
6. Remplacez le `*` par les groupes de fonctions relevés, dans DEV, puis transportez.
7. Retestez l’interface et gardez la trace comme preuve.

## Pièges fréquents

- Retirer `S_RFC` sans trace préalable : l’interface s’arrête en production. Gardez les groupes techniques (`SYST`, `ERFC`, `ARFC`) qui servent à la communication.
- Corriger le rôle mais pas la destination : un mot de passe stocké dans `SM59` reste une porte ouverte.
- Oublier les appels « trusted » : voir [[secu-trusted-rfc]].
- Donner `SAP_ALL` à un compte technique « pour que ça marche ».

## Vérification

- Aucun rôle de compte technique ne contient `S_RFC` avec `*` sans justification écrite.
- Chaque destination a un propriétaire et un compte dédié documentés.
- Une trace récente prouve que les droits restants suffisent.

## Fiches liées

[[rfc-auth]] · [[secu-trusted-rfc]] · [[critical]]
