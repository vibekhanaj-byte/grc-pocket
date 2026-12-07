---
id: secu-standard-users
type: procedure
lang: fr
modes: [securite]
domaine: utilisateurs-critiques
titre: "Utilisateurs standard : SAP*, DDIC, EARLYWATCH, TMSADM, SAPCPIC"
resume: Les utilisateurs livrés avec le système sont des cibles connues. Comment les contrôler et les protéger.
mots_cles: [sap*, ddic, earlywatch, tmsadm, sapcpic, rsusr003, mot de passe par défaut, no_automatic_user_sapstar]
niveau: intermediaire
releases: [S/4 on-prem, RISE, ECC]
tcodes: [SU01, RSUSR003, SUIM, RZ11]
objets: [S_USER_GRP]
tables: []
liens_internes: [user-types, locked, critical, secu-password-policy]
sources:
  - https://help.sap.com/docs/SAP_NETWEAVER_700/12a2bc096c53101493cef874af478673/3ecdaccbedc411d3a6510000e835363f.html
  - https://help.sap.com/docs/SAP_NETWEAVER_750/f7dd32926c1c4fcf889a4303d833a22b/4ac3f18f8c352470e10000000a42189c.html
confiance: recherche
# À confirmer: SAP*, DDIC, EARLYWATCH, groupe SUPER, RSUSR003 et login/no_automatic_user_sapstar lus dans l'aide SAP ; TMSADM cité par l'aide parmi les utilisateurs RFC prédéfinis (autre page) ; usage du Security Audit Log pour surveiller ces comptes et restauration/copie de système rétablissant les valeurs par défaut : conservés, non confirmés
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

À la mise en service d’un système (y compris un système restauré ou copié), puis à chaque revue de sécurité trimestrielle. Cette fiche s’appuie sur des pratiques connues ; aucune source officielle n’a été consultée pour la version actuelle.

## Diagnostic rapide

- Les utilisateurs livrés (`SAP*`, `DDIC`, `EARLYWATCH`, `TMSADM`, `SAPCPIC`) existent dans tous les systèmes et sont connus des attaquants.
- Le rapport `RSUSR003` vérifie si leurs mots de passe sont encore ceux par défaut, dans les clients du système. D’après l’aide SAP, il sert à s’assurer que `SAP*` existe dans tous les clients et que les mots de passe standard de `SAP*`, `DDIC` et `SAPCPIC` ont été changés (l’aide renvoie à une note SAP numérotée 40689, citée par l’aide).
- Recommandations de l’aide SAP : définir un nouveau super-utilisateur et désactiver `SAP*` ; changer tous les mots de passe par défaut ; affecter ces utilisateurs au groupe `SUPER` ; verrouiller `DDIC` et `EARLYWATCH`, à déverrouiller seulement si nécessaire ; ne pas supprimer `DDIC` ni ses profils (nécessaire aux installations, mises à niveau et au dictionnaire ABAP). Les clients du système se lisent dans la table `T000`.
- Le paramètre `login/no_automatic_user_sapstar` règle le comportement de `SAP*` lorsqu’il n’existe pas dans un client (défaut 1 dans l’aide NetWeaver 7.50 : l’utilisateur d’urgence doit être activé explicitement).

## Procédure pas à pas

1. Lancez `RSUSR003` et traitez chaque ligne signalée : le mot de passe par défaut est un constat critique.
2. Pour chaque utilisateur standard, notez le type, les rôles et l’état de verrouillage dans `SU01`.
3. Changez les mots de passe par des secrets longs, stockés dans un coffre ; ne les écrivez jamais dans un ticket.
4. Verrouillez les utilisateurs dont vous n’avez pas l’usage (selon votre politique et la documentation SAP pour chacun).
5. Vérifiez le paramètre `login/no_automatic_user_sapstar` avec `RZ11` et documentez la valeur retenue.
6. Contrôlez le groupe d’utilisateurs et les rôles de chaque utilisateur standard, pour qu’aucun profil large ne subsiste.
7. Surveillez les connexions avec ces utilisateurs dans le Security Audit Log ([[ref-audit-log]]).

> [!AUDIT]
> Gardez une capture du résultat de `RSUSR003` avant/après : c’est l’une des premières preuves demandées en audit système.

## Pièges fréquents

- Contrôler un seul client : les clients de test et le client 000 aussi sont concernés.
- Verrouiller `TMSADM` ou `DDIC` sans vérifier l’impact sur le système de transport et les mises à jour.
- Un mot de passe changé mais partagé par e-mail : la fuite est plus dangereuse que le défaut.
- Restaurer ou copier un système : les valeurs par défaut peuvent revenir.

## Vérification

- `RSUSR003` ne signale plus de mot de passe par défaut dans aucun client.
- Chaque utilisateur standard a un propriétaire, un état documenté et un contrôle périodique.
- Le Security Audit Log remonte les connexions anormales sur ces comptes.

## Fiches liées

[[user-types]] · [[locked]] · [[critical]] · [[secu-password-policy]]
