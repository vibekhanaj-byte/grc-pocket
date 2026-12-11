/* node scripts/deploy-pages.mjs — builds with base /grc-pocket/ into dist-pages and force-pushes it to the gh-pages branch.
   Temporary stand-in for the Actions workflow (docs/deploy-workflow.yml) until the gh token has the "workflow" scope. */
import { execSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
const run = (c, o = {}) => execSync(c, { stdio: 'inherit', ...o })
run('npm run build', { env: { ...process.env, BASE_PATH: '/grc-pocket/', OUT_DIR: 'dist-pages' } }) // dossier séparé : dist (base ./) n'est jamais modifié
const url = execSync('git remote get-url origin').toString().trim()
const d = fs.mkdtempSync(path.join(os.tmpdir(), 'pages-'))
fs.cpSync('dist-pages', d, { recursive: true }); fs.writeFileSync(path.join(d, '.nojekyll'), '')
const g = (c) => run(c, { cwd: d })
g('git init -q -b gh-pages'); g('git add -A')
g('git -c user.name="GRC Pocket" -c user.email="noreply@example.invalid" commit -q -m "Déploiement"')
g(`git push -f ${url} gh-pages`)
console.log('déployé : https://vibekhanaj-byte.github.io/grc-pocket/')
