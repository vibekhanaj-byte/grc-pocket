---
id: connectors
type: procedure
lang: fr
modes: [grc]
domaine: architecture
titre: "Connecteurs et scénarios d’intégration"
resume: "Pourquoi GRC ne « voit » pas un système."
mots_cles: ["connecteur", "intégration", "SM59", "scénario", "AM", "AUTH", "PROV", "ROLMG", "SUPMG"]
niveau: intermediaire
releases: [GRC 12.0]
tcodes: [SM59, SPRO]
objets: []
tables: []
liens_internes: [sync-jobs, grc-overview, arm-request]
sources:
  - https://learning.sap.com/courses/sap-cloud-identity-access-governance-implementation-and-configuration/exploring-hybrid-landscape-scenarios
confiance: a-verifier
# À confirmer: destinations SM59 de type G pour IAG et cibles cloud lues dans le cours SAP Learning ; scénarios PROV, AUTH et ROLMG vus dans un guide d'intégration (résumé de recherche) ; AM et SUPMG, chemin SPRO exact, installation du plug-in GRC et test par synchronisation : conservés, non confirmés par une page lue
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Quand GRC n’analyse pas, ne synchronise pas ou ne provisionne pas dans un système connecté.

## Diagnostic rapide

- Les connecteurs reposent sur des destinations RFC `SM59` ; chaque connecteur est rattaché à des scénarios d’intégration.
- Scénarios courants : AM (analyse de risques), AUTH (synchronisation des autorisations), PROV (provisionnement), ROLMG (gestion des rôles), SUPMG (accès d’urgence) — PROV, AUTH et ROLMG confirmés par résumé de recherche ; AM et SUPMG à confirmer.
- Le système cible a besoin du plug-in GRC installé et d’un utilisateur RFC autorisé.
- Avec l’offre cloud (IAG), le cours SAP Learning lu décrit des destinations `SM59` de type G (connexions HTTP vers un serveur externe) côté Access Control : deux pour dialoguer avec IAG (authentification et contrôles SoD, noms libres, ensuite déclarés dans les paramètres de configuration) et une par système cible cloud.
- Chemin de configuration : `SPRO` → GRC → Paramètres de composants communs → Cadre d’intégration (à confirmer).

## Procédure pas à pas

1. Dans `SPRO`, ouvrez la maintenance des connecteurs et types de connexion et créez le connecteur sur la destination `SM59`.
2. Dans les paramètres de connexion, affectez le connecteur aux scénarios nécessaires (AM, AUTH, PROV, ROLMG, SUPMG).
3. Vérifiez que le plug-in GRC est installé dans le système cible et que l’utilisateur RFC a les droits nécessaires.
4. Testez la destination dans `SM59` (test de connexion et d’autorisation).
5. Lancez une petite synchronisation de dépôt pour valider de bout en bout ([[sync-jobs]]).
6. Documentez le connecteur, son utilisateur et ses scénarios.

## Pièges fréquents

- Oublier de rattacher le connecteur à un scénario : le système reste invisible.
- Utilisateur RFC sans les droits nécessaires : synchronisation partielle sans erreur claire.
- Mélanger systèmes de test et de production dans un même groupe de connecteurs.
- Tester la connexion sans tester l’autorisation.

## Vérification

- Le test de connexion `SM59` réussit.
- Une synchronisation de dépôt ramène des utilisateurs et des rôles du système.
- Les scénarios attendus sont bien rattachés au connecteur.

## Fiches liées

[[sync-jobs]] · [[grc-overview]] · [[arm-request]]
