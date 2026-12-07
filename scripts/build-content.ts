/* content/**.md + content/data/*.json  ->  src/generated/content.json */
import fs from 'node:fs'
import path from 'node:path'
import { loadFiches, loadData } from './lib/compile'

const ROOT = path.resolve(import.meta.dirname, '..')
const fiches = loadFiches(ROOT).map(({ body, file, ...f }) => f)
const out = { built: new Date().toISOString().slice(0, 10), fiches, data: loadData(ROOT) }
fs.mkdirSync(path.join(ROOT, 'src/generated'), { recursive: true })
fs.writeFileSync(path.join(ROOT, 'src/generated/content.json'), JSON.stringify(out))
console.log(`content.json: ${fiches.length} fiches, ${out.data.tcodes.length} t-codes`)
