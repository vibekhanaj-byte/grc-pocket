---
id: rfc-auth
type: procedure
lang: fr
modes: [roles, securite]
domaine: depannage
titre: "Appel RFC en échec pour cause d’autorisation"
resume: "S_RFC et l’utilisateur appelant."
mots_cles: ["RFC", "S_RFC", "S_RFCACL", "STAUTHTRACE", "destination SM59", "trusted"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: [STAUTHTRACE, SUIM, SM59]
objets: [S_RFC]
tables: []
liens_internes: [secu-rfc-hardening, secu-trusted-rfc, trace]
sources:
  - https://help.sap.com/docs/ABAP_PLATFORM_NEW/c6e6d078ab99452db94ed7b3b7bbcccf/4ca0ac7a68243b9ee10000000a42189b.html?locale=en-US
  - https://help.sap.com/docs/SAP_NETWEAVER_700/108f625f6c53101491e88dc4cf51a6cc/48956eb194cc73e9e10000000a42189b.html
confiance: recherche
# À confirmer: contrôle de S_RFC sur le groupe de fonctions puis sur le nom du module de fonction, paramètre auth/rfc_authority_check et rôle de S_RFCACL pour les systèmes de confiance : lus dans l'aide SAP ; détermination de l'utilisateur par la destination SM59 ou l'utilisateur courant (trusted) et rapport RSUSR_S_RFC : conservés, non confirmés
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Quand un appel RFC (interface, appel système à système) échoue avec une erreur d’autorisation.

## Diagnostic rapide

- L’aide SAP : lors d’un appel RFC, le système appelé contrôle `S_RFC` sur le nom du groupe de fonctions ; si ce contrôle échoue, il contrôle aussi le nom du module de fonction.
- Le contrôle se règle avec `auth/rfc_authority_check`.
- Pour les systèmes de confiance, l’objet `S_RFCACL` intervient (voir [[secu-trusted-rfc]]).
- L’utilisateur de l’appel est celui de la destination `SM59` du système appelant, ou l’utilisateur courant en RFC de confiance (à confirmer).

## Procédure pas à pas

1. Identifiez quel utilisateur exécute l’appel : celui de la destination `SM59` côté appelant, ou l’utilisateur courant en RFC de confiance.
2. Tracez cet utilisateur dans le système cible avec `STAUTHTRACE` pendant que l’appel se reproduit.
3. Relevez les contrôles `S_RFC` en échec : type (`RFC_TYPE` FUGR ou FUNC), nom (`RFC_NAME`) et `ACTVT` 16.
4. Pour une relation de confiance, cherchez aussi un échec sur `S_RFCACL`.
5. Ajoutez au rôle le groupe de fonctions ou le module relevé dans la trace, jamais `*`.
6. Passez par le processus de changement habituel (développement, transport, comparaison), puis refaites l’appel.

## Pièges fréquents

- Accorder `S_RFC` avec `*` pour que l’interface « marche ».
- Tracer le système appelant au lieu du système cible.
- Oublier les groupes techniques (`SYST`, `ERFC`, `ARFC`) quand on resserre `S_RFC`.
- Chercher un rapport dédié sans le confirmer : utilisez `SUIM` par valeurs d’autorisation.

## Vérification

- L’appel RFC réussit avec un rôle sans `*` sur `S_RFC`.
- La trace ne montre plus d’échec sur `S_RFC` ou `S_RFCACL`.
- Le changement du rôle est tracé dans un ticket.

> [!NOTE]
> Rapport `RSUSR_S_RFC` : non confirmé dans les sources publiques ; pour savoir qui détient `S_RFC`, utilisez `SUIM` (rôles ou utilisateurs par valeurs d’autorisation sur `S_RFC`) et confirmez avec une trace.

## Fiches liées

[[secu-rfc-hardening]] · [[secu-trusted-rfc]] · [[trace]]
