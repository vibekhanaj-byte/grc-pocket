/* node scripts/apply-verif.mjs <patch.json>
   patch = [{ id, edits: [[old, new], ...], confiance?, sources?, todo?, todoAppend? }]
   Applies text edits to the file named <id>.md. confiance/sources/todo are only touched when given.
   todoAppend adds text to the existing "A confirmer" comment line. */
import fs from 'node:fs'
import path from 'node:path'
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]))
const all = walk('content').filter((f) => f.endsWith('.md'))
const patches = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'))
for (const p of patches) {
  const f = all.find((x) => path.basename(x) === p.id + '.md')
  if (!f) { console.log('NO FILE', p.id); continue }
  let s = fs.readFileSync(f, 'utf8')
  for (const [a, b] of p.edits ?? []) { if (!s.includes(a)) console.log('MISS', p.id, a.slice(0, 60)); else s = s.replace(a, () => b) }
  if (p.sources) {
    const srcs = p.sources
    s = s.replace(/^sources:.*(\n  - .*)*$/m, () => (srcs.length ? 'sources:\n' + srcs.map((x) => '  - ' + x).join('\n') : 'sources: []'))
  }
  if (p.confiance) s = s.replace(/^confiance:.*$/m, () => 'confiance: ' + p.confiance)
  if (p.todo !== undefined) {
    s = s.replace(/^# À confirmer:.*\n/m, '')
    if (p.todo) s = s.replace(/^confiance:.*$/m, (m) => m + '\n# À confirmer: ' + p.todo)
  }
  if (p.todoAppend) {
    if (/^# À confirmer:.*$/m.test(s)) s = s.replace(/^# À confirmer:.*$/m, (m) => m + ' ; ' + p.todoAppend)
    else s = s.replace(/^confiance:.*$/m, (m) => m + '\n# À confirmer: ' + p.todoAppend)
  }
  fs.writeFileSync(f, s); console.log('ok', p.id)
}
