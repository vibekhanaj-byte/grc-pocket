import raw from './generated/content.json'
import type { Fiche, Mine, Lang, Mode, TCode, Obj, Tbl, Param, Actvt } from './types'

const c = raw as any
export const BUILT: string = c.built
export const ALL_FICHES: Fiche[] = c.fiches
export const DATA = c.data as { tcodes: TCode[]; objets: Obj[]; tables: Tbl[]; parametres: Param[]; actvt: Actvt[] }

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

/** Domain labels. Domains appear in the UI only when they hold at least one fiche. */
export const DOMAINS: Record<string, Record<Lang, string>> = {
  fondamentaux: { en: 'Fundamentals', fr: 'Fondamentaux' },
  utilisateurs: { en: 'Users', fr: 'Utilisateurs' },
  pfcg: { en: 'PFCG roles', fr: 'Rôles PFCG' },
  su24: { en: 'SU24 / SU22 / SU25', fr: 'SU24 / SU22 / SU25' },
  fiori: { en: 'Fiori for security', fr: 'Fiori pour la sécurité' },
  depannage: { en: 'Troubleshooting', fr: 'Dépannage' },
  durcissement: { en: 'System hardening', fr: 'Durcissement' },
  journalisation: { en: 'Logging & monitoring', fr: 'Journalisation' },
  architecture: { en: 'Architecture', fr: 'Architecture' },
  'access-control': { en: 'Access Control', fr: 'Access Control' },
  ateliers: { en: 'Workshops', fr: 'Ateliers' },
  equipe: { en: 'Team & governance', fr: 'Équipe et gouvernance' },
  modeles: { en: 'Reply templates', fr: 'Modèles de réponse' },
}
export const domLabel = (d: string, l: Lang) => DOMAINS[d]?.[l] ?? d

export const mineToFiche = (m: Mine): Fiche => ({
  id: m.id, lang: 'en', modes: ['roles', 'securite', 'grc'], domaine: 'mine', titre: m.t, resume: m.s, mots_cles: m.k.split(/[\s,]+/).filter(Boolean),
  niveau: 'intermediaire', releases: [], tcodes: [], objets: [], tables: [], liens_internes: [], sources: [], verify: false, last_reviewed: '',
  html: '', text: m.b, own: true, raw: m.b,
})
