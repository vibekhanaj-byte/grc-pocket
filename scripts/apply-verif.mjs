/* node scripts/apply-verif.mjs <patch.json>
   patch.json = [{ id, edits: [[old, new], ...], confiance, sources: [...], todo }]
   Applies text edits to content tree, file named <id>.md, then sets sources, confiance and the "À confirmer" comment. */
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
  const srcs = p.sources ?? []
  s = s.replace(/^sources:.*(\n  - .*)*$/m, () => (srcs.length ? 'sources:\n' + srcs.map((x) => '  - ' + x).join('\n') : 'sources: []'))
  s = s.replace(/^confiance:.*$/m, () => 'confiance: ' + p.confiance)
  s = s.replace(/^# À confirmer:.*\n/m, '')
  if (p.todo) s = s.replace(/^confiance:.*$/m, (m) => m + '\n# À confirmer: ' + p.todo)
  fs.writeFileSync(f, s); console.log('ok', p.id, p.confiance)
}
