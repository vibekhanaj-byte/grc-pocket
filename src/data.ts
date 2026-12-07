import raw from './generated/content.json'
import type { Fiche, Mine, Lang, Mode, TCode, Obj, Tbl, Param, Actvt, Domain } from './types'

const c = raw as any
export const BUILT: string = c.built
export const ALL_FICHES: Fiche[] = c.fiches
export const DATA = c.data as { tcodes: TCode[]; objets: Obj[]; tables: Tbl[]; parametres: Param[]; actvt: Actvt[]; domaines: Domain[] }
/** Decision trees shipped with the app (filled in a later step). */
export const TREE_COUNT: number = c.data.arbres?.length ?? 0

/** One fiche per id, in the requested language, falling back to English. */
export function fichesFor(lang: Lang): Fiche[] {
  const by = new Map<string, Fiche>()
  for (const f of ALL_FICHES) {
    const cur = by.get(f.id)
    if (!cur || (f.lang === lang && cur.lang !== lang)) by.set(f.id, f)
  }
  return [...by.values()]
}

export const MODES: { id: Mode; accent: string }[] = [
  { id: 'roles', accent: '#d6127e' },
  { id: 'securite', accent: '#a8551b' },
  { id: 'grc', accent: '#1b7a8c' },
]

export const DOMAINS: Domain[] = DATA.domaines
export const domainsFor = (m: Mode) => DOMAINS.filter((d) => d.modes.includes(m))
export const domLabel = (id: string, l: Lang) => { const d = DOMAINS.find((x) => x.id === id); return d ? d[l] : id }
export const domDesc = (id: string, l: Lang) => { const d = DOMAINS.find((x) => x.id === id); return d ? (l === 'fr' ? d.desc_fr : d.desc_en) : '' }

/** code -> ids of fiches that cite it (t-codes, objects, tables) */
export const CODE_INDEX: Map<string, string[]> = (() => {
  const m = new Map<string, Set<string>>()
  for (const f of ALL_FICHES) for (const k of [...f.tcodes, ...f.objets, ...f.tables]) { if (!m.has(k)) m.set(k, new Set()); m.get(k)!.add(f.id) }
  return new Map([...m].map(([k, v]) => [k, [...v]]))
})()

export const mineToFiche = (m: Mine): Fiche => ({
  id: m.id, lang: 'en', modes: ['roles', 'securite', 'grc'], domaine: 'mine', titre: m.t, resume: m.s, mots_cles: m.k.split(/[\s,]+/).filter(Boolean),
  niveau: 'intermediaire', releases: [], tcodes: [], objets: [], tables: [], liens_internes: [], sources: [], verify: false, last_reviewed: '',
  html: '', text: m.b, own: true, raw: m.b,
})
