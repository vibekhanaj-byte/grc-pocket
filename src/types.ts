export type Mode = 'roles' | 'securite' | 'grc'
export type Confiance = 'lue' | 'recherche' | 'a-verifier'
export type Lang = 'en' | 'fr'
export interface Fiche {
  id: string; type?: 'procedure' | 'reference' | 'methode' | 'modele'; lang: Lang; modes: Mode[]; domaine: string; titre: string; resume: string
  mots_cles: string[]; niveau: 'debutant' | 'intermediaire' | 'avance'; releases: string[]
  tcodes: string[]; objets: string[]; tables: string[]; liens_internes: string[]; sources: string[]
  confiance: Confiance; last_reviewed: string; html: string; text: string; sections?: { id: string; title: string }[]
  own?: boolean; raw?: string
}
export interface TCode { code: string; desc: string; group: string; kind: string; modes: Mode[]; verify?: boolean }
export interface Obj { name: string; area: string; desc?: string }
export interface Tbl { name: string; desc: string }
export interface Param { name: string; desc: string }
export interface Actvt { value: string; meaning: string }
export interface Mine { id: string; t: string; s: string; k: string; b: string }
export type Theme = 'auto' | 'light' | 'dark'
export interface Settings { lang: Lang; textSize: number; notesOn: boolean; mode: Mode; ack: boolean; theme: Theme }
export interface Domain { id: string; modes: Mode[]; icon: string; fr: string; en: string; desc_fr: string; desc_en: string }
export interface UserData {
  fav: string[]; notes: Record<string, string>; mine: Mine[]; history: string[]
  checks: Record<string, string[]>; settings: Settings
}
