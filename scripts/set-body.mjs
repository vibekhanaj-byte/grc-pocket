/* node scripts/set-body.mjs <bodies.json>  — remplace uniquement le corps (après le frontmatter) des fiches { id: "markdown" } */
import fs from 'node:fs'
import path from 'node:path'
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]))
const all = walk('content').filter((f) => f.endsWith('.md'))
for (const [id, body] of Object.entries(JSON.parse(fs.readFileSync(process.argv[2], 'utf8')))) {
  if (!body) continue
  const f = all.find((x) => path.basename(x) === id + '.md')
  if (!f) { console.log('NO FILE', id); continue }
  const t = fs.readFileSync(f, 'utf8')
  const end = t.indexOf('\n---', 4)
  fs.writeFileSync(f, t.slice(0, end + 4) + '\n\n' + body.replace(/\n+$/, '\n'))
  console.log('ok', id)
}
