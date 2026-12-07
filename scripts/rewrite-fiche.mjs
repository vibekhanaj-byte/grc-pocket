/* node scripts/rewrite-fiche.mjs <batch.json>
   Rewrites existing fiches in FR 6-section format. Keeps id, modes, domaine, releases from the old file.
   item = { id, titre, resume, mots_cles[], niveau?, tcodes[], objets[], tables[], liens[], sources[], confiance, todo?,
            quand, diag[], steps[], pieges[], verif[], notes? (extra markdown appended before "Fiches liées"), liees? (override of related line) } */
import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]))
const all = walk('content').filter((f) => f.endsWith('.md'))
const q = (s) => JSON.stringify(s)
for (const it of JSON.parse(fs.readFileSync(process.argv[2], 'utf8'))) {
  const f = all.find((x) => path.basename(x) === it.id + '.md')
  if (!f) { console.log('NO FILE', it.id); continue }
  const old = matter(fs.readFileSync(f, 'utf8')).data
  const arr = (a) => (a.length ? '[' + a.map((x) => (/^[A-Za-z0-9_\/.\- ]+$/.test(x) && !/^\d+$/.test(x) ? x : q(x))).join(', ') + ']' : '[]')
  const fm = ['---', `id: ${it.id}`, 'lang: fr', `modes: [${old.modes.join(', ')}]`, `domaine: ${old.domaine}`, `titre: ${q(it.titre)}`, `resume: ${q(it.resume)}`,
    `mots_cles: [${it.mots_cles.map(q).join(', ')}]`, `niveau: ${it.niveau || old.niveau}`, `releases: [${(old.releases || []).join(', ')}]`,
    `tcodes: ${arr(it.tcodes)}`, `objets: ${arr(it.objets)}`, `tables: ${arr(it.tables)}`, `liens_internes: ${arr(it.liens)}`,
    it.sources.length ? 'sources:\n' + it.sources.map((s) => '  - ' + s).join('\n') : 'sources: []', `confiance: ${it.confiance}`]
  if (it.todo) fm.push('# À confirmer: ' + it.todo)
  fm.push(`last_reviewed: '2026-12-07'`, '---', '')
  const ol = (a) => a.map((s, i) => `${i + 1}. ${s}`).join('\n'), ul = (a) => a.map((s) => `- ${s}`).join('\n')
  const body = it.body ? it.body.replace(/\n*## Fiches liées[\s\S]*$/, '') + '\n' : `## Quand utiliser cette fiche\n\n${it.quand}\n\n## Diagnostic rapide\n\n${ul(it.diag)}\n\n## Procédure pas à pas\n\n${ol(it.steps)}\n\n## Pièges fréquents\n\n${ul(it.pieges)}\n\n## Vérification\n\n${ul(it.verif)}\n\n${it.notes ? it.notes + '\n\n' : ''}## Fiches liées\n\n${it.liees || it.liens.map((l) => `[[${l}]]`).join(' · ')}\n`
  fs.writeFileSync(f, fm.join('\n') + '\n' + body); console.log('ok', it.id)
}
