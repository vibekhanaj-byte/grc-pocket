---
id: secu-read-access-logging
type: procedure
lang: fr
modes: [securite]
domaine: donnees
titre: "Journalisation des accès en lecture (Read Access Logging)"
resume: "Enregistrer qui consulte des données sensibles, quand le journal d’audit classique ne suffit pas."
mots_cles: ["ral", "read access logging", "sralmanager", "rgpd", "données personnelles", "lecture"]
niveau: avance
releases: [S/4 on-prem, RISE]
tcodes: [SRALMANAGER]
objets: []
tables: []
liens_internes: [secu-audit-log-setup, secu-sensitive-tables]
sources:
  - https://help.sap.com/docs/ABAP_PLATFORM_NEW/4db1676c3f114f119b500bd80ccd944d/5d609e2f991240908bda968b5bcaefef.html
  - https://help.sap.com/doc/saphelp_snc70/7.0/en-US/bc/3f1713911841208ab712b07e97db39/content.htm
confiance: recherche
# À confirmer: SRALMANAGER, activation par client (désactivé par défaut), motifs de journalisation, domaines de journal et objet S_RAL_CFG confirmés seulement par résumé de recherche (pages non lues) ; disponibilité et nom des rôles à vérifier sur la documentation de votre release
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Quand une obligation de protection des données exige de tracer les consultations d’informations sensibles. Cette fiche s’appuie sur des pratiques et sur la documentation générale SAP ; aucune source officielle n’a encore été consultée pour la version actuelle.

## Diagnostic rapide

- Le Security Audit Log trace surtout des événements système ; la lecture de données métier demande un autre mécanisme.
- La fonction Read Access Logging se configure avec `SRALMANAGER`, onglet Administration, entrée Configuration (d’après l’aide SAP). Elle est désactivée par défaut et doit être activée dans chaque client concerné.
- Elle repose sur des canaux d’accès (par exemple SAP Gateway pour les services OData), des domaines de journal qui donnent un sens aux champs, et des motifs de journalisation. La configuration demande l’objet `S_RAL_CFG`.

## Procédure pas à pas

1. Définissez avec le délégué à la protection des données les champs à surveiller.
2. Vérifiez que la fonction est disponible dans votre version.
3. Ouvrez `SRALMANAGER` et créez la configuration pour les champs retenus.
4. Activez la journalisation pour un périmètre de test et mesurez l’impact sur les performances.
5. Étendez au périmètre cible en production après validation.
6. Définissez qui lit les journaux et à quel rythme.
7. Documentez durée de conservation et accès aux journaux.

## Pièges fréquents

- Tout journaliser : charge élevée et journaux inexploitables.
- Journaux accessibles à trop de monde.
- Oublier la durée de conservation exigée.
- Penser qu’un journal remplace les autorisations.

## Vérification

- Une consultation de test apparaît dans le journal.
- Les rôles de lecture du journal sont restreints.
- Les décisions sont documentées avec le responsable données.

## Fiches liées

[[secu-audit-log-setup]] · [[secu-sensitive-tables]]
