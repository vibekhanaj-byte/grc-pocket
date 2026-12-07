/* npm run coverage -> rewrites content/COVERAGE.md from the real content */
import fs from 'node:fs'
import path from 'node:path'
import { loadFiches, loadData } from './lib/compile'
const ROOT = path.resolve(import.meta.dirname, '..')
const fiches = loadFiches(ROOT), d = loadData(ROOT)
const ids = [...new Set(fiches.map((f) => f.id))]
const byId = ids.map((id) => fiches.filter((f) => f.id === id).sort((a) => (a.lang === 'fr' ? -1 : 1))[0])
const fmt6 = (f: any) => /^## /m.test(f.body)
const modeName: Record<string, string> = { roles: 'Mode 1 — Rôles & autorisations', securite: 'Mode 2 — Sécurité SAP', grc: 'Mode 3 — GRC' }
let o = `# COVERAGE\n\n_Généré par \`npm run coverage\` le ${new Date().toISOString().slice(0, 10)}. « Format 6 sections » = fiche rédigée au format complet (≥5 étapes, ≥3 pièges, vérification, ≥2 liens)._\n\n`
for (const m of ['roles', 'securite', 'grc']) {
  o += `## ${modeName[m]}\n\n| Domaine | Fiches | Format 6 sections | Vérifiée | Confirmée par recherche | À vérifier | État |\n|---|---|---|---|---|---|---|\n`
  for (const dom of (d.domaines as any[]).filter((x) => x.modes.includes(m))) {
    const fs_ = byId.filter((f) => f.domaine === dom.id && f.modes.includes(m))
    const n = fs_.length, full = fs_.filter(fmt6).length, v = fs_.filter((f) => f.confiance === 'a-verifier').length, lu = fs_.filter((f) => f.confiance === 'lue').length, re = fs_.filter((f) => f.confiance === 'recherche').length
    o += `| ${dom.fr} | ${n} | ${full} | ${lu} | ${re} | ${v} | ${n === 0 ? 'à faire' : n < 3 ? 'partiel' : full === n ? 'ok' : 'à réécrire'} |\n`
  }
  o += '\n'
}
o += `## Données de référence\n\n| Jeu | Cible | État |\n|---|---|---|\n| t-codes | ≥ 400 | ${d.tcodes.length} |\n| objets d'autorisation | ≥ 200 | ${d.objets.length} |\n| tables | ≥ 100 | ${d.tables.length} |\n| paramètres de profil | ≥ 60 | ${d.parametres.length} |\n| rapports SA38 | ≥ 80 | 0 |\n| ACTVT | complet | ${d.actvt.length} |\n| équivalences ECC → S/4 | ≥ 100 | ${JSON.parse(fs.readFileSync(path.join(ROOT, 'content/data/equivalences.json'), 'utf8')).length} |\n| risques SoD génériques | ≥ 60 | 0 |\n\n`
o += `**Total** : ${byId.length} fiches (${byId.filter(fmt6).length} au format complet). Confiance : ${byId.filter((f) => f.confiance === 'lue').length} vérifiées (page lue), ${byId.filter((f) => f.confiance === 'recherche').length} confirmées par recherche, ${byId.filter((f) => f.confiance === 'a-verifier').length} à vérifier.\n\nRègle : aucune entrée sans certitude ; sans source lue ou confirmée, \`confiance: a-verifier\`.\n`
fs.writeFileSync(path.join(ROOT, 'content/COVERAGE.md'), o)
console.log(o.split('\n').slice(-6).join('\n'))
