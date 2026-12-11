import raw from './generated/content.json'
import type { Fiche, Mine, Lang, Mode, TCode, Obj, Tbl, Param, Actvt, Domain } from './types'

const c = raw as any
export const BUILT: string = c.built
export const ALL_FICHES: Fiche[] = (c.fiches as any[]).map((f) => ({ ...f, html: '', text: '' }))
let loaded: Promise<void> | null = null
/** Charge le corps des fiches (HTML et texte) à la demande : le fichier est un chunk séparé, précaché par le service worker. */
export const bodiesReady = () => (typeof window === 'undefined' ? Promise.resolve() : (loaded ??= fetch(new URL('bodies.json', document.baseURI)).then((r) => r.json()).then((b: any) => { for (const f of ALL_FICHES) { const x = b[f.id + ':' + f.lang]; if (x) { f.html = x.html; f.text = x.text } } })))
export const DATA = c.data as { tcodes: TCode[]; objets: Obj[]; tables: Tbl[]; parametres: Param[]; actvt: Actvt[]; domaines: Domain[] }
/** Decision trees shipped with the app (filled in a later step). */
export interface Arbre { id: string; titre: string; resume: string; modes: Mode[]; start: string; nodes: Record<string, any> }
export interface Checklist { id: string; titre: string; resume: string; modes: Mode[]; fiches: string[]; items: string[] }
export const ARBRES: Arbre[] = c.data.arbres ?? []
export const CHECKLISTS: Checklist[] = c.data.checklists ?? []
export interface Equiv { old: string; new: string; type: string; action: string; note_fr: string; note_en: string; verify?: boolean; source?: string }
export interface SodData { avertissement: string; fonctions: { id: string; fr: string }[]; conflits: { a: string; b: string; niveau: 'haut' | 'moyen'; pourquoi: string; mitigation: string }[] }
export interface QuizQ { id: string; q: string; o: string[]; a: number; e: string; f?: string }
export interface Terme { t: string; en: string; d: string; f?: string }
export const EQUIV: Equiv[] = c.data.equivalences ?? []
export const SOD: SodData = c.data.sod
export const QUIZ: QuizQ[] = c.data.quiz ?? []
export const LEXIQUE: Terme[] = c.data.lexique ?? []
export const TREE_COUNT: number = ARBRES.length

/** One fiche per id, in the requested language, falling back to English. */
export function fichesFor(lang: Lang): Fiche[] {
  const by = new Map<string, Fiche>()
  for (const f of ALL_FICHES) {
    const cur = by.get(f.id)
    if (!cur || (f.lang === lang && cur.lang !== lang)) by.set(f.id, f)
  }
  return [...by.values()]
}

export const MODES: { id: Mode }[] = [{ id: 'roles' }, { id: 'securite' }, { id: 'grc' }]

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
  niveau: 'intermediaire', releases: [], tcodes: [], objets: [], tables: [], liens_internes: [], sources: [], confiance: 'a-verifier', last_reviewed: '',
  html: '', text: m.b, own: true, raw: m.b,
})
