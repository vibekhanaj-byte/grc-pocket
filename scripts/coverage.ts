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
const cnt = (a: any[]) => `${a.length} | ${a.filter((x) => x.sources?.length).length} | ${a.filter((x) => x.verify).length}`
const eqN = JSON.parse(fs.readFileSync(path.join(ROOT, 'content/data/equivalences.json'), 'utf8')).length
o += `## Données de référence\n\nPas de cible chiffrée : chaque t-code, objet, table ou paramètre cité dans une fiche doit exister ici avec une source ou un drapeau « à vérifier » (règle contrôlée par \`npm run validate\`). Les sources de certains codes sont celles des fiches qui les citent (champ \`via: "fiches"\`).\n\n| Jeu | Entrées | Avec source | À vérifier |\n|---|---|---|---|\n| t-codes et rapports | ${cnt(d.tcodes)} |\n| objets d'autorisation | ${cnt(d.objets)} |\n| tables | ${cnt(d.tables)} |\n| paramètres de profil | ${cnt(d.parametres)} |\n| ACTVT | ${d.actvt.length} | | |\n| équivalences ECC → S/4 | ${eqN} | | |\n\n`
o += `**Total** : ${byId.length} fiches (${byId.filter(fmt6).length} au format complet). Confiance : ${byId.filter((f) => f.confiance === 'lue').length} vérifiées (page lue), ${byId.filter((f) => f.confiance === 'recherche').length} confirmées par recherche, ${byId.filter((f) => f.confiance === 'a-verifier').length} à vérifier.\n\nRègle : aucune entrée sans certitude ; sans source lue ou confirmée, \`confiance: a-verifier\`.\n`
fs.writeFileSync(path.join(ROOT, 'content/COVERAGE.md'), o)
console.log(o.split('\n').slice(-6).join('\n'))
