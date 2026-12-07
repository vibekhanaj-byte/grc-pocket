# GRC Pocket — consignes permanentes du projet

PWA mobile hors ligne : référentiel universel pour un référent SAP Sécurité sur S/4HANA.
3 modes : Rôles & Autorisations, Sécurité SAP, GRC (tous modules). Interface en français.

## Règles absolues
- Zéro donnée d'entreprise : aucun nom réel de société, SID, système, utilisateur, rôle ou convention interne. Exemples fictifs uniquement (BUKRS 1010, TEST_USER01, ZS_FI_AP_DISPLAY).
- Aucun backend, aucune télémétrie, aucune ressource externe à l'exécution.
- Exactitude : n'invente jamais de note SAP, t-code, rapport, table, objet ou paramètre. En cas de doute : `verify: true`. Vérifie avec WebSearch / WebFetch sur help.sap.com quand c'est possible, et cite la source.
- Ne commite jamais node_modules ni dist.

## Design (validé — ne pas s'en écarter)
Référence : `design/reference-v2.html` + captures `design/reference-*.png`.
Toute l'interface doit correspondre à cette référence.

## Prochaine tâche
Lis `design/A-FAIRE.md` et exécute-le de bout en bout.
Quand l'utilisateur tape « go », « continue » ou « suite », reprends à l'étape non terminée de ce fichier. Coche chaque étape finie dans ce fichier et commite.

## Vérification : absence ≠ erreur
- Une information absente de la page lue n'est PAS fausse. Ne supprime ou ne remplace une information que si une source la CONTREDIT explicitement.
- Si elle est seulement absente : garde-la et note « à confirmer » dans le commentaire `# À confirmer:` du frontmatter.
- Niveau « lue » (badge Vérifiée) seulement si tous les points clés de la fiche sont confirmés par une page lue ; une information conservée « à confirmer » ramène la fiche à « recherche » ou « a-verifier ».
- Chaque point d'étape sépare : « corrections (source qui contredit) » et « points non confirmés (absents des sources) ».
