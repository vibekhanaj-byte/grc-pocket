---
id: sync-jobs
type: procedure
lang: fr
modes: [grc]
domaine: architecture
titre: "Travaux de synchronisation (et pourquoi les résultats paraissent faux)"
resume: "Des données obsolètes donnent de mauvaises réponses."
mots_cles: ["synchronisation", "Repository Object Sync", "Authorization Sync", "GRAC_", "SM37", "usage"]
niveau: avance
releases: [GRC 12.0]
tcodes: [SM37, SM59, SPRO]
objets: []
tables: []
liens_internes: [connectors, ara-run, uar, eam]
sources:
  - https://help.sap.com/doc/c517c8a4954640da8cdeca0a4b0709c5/10.1.18/en-US/loiob00ebfe8b67642f2bf854e7425840de3_EN.pdf
  - https://help.sap.com/doc/759acdedc98b4997bbba4f9fb15c9b1a/12.0.33/en-US/loio8354d295b56443c1aea86223a78565cf_en.pdf
confiance: recherche
# À confirmer: noms des jobs et fréquences confirmés par résumé de recherche seulement (PDF non lus) ; chemin SPRO à confirmer
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Quand l’analyse de risques, la revue d’accès ou le journal firefighter donnent des résultats incohérents avec la réalité du système connecté.

## Diagnostic rapide

- **Authorization Sync** : métadonnées de transactions et d’objets issues des back-ends.
- **Repository Object Sync** : utilisateurs, rôles, profils ; d’abord complet, puis incrémental. Les fréquences recommandées diffèrent selon les sources (un guide d’exploitation SAP suggère quotidien ; un post de la communauté suggère un complet hebdomadaire plus un incrémental horaire) : suivez le guide de votre version.
- **Action Usage Sync** : qui a utilisé quelle transaction (nécessaire aux revues basées sur l’usage) ; **Role Usage Sync** : usage des rôles.
- **Firefighter Log Sync** (EAM) : récupère les journaux des sessions firefighter ; l’analyse de risques par lots rafraîchit les données hors ligne (tableaux de bord).

## Procédure pas à pas

1. Ouvrez la configuration : `SPRO` → GRC → Access Control → Travaux de synchronisation (chemin à confirmer).
2. Planifiez Authorization Sync, puis Repository Object Sync (complet d’abord, puis incrémental).
3. Planifiez Action Usage Sync et Role Usage Sync si vous faites des revues basées sur l’usage.
4. Planifiez Firefighter Log Sync si EAM est utilisé.
5. Contrôlez les exécutions dans `SM37` (noms des jobs planifiés ; les programmes commencent par `GRAC_`).
6. En cas d’échec, testez le connecteur : `SM59` ([[connectors]]).
7. Documentez les fréquences retenues et le propriétaire des jobs.

## Pièges fréquents

- Analyser des risques avec un dépôt non synchronisé : le résultat ne reflète pas les droits actuels.
- Planifier l’incrémental sans avoir fait le complet initial.
- Ignorer les échecs de jobs : la cause est souvent un connecteur RFC.
- Appliquer une fréquence lue dans un blog sans la comparer au guide de votre version.

## Vérification

- Les derniers jobs de chaque type sont terminés avec succès (`SM37`).
- Un utilisateur modifié hier apparaît à jour dans GRC.
- Les fréquences sont documentées.

## Fiches liées

[[connectors]] · [[ara-run]] · [[uar]] · [[eam]]
