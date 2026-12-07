import MiniSearch from 'minisearch'
import { SYNONYM_GROUPS } from './synonyms'
import type { Fiche, TCode, Obj, Tbl, Param, Mode } from '../types'

export const fold = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
/** Per-character fold that keeps the string length (needed for highlighting). */
export const foldKeep = (s: string) =>
  Array.from(s, (c) => { const f = c.normalize('NFD')[0].toLowerCase(); return f.length === 1 ? f : c }).join('')

/** Splits on spaces/punctuation but keeps codes whole, and also indexes their parts (F_BKPF_BUK, /UI2/FLIA). */
export const tokenize = (text: string): string[] => {
  const out: string[] = []
  for (const w of text.split(/[\s,;:()[\]"'’«»?!]+/)) {
    if (!w) continue
    out.push(w)
    if (/[_/.\-]/.test(w)) for (const p of w.split(/[_/.\-]+/)) if (p) out.push(p)
  }
  return out
}

const SYN = new Map<string, Set<string>>()
for (const g of SYNONYM_GROUPS) {
  const words = g.map(fold)
  for (const w of words) {
    const s = SYN.get(w) ?? new Set<string>()
    words.forEach((x) => x !== w && !x.includes(' ') && s.add(x))
    SYN.set(w, s)
  }
}
export const expand = (w: string): string[] => [w, ...(SYN.get(w) ?? [])]

export type Hit =
  | { type: 'fiche'; id: string; score: number; fiche: Fiche }
  | { type: 'tcode'; id: string; score: number; row: TCode }
  | { type: 'objet'; id: string; score: number; row: Obj }
  | { type: 'table'; id: string; score: number; row: Tbl }
  | { type: 'param'; id: string; score: number; row: Param }

interface Doc { id: string; titre: string; mots: string; resume: string; text: string; code: string }
export interface Corpus { fiches: Fiche[]; tcodes: TCode[]; objets: Obj[]; tables: Tbl[]; parametres: Param[] }
export interface SearchOpts { mode?: Mode | 'all'; verifyOnly?: boolean; limit?: number }

export function buildEngine(c: Corpus) {
  const docs: Doc[] = []
  const rows = new Map<string, Hit>()
  for (const f of c.fiches) {
    docs.push({ id: 'f:' + f.id, titre: f.titre, mots: [...f.mots_cles, ...f.tcodes, ...f.objets, ...f.tables].join(' '), resume: f.resume, text: f.text, code: '' })
    rows.set('f:' + f.id, { type: 'fiche', id: f.id, score: 0, fiche: f })
  }
  const add = (type: 'tcode' | 'objet' | 'table' | 'param', pre: string, key: string, desc: string, row: any) => {
    docs.push({ id: pre + key, titre: key, mots: '', resume: desc, text: '', code: key })
    rows.set(pre + key, { type, id: key, score: 0, row } as Hit)
  }
  c.tcodes.forEach((x) => add('tcode', 't:', x.code, x.desc + ' ' + x.group, x))
  c.objets.forEach((x) => add('objet', 'o:', x.name, (x.desc ?? '') + ' ' + x.area, x))
  c.tables.forEach((x) => add('table', 'b:', x.name, x.desc, x))
  c.parametres.forEach((x) => add('param', 'p:', x.name, x.desc, x))

  const ms = new MiniSearch<Doc>({
    fields: ['titre', 'mots', 'resume', 'text', 'code'],
    tokenize,
    processTerm: (t) => fold(t) || null,
    searchOptions: {
      boost: { titre: 4, code: 5, mots: 3, resume: 2, text: 1 },
      prefix: (t) => t.length > 1,
      fuzzy: (t) => (t.length > 4 ? 0.2 : false),
      combineWith: 'AND',
    },
  })
  ms.addAll(docs)

  const byCode = new Map<string, Hit[]>()
  for (const h of rows.values()) if (h.type !== 'fiche') { const k = h.id.toUpperCase(); byCode.set(k, [...(byCode.get(k) ?? []), h]) }

  function search(query: string, opts: SearchOpts = {}): { exact: Hit[]; hits: Hit[]; terms: string[] } {
    const q = query.trim()
    if (!q) return { exact: [], hits: [], terms: [] }
    const words = q.split(/\s+/).map(fold).filter(Boolean)
    const terms = [...new Set(words.flatMap(expand).flatMap((w) => [w, ...tokenize(w)]))].filter((w) => w.length > 1)
    const exact = (byCode.get(q.toUpperCase()) ?? []).filter((h) => !(h.type === 'tcode' && opts.mode && opts.mode !== 'all' && !h.row.modes.includes(opts.mode)))
    const tree = {
      combineWith: 'AND' as const,
      queries: words.map((w) => ({ combineWith: 'OR' as const, queries: expand(w) })),
    }
    const res = ms.search(tree as any)
    const hits: Hit[] = []
    for (const r of res) {
      const h = rows.get(r.id as string)
      if (!h || exact.includes(h)) continue
      if (h.type === 'fiche') {
        if (opts.mode && opts.mode !== 'all' && !h.fiche.modes.includes(opts.mode)) continue
        if (opts.verifyOnly && h.fiche.confiance !== 'a-verifier') continue
      } else if (opts.verifyOnly) continue
      else if (h.type === 'tcode' && opts.mode && opts.mode !== 'all' && !h.row.modes.includes(opts.mode)) continue
      hits.push({ ...h, score: r.score })
      if (hits.length >= (opts.limit ?? 80)) break
    }
    return { exact, hits, terms }
  }
  return { search, size: docs.length }
}
