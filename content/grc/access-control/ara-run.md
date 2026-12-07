---
id: ara-run
type: procedure
lang: fr
modes: [grc]
domaine: access-control
titre: "Lancer une analyse de risques et lire le résultat"
resume: "Au niveau utilisateur, rôle ou en simulation : comment lire le résultat."
mots_cles: ["analyse de risques", "ARA", "simulation", "niveau action", "niveau permission", "SoD"]
niveau: intermediaire
releases: [GRC 12.0]
tcodes: [NWBC]
objets: []
tables: []
liens_internes: [ruleset, mitigation, grc-overview, sync-jobs]
sources:
  - https://learning.sap.com/courses/exploring-the-fundamentals-of-sap-system-security/describing-sap-access-control_d8e2aac1-e2ff-4d2e-ae86-d06fcfaa1f85
confiance: recherche
# À confirmer: analyse possible aux niveaux utilisateur et rôle, simulation aux niveaux utilisateur, rôle et permission, mitigation sélectionnable pendant l'analyse : lus dans le cours SAP Learning ; types d'analyse (action, permission, action critique) vus dans un résumé de recherche ; chemin NWBC, types de rapports (synthèse, détail, direction) et conseil sur les faux positifs : conservés, non confirmés
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Quand vous devez vérifier si un utilisateur ou un rôle contient des conflits de séparation des tâches ou des accès critiques, ou simuler l’effet d’un ajout avant de l’accorder.

## Diagnostic rapide

- L’analyse peut porter sur l’utilisateur ou sur le rôle ; la simulation est possible aux niveaux utilisateur, rôle et permission (cours SAP Learning).
- Les risques sont classés en séparation des tâches, action critique ou permission critique.
- Niveau action (transactions) : vue rapide ; niveau permission : la vraie réponse, car il vérifie aussi les valeurs (à confirmer).
- Si un contrôle compensatoire approprié existe dans le catalogue des contrôles, il peut être appliqué pendant l’analyse.

## Procédure pas à pas

1. Dans l’interface GRC (par exemple `NWBC` → Access Management → Risk Analysis), choisissez le niveau utilisateur ou rôle.
2. Choisissez le type d’analyse : niveau action pour une vue rapide, niveau permission pour la réponse fiable.
3. Choisissez le type de rapport (synthèse, détail, direction) ; utilisez le détail dans les tickets (à confirmer).
4. Pour une demande d’accès, utilisez la simulation : ajoutez les transactions ou rôles prévus et lisez les nouveaux risques avant tout changement.
5. Pour chaque ligne, relevez l’identifiant du risque, son niveau, les fonctions en conflit et le rôle qui apporte chaque côté.
6. Décidez : retirer, remplacer par un rôle plus étroit, ou mitiger ([[mitigation]]).
7. Conservez le rapport avec la date et le système analysé.

## Pièges fréquents

- Se contenter du niveau action : des faux positifs sans valeurs organisationnelles.
- Analyser avec des données de synchronisation anciennes : le résultat ne reflète pas les droits actuels ([[sync-jobs]]).
- Ne pas ajouter vos transactions Z aux fonctions : elles échappent à l’analyse ([[ruleset]]).
- Accorder avant de simuler.

## Vérification

- Le rapport indique le système et la date de l’analyse.
- Chaque risque restant est retiré, mitigé ou accepté par écrit.
- La simulation a été conservée avec la décision.

## Fiches liées

[[ruleset]] · [[mitigation]] · [[grc-overview]] · [[sync-jobs]]
