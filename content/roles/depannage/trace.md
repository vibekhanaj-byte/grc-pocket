---
id: trace
lang: fr
modes: [roles]
domaine: depannage
titre: "Lancer une trace d’autorisation (STAUTHTRACE / ST01)"
resume: "Quand SU53 ne suffit pas : capturer tous les contrôles rencontrés par l’utilisateur."
mots_cles: ["STAUTHTRACE", "ST01", "STUSERTRACE", "trace", "auth/auth_user_trace", "code retour"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: [STAUTHTRACE, ST01, STUSERTRACE]
objets: [S_SERVICE, S_START]
tables: []
liens_internes: [missing-auth, ref-check-flow, su24]
sources:
  - https://learning.sap.com/courses/exploring-the-authorization-concept-for-sap-s-4hana-and-sap-business-suite/identifying-authorization-checks-in-the-sap-system
confiance: a-verifier
# À confirmer: codes retour 0/4/12 confirmés par le cours SAP Learning ; fonctionnement de STAUTHTRACE (case Contrôle d'autorisation, filtre utilisateur, trace sur tout le système), ST01 comme trace plus ancienne (RFC, SQL), STUSERTRACE et paramètre auth/auth_user_trace : conservés, non confirmés par une page lue
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Quand `SU53` ne suffit pas : plusieurs contrôles échouent, l’application Fiori ne laisse aucun message, ou il faut dresser la liste complète des autorisations utilisées.

## Diagnostic rapide

- Code retour 0 : passé ; 4 : objet présent, valeur manquante ; 12 : objet totalement absent (cours SAP Learning).
- `ST01` est la trace plus ancienne (RFC, SQL également) ; `STUSERTRACE` sert à la trace utilisateur de longue durée et demande le paramètre `auth/auth_user_trace` (à confirmer).
- Sur un hub Fiori, il faut tracer le front-end et le back-end.
- Une trace laissée active remplit les fichiers et coûte en performances.

## Procédure pas à pas

1. `STAUTHTRACE` : cochez « Contrôle d’autorisation », saisissez l’utilisateur dans le filtre et activez la trace. Choisissez « sur tout le système » si disponible pour couvrir tous les serveurs d’application.
2. L’utilisateur reproduit la transaction ou l’application Fiori.
3. Désactivez la trace puis évaluez. Filtrez les codes retour : 0, 4, 12.
4. Double-cliquez une ligne pour voir le programme appelant : utile pour distinguer un vrai contrôle d’un contrôle « sonde » toléré par le programme.
5. Pour Fiori sur un hub, tracez aussi le back-end : le front-end montre `S_SERVICE` et `S_START`, le back-end les contrôles métier.
6. Éteignez la trace et conservez le résultat dans le ticket.

## Pièges fréquents

- Laisser la trace active.
- Tracer un seul serveur d’application alors que l’utilisateur arrive sur un autre.
- Tracer seulement le front-end sur un hub : les contrôles métier sont ailleurs.
- Corriger tous les codes 4 : certains sont des contrôles sondes sans conséquence.

## Vérification

- La trace contient la transaction ou l’application testée.
- Les codes retour 4 et 12 pertinents sont identifiés, avec objet et valeur.
- La trace est désactivée à la fin.

## Fiches liées

[[missing-auth]] · [[ref-check-flow]] · [[su24]]
