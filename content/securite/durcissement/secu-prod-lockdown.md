---
id: secu-prod-lockdown
type: procedure
lang: fr
modes: [securite]
domaine: durcissement
titre: "Verrouiller la production : options de client et de système"
resume: "Empêcher les modifications directes en production : SCC4, SE06 et chaîne de transport."
mots_cles: ["scc4", "se06", "production", "modifiable", "transport", "client", "t000"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: [SCC4, SE06, STMS]
objets: [S_CTS_ADMI]
tables: [T000]
liens_internes: [transport-auth, ref-params, critical]
sources:
  - https://learning.sap.com/courses/technical-implementation-and-operation-ii-of-sap-s-4hana-and-sap-business-suite/describing-system-change-options-and-client-change-options-1
confiance: recherche
# À confirmer: options de modification du client (SCC4, table T000) et du système (SE06) et règle « les deux doivent autoriser » confirmées par résumé de recherche du cours SAP Learning ; valeurs recommandées en production et protection contre la copie/comparaison issues surtout de SAP Community : à confirmer
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

À la mise en production d’un système, ou lors d’un audit sur la maîtrise des changements. Cette fiche s’appuie sur des pratiques et sur la documentation générale SAP ; aucune source officielle n’a encore été consultée pour la version actuelle.

## Diagnostic rapide

- `SCC4` définit pour chaque client le rôle et les options de modification des données et des objets.
- `SE06` gère l’option de modification du système (espaces de noms et logiciel).
- Les clients sont stockés dans la table `T000`.

## Procédure pas à pas

1. Ouvrez `SCC4` dans chaque système de production et notez les options de chaque client.
2. Vérifiez que le rôle du client et les options de modification correspondent à la politique.
3. Contrôlez l’état du système dans `SE06`.
4. Listez avec `SUIM` les détenteurs de `S_CTS_ADMI` et des droits de modification de `SCC4`.
5. Contrôlez la route de transport dans `STMS` : seuls les imports approuvés atteignent la production.
6. Déclenchez une alerte en cas de changement des options (journal d’audit ou documents de modification).
7. Documentez la configuration cible.

## Pièges fréquents

- Un client de test oublié dans le système de production.
- Option « modifiable » ouverte pour un correctif et jamais refermée.
- Droits de transport trop larges.
- Ne vérifier qu’un seul client.

## Vérification

- Tous les clients de production sont fermés à la modification directe.
- Les droits de modification de ces options sont restreints.
- Les changements d’options sont surveillés.

## Fiches liées

[[transport-auth]] · [[ref-params]] · [[critical]]
