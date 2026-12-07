# Journal de vérification

## À faire par l'utilisateur (en tête)
- **Workflow GitHub Actions non poussé** : le jeton `gh` n'a pas le scope `workflow`. Exécuter `gh auth refresh -s workflow` (connexion interactive), puis `git mv docs/deploy-workflow.yml .github/workflows/deploy.yml`, commit, push sur `main`. En attendant, le site est publié par `node scripts/deploy-pages.mjs` (branche `gh-pages`, Pages source = gh-pages). Après activation du workflow : Réglages → Pages → Source « GitHub Actions ».
- **Site en ligne** : https://vibekhanaj-byte.github.io/grc-pocket/ (contrôlé avec Playwright mobile : service worker actif, manifeste et icônes 200, rechargement hors ligne OK, aucune requête externe, 0 erreur).

## Questions pour moi
_(aucune pour l'instant)_

## Lots
