---
id: secu-icf-services
type: procedure
lang: fr
modes: [securite]
domaine: communication
titre: "Services ICF : n’exposer que ce qui est utile"
resume: "Les services HTTP actifs dans SICF sont une surface d’attaque : comment les inventorier et les réduire."
mots_cles: ["sicf", "icf", "service http", "s_icf", "surface", "anonyme"]
niveau: intermediaire
releases: [S/4 on-prem, RISE]
tcodes: [SICF, SMICM, STAUTHTRACE]
objets: [S_ICF, S_SERVICE]
tables: []
liens_internes: [odata-activate, secu-rfc-hardening]
sources:
  - https://help.sap.com/docs/ABAP_PLATFORM_NEW/753088fc00704d0a80e7fbd6803c8adb/48d4029a1904154ee10000000a421937.html
  - https://help.sap.com/saphelp_ssb/helpdata/en/cc/2f66523817702de10000000a44176d/content.htm
confiance: recherche
# À confirmer: activation/désactivation, sous-nœuds indisponibles et services Fiori communs lus dans l'aide SAP ; objets S_ICF et S_SERVICE, données de connexion avec utilisateur fixe (accès anonyme), et recommandation « tous les services sont inactifs par défaut » confirmés seulement par résumé de recherche ou non confirmés
last_reviewed: '2026-12-07'
---

## Quand utiliser cette fiche

Pour un inventaire des services web actifs avant mise en production, ou après une alerte sur un service exposé. Cette fiche s’appuie sur des pratiques et sur la documentation générale SAP ; aucune source officielle n’a encore été consultée pour la version actuelle.

## Diagnostic rapide

- `SICF` liste les services HTTP du serveur ; seuls ceux activés répondent. Un service inactif affiche un message d’accès verrouillé, et tous ses sous-nœuds deviennent indisponibles ; on peut désactiver un service sans le supprimer (aide SAP).
- Pour les applications Fiori, l’aide SAP liste des services communs à activer : anonymes `/sap/public/bc/ui5_ui5` et `/sap/public/bc/ui2` ; authentifiés `/sap/bc/ui2/start_up`, `/sap/bc/ui5_ui5/ui2/ushell`, `/sap/bc/ui2/iframe_logon` et `/sap/opu/odata/UI2/PAGE_BUILDER_PERS`.
- Chaque service a des données de connexion : un utilisateur fixe permet un accès anonyme.
- L’objet `S_ICF` contrôle les droits sur certains services ; les applications Fiori vérifient en plus `S_SERVICE`.

## Procédure pas à pas

1. Ouvrez `SICF`, filtrez sur les services actifs et exportez la liste.
2. Repérez les services avec utilisateur de connexion renseigné (accès sans authentification).
3. Pour chaque service, identifiez son usage : standard utile, standard inutile, développement spécifique.
4. Désactivez les services sans usage, via le processus de changement, en commençant par DEV.
5. Pour les services conservés, contrôlez la méthode d’authentification.
6. Vérifiez avec `SMICM` que le serveur ne publie que les ports attendus.
7. Archivez la liste avant/après.

## Pièges fréquents

- Désactiver un service dont dépend une application Fiori : testez avec un utilisateur métier.
- Un service réactivé par un transport : surveillez les imports.
- Se limiter au service racine : les sous-nœuds ont leur propre état.
- Confondre « service actif » et « service autorisé » : les deux contrôles existent.

## Vérification

- La liste des services actifs est justifiée ligne à ligne.
- Aucun service sensible n’est accessible anonymement.
- Les applications métier fonctionnent après la réduction.

## Fiches liées

[[odata-activate]] · [[secu-rfc-hardening]]
