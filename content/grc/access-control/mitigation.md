---
id: mitigation
type: procedure
lang: fr
modes: [grc]
domaine: access-control
titre: "Contrôles compensatoires (mitigation)"
resume: "Quand un risque doit être accepté."
mots_cles: ["mitigation", "contrôle compensatoire", "risque accepté", "moniteur", "validité"]
niveau: intermediaire
releases: [GRC 12.0]
tcodes: [NWBC]
objets: []
tables: []
liens_internes: [ara-run, ruleset, uar]
sources:
  - https://help.sap.com/docs/SAP_ACCESS_CONTROL/5cae1bc9a72348389e91183714220e30/9d88e44f7d794c59e10000000a445394.html
confiance: recherche
# À confirmer: association des contrôles aux risques, affectation aux utilisateurs/rôles/profils, période de validité, étapes de suivi, moniteurs/approbateurs/propriétaires de risque lus dans l'aide SAP ; procédure « Mitigate Risk » depuis l'analyse, paramètres 1033 et 1062 et priorité du niveau utilisateur : résumé de recherche ; disparition des risques mitigés de l'analyse par défaut et réouverture à l'expiration : conservées, non confirmées
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Quand un risque d’accès ne peut pas être supprimé et doit être accepté avec un contrôle compensatoire documenté.

## Diagnostic rapide

- Un contrôle compensatoire associe un contrôle à des risques et peut être affecté à des utilisateurs, rôles, profils ou objets RH (aide SAP).
- On définit une période de validité et les étapes de suivi des actions conflictuelles ; on désigne moniteurs, approbateurs et propriétaires de risque.
- Un risque ne peut être mitigé que si le contrôle a été défini au préalable.
- Un bon contrôle repose sur un rapport précis, un relecteur et une preuve ; « le responsable fait confiance à l’utilisateur » n’est pas un contrôle.

## Procédure pas à pas

1. Identifiez le risque dans l’analyse ([[ara-run]]) et confirmez qu’aucune autre solution (retrait, rôle plus étroit) n’est possible.
2. Vérifiez qu’un contrôle approprié existe dans le catalogue, sinon créez-le : description, propriétaire, moniteur, fréquence.
3. Depuis le résultat de l’analyse, choisissez « Mitigate Risk » (ou la fonction d’affectation) et sélectionnez le contrôle (à confirmer pour votre version).
4. Fixez la période de validité.
5. Si un workflow d’approbation de mitigation est activé (paramétrage à confirmer), faites approuver.
6. Planifiez la revue du contrôle par son moniteur avec une preuve conservée.

## Pièges fréquents

- Mitiger sans contrôle réel : l’audit relève l’absence d’exécution.
- Laisser une mitigation expirer : le risque redevient visible (à confirmer).
- Affecter la mitigation au rôle quand le risque est lié à un utilisateur précis.
- Oublier que les risques mitigés peuvent disparaître de l’analyse par défaut : activez l’option d’inclusion pour les revues.

## Vérification

- Chaque risque accepté a un contrôle, un propriétaire, une période et une preuve.
- Aucune mitigation n’est expirée sans revue.
- L’analyse avec l’option « inclure les risques mitigés » reste cohérente avec le catalogue.

## Fiches liées

[[ara-run]] · [[ruleset]] · [[uar]]
