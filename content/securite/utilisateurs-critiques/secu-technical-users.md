---
id: secu-technical-users
type: procedure
lang: fr
modes: [securite]
domaine: utilisateurs-critiques
titre: "Comptes techniques : propriétaire, type et droits minimaux"
resume: "Cadrer les comptes utilisés par les interfaces et les jobs, sans les laisser devenir des super-utilisateurs."
mots_cles: ["compte technique", "système", "communication", "interface", "mot de passe", "propriétaire"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: [SU01, SUIM, STAUTHTRACE]
objets: [S_RFC]
tables: [USR02]
liens_internes: [user-types, secu-rfc-hardening, secu-sap-all-review]
sources:
  - https://help.sap.com/docs/SAP_NETWEAVER_700/12a2bc096c53101493cef874af478673/3d3272396ace5534e10000000a11405a.html
confiance: recherche
# À confirmer: types d'utilisateur (Dialogue, Système, Communication, Service, Référence) lus dans l'aide SAP ; absence de connexion interactive pour Système/Communication : confirmée par la définition lue (« sans dialogue ») et par résumé de recherche ; expiration de mot de passe et propriétaire des comptes techniques : non confirmés, conservés
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Pour inventorier et assainir les comptes de type système ou communication utilisés par les interfaces. Cette fiche s’appuie sur des pratiques et sur la documentation générale SAP ; aucune source officielle n’a encore été consultée pour la version actuelle.

## Diagnostic rapide

- Les types Système et Communication ne servent pas à la connexion interactive. D’après l’aide SAP : Système = traitement en arrière-plan et communication au sein d’un système (utilisateurs RFC pour ALE, Workflow, TMS, CUA) ; Communication = communication sans dialogue pour des appels RFC externes ; Service = utilisateur de dialogue pour un grand groupe anonyme ; Référence = utilisateur sans personne, sans connexion possible.
- Un compte technique sans propriétaire et sans trace d’usage est un risque.
- Leur mot de passe ne suit pas toujours la même expiration que celui des comptes nominatifs.

## Procédure pas à pas

1. Listez les comptes par type avec `SUIM` ou `SU01`.
2. Attribuez un propriétaire et un motif à chaque compte.
3. Vérifiez le type : un compte de type Dialogue utilisé par une interface est un écart.
4. Relevez les rôles ; remplacez les profils larges par des rôles ciblés.
5. Validez les droits avec une trace `STAUTHTRACE` sur le trafic réel.
6. Stockez les mots de passe dans un coffre et planifiez leur rotation coordonnée.
7. Revoyez la liste à échéance fixe.

## Pièges fréquents

- Un compte partagé entre plusieurs interfaces.
- Changer un mot de passe sans prévenir l’interface.
- Compte de type Dialogue pour un traitement automatique.
- Aucun propriétaire connu après un départ.

## Vérification

- Chaque compte technique a propriétaire, type correct et rôles minimaux.
- Les mots de passe sont en coffre.
- La revue est datée.

## Fiches liées

[[user-types]] · [[secu-rfc-hardening]] · [[secu-sap-all-review]]
