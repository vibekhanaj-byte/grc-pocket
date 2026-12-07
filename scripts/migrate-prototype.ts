/* One-shot migration: legacy/prototype.html -> content/**.md + content/data/*.json
   Usage: npm run migrate   (idempotent; overwrites generated files) */
import fs from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'
import TurndownService from 'turndown'
// @ts-ignore no types
import { gfm } from 'turndown-plugin-gfm'
import matter from 'gray-matter'

const ROOT = path.resolve(import.meta.dirname, '..')
const src = fs.readFileSync(path.join(ROOT, 'legacy/prototype.html'), 'utf8')
const start = src.indexOf('const CATS=')
const end = src.indexOf('/* ---------- STATE')
const ctx: any = vm.runInNewContext(`${src.slice(start, end)};({CATS,E,TC})`)
const { E, TC } = ctx as { E: any[]; TC: string[][] }

// ---- id -> placement (mode dir, domaine, modes[], extra) ----
type P = { dir: string; dom: string; modes: string[]; verify?: boolean; level?: string; rel?: string[]; links?: string[] }
const R: Record<string, P> = {}
const put = (ids: string, p: P) => ids.split(' ').forEach((i) => (R[i] = p))
put('missing-auth trace role-not-working who-has', { dir: 'roles', dom: 'depannage', modes: ['roles'] })
put('locked compare-users user-types mass-users', { dir: 'roles', dom: 'utilisateurs', modes: ['roles'] })
put('rfc-auth', { dir: 'roles', dom: 'depannage', modes: ['roles', 'securite'], verify: true })
put('table-access ref-actvt ref-tables ref-objects ref-check-flow ref-glossary', { dir: 'roles', dom: 'fondamentaux', modes: ['roles'] })
put('critical', { dir: 'roles', dom: 'fondamentaux', modes: ['roles', 'securite'] })
put('transport-auth pfcg-single derived composite display-role naming role-transport role-design-principles', { dir: 'roles', dom: 'pfcg', modes: ['roles'] })
put('mass-maint', { dir: 'roles', dom: 'pfcg', modes: ['roles'], verify: true })
put('su24', { dir: 'roles', dom: 'su24', modes: ['roles'] })
put('fiori-arch catalogs', { dir: 'roles', dom: 'fiori', modes: ['roles'] })
put('add-tile tile-missing app-fails fiori-debug caches spaces odata-activate fiori-su24', { dir: 'roles', dom: 'fiori', modes: ['roles'], verify: true })
put('ref-params', { dir: 'securite', dom: 'durcissement', modes: ['securite', 'roles'] })
put('ref-audit-log', { dir: 'securite', dom: 'journalisation', modes: ['securite', 'roles'] })
put('grc-overview msmp connectors', { dir: 'grc', dom: 'architecture', modes: ['grc'], rel: ['GRC 12.0'] })
put('sync-jobs', { dir: 'grc', dom: 'architecture', modes: ['grc'], rel: ['GRC 12.0'], verify: true })
put('ara-run mitigation ruleset brm uar', { dir: 'grc', dom: 'access-control', modes: ['grc'], rel: ['GRC 12.0'] })
put('eam', { dir: 'grc', dom: 'access-control', modes: ['grc'], rel: ['GRC 12.0'], verify: true })
put('arm-request', { dir: 'grc', dom: 'depannage', modes: ['grc'], rel: ['GRC 12.0'] })
put('ws-role-design ws-questions ws-sod ws-uat', { dir: 'transverse', dom: 'ateliers', modes: ['roles', 'grc'] })
put('ws-raci ws-train', { dir: 'transverse', dom: 'equipe', modes: ['roles', 'grc'] })
put('tpl-info tpl-done tpl-reject tpl-fiori', { dir: 'transverse', dom: 'modeles', modes: ['roles'] })
put('tpl-approval tpl-sod', { dir: 'transverse', dom: 'modeles', modes: ['roles', 'grc'] })

const LINKS: Record<string, string[]> = {
  'missing-auth': ['trace', 'role-not-working', 'tpl-info', 'tpl-done'],
  trace: ['missing-auth', 'app-fails'],
  'role-not-working': ['missing-auth', 'trace'],
  'tile-missing': ['add-tile', 'caches', 'catalogs'],
  'app-fails': ['fiori-debug', 'trace', 'odata-activate'],
  'add-tile': ['catalogs', 'spaces', 'tile-missing'],
  derived: ['pfcg-single', 'composite'],
  su24: ['fiori-su24', 'pfcg-single'],
  'arm-request': ['msmp', 'connectors', 'sync-jobs'],
  eam: ['sync-jobs', 'ref-audit-log'],
  'tpl-sod': ['ara-run', 'mitigation'],
}
const BEGINNER = new Set(['locked', 'user-types', 'ref-actvt', 'ref-glossary', 'ref-check-flow'])
const ADVANCED = new Set(['msmp', 'sync-jobs', 'derived', 'fiori-su24', 'mass-maint'])

// ---- HTML -> Markdown ----
const td = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-', codeBlockStyle: 'fenced' })
td.use(gfm)
const quote = (label: string, txt: string) =>
  '\n\n' + txt.trim().split('\n').map((l, i) => (i === 0 ? `> [!${label}]\n> ${l}` : `> ${l}`)).join('\n') + '\n\n'
td.addRule('tip', { filter: (n: any) => n.nodeName === 'DIV' && n.classList.contains('tip'), replacement: (c: string) => quote('TIP', c) })
td.addRule('warn', { filter: (n: any) => n.nodeName === 'DIV' && n.classList.contains('warn'), replacement: (c: string) => quote('WARNING', c) })
td.addRule('small', { filter: (n: any) => n.nodeName === 'P' && n.classList.contains('small'), replacement: (c: string) => quote('NOTE', c) })
td.addRule('code', { filter: 'code', replacement: (c: string) => '`' + c + '`' })

// turndown needs a DOM when running in node: it bundles domino for node builds.
td.escape = (s: string) => s.replace(/\*/g, '\\*')
const md = (html: string) => {
  // templates are extracted first: turndown would collapse their line breaks
  const tpls: string[] = []
  const h = html.replace(/<div class="tpl">([\s\S]*?)<\/div>/g, (_m, t: string) => {
    tpls.push(t.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').trim())
    return `<p>@@TPL${tpls.length - 1}@@</p>`
  })
  return td
    .turndown(h)
    .replace(/@@TPL(\d+)@@/g, (_m, i) => '```template\n' + tpls[+i] + '\n```')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

// ---- reference data (from prototype, nothing added) ----
const tcSet = new Set<string>()
const GROUP_MODE: Record<string, string[]> = { Users: ['roles'], Roles: ['roles'], Analysis: ['roles'], Audit: ['securite', 'roles'], Fiori: ['roles'], GRC: ['grc'] }
const tcodes: any[] = []
for (const [codes, desc, group] of TC) {
  const parts = codes.split(' / ')
  const descs = parts.length > 1 ? desc.replace(/^CUA /, '').split(' / ') : [desc]
  parts.forEach((code, i) => {
    let d = descs[i] ?? desc
    if (parts.length > 1) d = 'CUA ' + d.replace(/^CUA /, '')
    const kind = /^RSUSR|^\/UI2\/INVALIDATE|^PFCGMASSVAL/.test(code) ? 'report' : code === 'PRGN_CUST' ? 'table' : 'tcode'
    const e: any = { code, desc: d, group, kind, modes: GROUP_MODE[group] }
    if (code === 'PFCGMASSVAL') e.verify = true
    tcodes.push(e)
    tcSet.add(code)
  })
}
const tbl = (html: string) => [...html.matchAll(/<tr><td>([^<]+)<\/td><td>([^<]*)<\/td><\/tr>/g)].map((m) => [m[1], m[2]])
const refTables = tbl(E.find((e) => e.id === 'ref-tables').b).flatMap(([t, d]) => t.split(' / ').map((x) => ({ name: x.trim(), desc: d })))
refTables.push({ name: 'PRGN_CUST', desc: 'PFCG customizing switches' })
const tableSet = new Set(refTables.map((t) => t.name))
const params = tbl(E.find((e) => e.id === 'ref-params').b).map(([name, desc]) => ({ name, desc }))
const objRows = tbl(E.find((e) => e.id === 'ref-objects').b)
const objects: any[] = []
for (const [area, list] of objRows) for (const o of list.split(',').map((s) => s.trim())) objects.push({ name: o, area })
const objSet = new Set(objects.map((o) => o.name))
const actvtRows = [...E.find((e) => e.id === 'ref-actvt').b.matchAll(/<td>([0-9A-Z]{2})<\/td><td>([^<]+)<\/td>/g)].map((m) => ({ value: m[1], meaning: m[2] }))

// ---- write files ----
const out = path.join(ROOT, 'content')
fs.rmSync(out, { recursive: true, force: true })
const wr = (p: string, s: string) => { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s) }
let n = 0
for (const e of E) {
  const p = R[e.id]
  if (!p) throw new Error('no placement for ' + e.id)
  const body = md(e.b.replace(/BUKRS 1000/g, 'BUKRS 1010'))
  const codes = [...e.b.matchAll(/<code>([^<]+)<\/code>/g)].map((m: any) => m[1].replace(/&amp;/g, '&').replace(/^\//, '/'))
  const tc = [...new Set(codes.filter((c: string) => tcSet.has(c)))]
  const raw = new Set<string>([...body.matchAll(/\b([A-Z]_[A-Z0-9_]{2,})\b/g)].map((m) => m[1]))
  const ob = [...raw].filter((o) => objSet.has(o))
  const tb = [...new Set([...body.matchAll(/\b([A-Z][A-Z0-9_]{3,})\b/g)].map((m) => m[1]))].filter((t) => tableSet.has(t) && e.id !== 'ref-tables')
  const fm = {
    id: e.id, lang: 'en', modes: p.modes, domaine: p.dom, titre: e.t, resume: e.s,
    mots_cles: e.k.split(/\s+/).filter(Boolean),
    niveau: BEGINNER.has(e.id) ? 'debutant' : ADVANCED.has(e.id) ? 'avance' : 'intermediaire',
    releases: p.rel ?? ['S/4 on-prem', 'RISE'],
    tcodes: tc, objets: ob, tables: tb,
    liens_internes: LINKS[e.id] ?? [], sources: [], confiance: 'a-verifier',
    last_reviewed: '2026-12-07',
  }
  wr(path.join(out, p.dir, p.dom, e.id + '.md'), matter.stringify(body + '\n', fm))
  n++
}
const J = (f: string, d: unknown) => wr(path.join(out, 'data', f), JSON.stringify(d, null, 1) + '\n')
J('tcodes.json', tcodes); J('tables.json', refTables); J('parametres.json', params)
J('objets.json', objects); J('actvt.json', actvtRows)
console.log(`migrated ${n} entries, ${tcodes.length} tcodes, ${objects.length} objects, ${refTables.length} tables, ${params.length} params, ${actvtRows.length} actvt`)
