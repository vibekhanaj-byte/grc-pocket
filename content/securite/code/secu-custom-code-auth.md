---
id: secu-custom-code-auth
type: procedure
lang: fr
modes: [securite, roles]
domaine: code
titre: "Code spécifique : AUTHORITY-CHECK, CALL TRANSACTION et S_DEVELOP"
resume: "Les trois points à relire dans tout programme Z qui touche aux données ou aux transactions."
mots_cles: ["authority-check", "call transaction", "s_develop", "su24", "programme z", "débogage", "se93"]
niveau: avance
releases: [S/4 on-prem, RISE]
tcodes: [SE38, SE93, SU24]
objets: [S_DEVELOP, S_TCODE]
tables: []
liens_internes: [su24-custom-tcode, secu-code-scanner, critical]
sources:
  - https://help.sap.com/docs/ABAP_PLATFORM_NEW/c6e6d078ab99452db94ed7b3b7bbcccf/4ca0ac7a68243b9ee10000000a42189b.html?locale=en-US
  - https://help.sap.com/doc/abapdocu_751_index_htm/7.51/en-us/abenauthority_scrty.htm
confiance: recherche
# À confirmer: AUTHORITY-CHECK au niveau programme lu dans l'aide SAP ; contrôle S_DEVELOP activité 16 pour les programmes sans groupe d'autorisation et absence de contrôle implicite sur SUBMIT / lecture SQL : confirmés par résumé de recherche ; auth/check/calltransaction et rôle de SU24 pour CALL TRANSACTION : non confirmés, conservés
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

En revue de code d’un programme ou d’une transaction Z, ou pour expliquer pourquoi un rôle ne protège pas un programme. Cette fiche s’appuie sur des pratiques et sur la documentation générale SAP ; aucune source officielle n’a encore été consultée pour la version actuelle.

## Diagnostic rapide

- Sans instruction `AUTHORITY-CHECK`, un programme n’applique aucun contrôle d’autorisation propre. L’aide SAP décrit le contrôle au niveau programme avec cette instruction ; la documentation de mots-clés signale que certaines opérations (lecture SQL de tables, `SUBMIT` d’un programme sans groupe d’autorisation) n’ont pas de contrôle implicite.
- Un `CALL TRANSACTION` peut contourner le contrôle `S_TCODE` selon le paramètre `auth/check/calltransaction` et les données SU24.
- `S_DEVELOP` avec activité de débogage/remplacement permet de modifier des valeurs à l’exécution : c’est un droit critique.

## Procédure pas à pas

1. Listez les programmes et transactions Z concernés avec l’équipe de développement.
2. Dans chaque programme, cherchez les instructions `AUTHORITY-CHECK` et les objets utilisés.
3. Vérifiez que l’objet couvre la donnée traitée (organisation, activité) et pas seulement l’accès au programme.
4. Cherchez les `CALL TRANSACTION` et vérifiez l’autorisation de la transaction appelée.
5. Créez ou corrigez les données `SU24` de la transaction Z pour que PFCG propose les bons objets.
6. Contrôlez qui détient `S_DEVELOP` en production.
7. Faites relire les corrections et rejouez les tests de rôles.

## Pièges fréquents

- Protéger la transaction par `S_TCODE` seulement : le programme reste exécutable via `SA38`.
- Utiliser un objet standard au sens métier différent.
- Oublier les valeurs de contrôle par défaut : voir [[su24]].
- Laisser des accès de débogage en production.

## Vérification

- Chaque programme sensible contient un contrôle d’autorisation cohérent.
- Les données SU24 des transactions Z sont à jour.
- Aucun droit de débogage n’existe en production hors accès d’urgence.

## Fiches liées

[[su24-custom-tcode]] · [[secu-code-scanner]] · [[critical]]
