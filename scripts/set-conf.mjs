/* node scripts/set-conf.mjs <id> <lue|recherche|a-verifier> "<source1>;<source2>" ["à confirmer: …"]
   Sets sources[], confiance and a YAML comment listing what is still to confirm. */
import fs from 'node:fs'
import path from 'node:path'
const [id, conf, src = '', todo = ''] = process.argv.slice(2)
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]))
const files = walk('content').filter((f) => path.basename(f) === id + '.md')
if (!files.length) { console.error('no file for', id); process.exit(1) }
for (const f of files) {
  let s = fs.readFileSync(f, 'utf8')
  const srcs = src.split(';').map((x) => x.trim()).filter(Boolean)
  s = s.replace(/^sources:.*(\n  - .*)*$/m, srcs.length ? 'sources:\n' + srcs.map((x) => '  - ' + x).join('\n') : 'sources: []')
  s = s.replace(/^confiance:.*$/m, 'confiance: ' + conf)
  s = s.replace(/^# À confirmer:.*\n/m, '')
  if (todo) s = s.replace(/^confiance:.*$/m, (m) => m + '\n# À confirmer: ' + todo)
  fs.writeFileSync(f, s); console.log('ok', path.relative('.', f), conf)
}
