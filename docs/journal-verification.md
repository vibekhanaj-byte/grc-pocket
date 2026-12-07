# Journal de vérification

## À faire par l'utilisateur (en tête)
- **Workflow GitHub Actions non poussé** : le jeton `gh` n'a pas le scope `workflow`. Exécuter `gh auth refresh -s workflow` (connexion interactive), puis `git mv docs/deploy-workflow.yml .github/workflows/deploy.yml`, commit, push sur `main`. En attendant, le site est publié par `node scripts/deploy-pages.mjs` (branche `gh-pages`, Pages source = gh-pages). Après activation du workflow : Réglages → Pages → Source « GitHub Actions ».
- **Site en ligne** : https://vibekhanaj-byte.github.io/grc-pocket/ (contrôlé avec Playwright mobile : service worker actif, manifeste et icônes 200, rechargement hors ligne OK, aucune requête externe, 0 erreur).

## Questions pour moi
_(aucune pour l'instant)_

## Lots

### Lot V1 — fiches B2 Sécurité restantes (7) + HANA/BTP (2)
Niveau avant → après (sources principales) :
- secu-hana-privileges : à vérifier → recherche (aide HANA « System Privileges (Reference) » lue ; cours SAP Learning)
- secu-btp-role-collections : à vérifier → recherche (aide BTP « Role Collections and Roles… » lue)
- secu-icf-services : à vérifier → recherche (aide SICF « Activating and Deactivating ICF Services » lue ; « ICF Security » lue)
- secu-sap-all-review : à vérifier → recherche (guide de sécurité NetWeaver « Authorization Profile SAP_ALL » lu)
- secu-technical-users : à vérifier → recherche (aide « User Types » lue)
- secu-custom-code-auth : à vérifier → recherche (aide « Authorization Checks » lue ; doc. mots-clés ABAP via recherche)
- secu-tls-strust : à vérifier → recherche (résumé de recherche d'aide SAP)
- secu-change-documents : à vérifier → recherche (résumé de recherche)
- secu-audit-evidence : à vérifier → à vérifier (aucune source publique pertinente)
- Antérieurs (lots précédents) : 6 fiches Sécurité (RAL, tables sensibles, utilisateurs inactifs, ATC, notes, verrouillage prod) → recherche ; Process Control / Risk Management / Cloud IAG / RH / caches → voir commits 89291bc, 9428860.
- Rétrogradation volontaire « lue » → « recherche » : secu-gateway-acl, secu-rfc-hardening, grc-pc-overview, grc-rm-overview (informations conservées « à confirmer »).

Corrections (source qui contredit) : aucune.

Points non confirmés (absents des sources lues, conservés) : voir le commentaire `# À confirmer:` de chaque fiche (S_ICF/S_SERVICE, SAP_NEW remplacé par un rôle généré, UST04/RSUSR002, USH02/USH04, SMICM ports, auth/check/calltransaction, compte d'administration HANA, clés d'accès BTP, RSUSR003).

Sources illisibles : community.sap.com / blogs.sap.com (HTTP 403) ; PDF non lus.
