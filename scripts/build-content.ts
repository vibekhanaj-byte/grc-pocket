/* content/**.md + content/data/*.json  ->  src/generated/content.json (léger : métadonnées + données) et public/bodies.json (html et texte, chargé à la demande) */
import fs from 'node:fs'
import path from 'node:path'
import { loadFiches, loadData } from './lib/compile'

const ROOT = path.resolve(import.meta.dirname, '..')
const all = loadFiches(ROOT).map(({ body, file, ...f }) => f)
const fiches = all.map(({ html, text, ...f }) => f)
const bodies: Record<string, { html: string; text: string }> = {}
for (const f of all) bodies[f.id + ':' + f.lang] = { html: f.html, text: f.text }
const out = { built: new Date().toISOString().slice(0, 10), fiches, data: loadData(ROOT) }
fs.mkdirSync(path.join(ROOT, 'src/generated'), { recursive: true })
fs.writeFileSync(path.join(ROOT, 'src/generated/content.json'), JSON.stringify(out))
fs.writeFileSync(path.join(ROOT, 'public/bodies.json'), JSON.stringify(bodies)) // fichier statique : récupéré par fetch (JSON.parse), précaché par le service worker
console.log(`content.json: ${fiches.length} fiches, ${out.data.tcodes.length} t-codes`)
