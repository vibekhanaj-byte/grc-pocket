import { describe, it, expect } from 'vitest'
import path from 'node:path'
import { loadFiches, loadData } from '../scripts/lib/compile'
import { buildEngine } from '../src/search/engine'

const ROOT = path.resolve(import.meta.dirname, '..')
const fiches = loadFiches(ROOT) as any[]
const d = loadData(ROOT)
const eng = buildEngine({ fiches, tcodes: d.tcodes, objets: d.objets, tables: d.tables, parametres: d.parametres })
const ids = (q: string, o?: any) => eng.search(q, o).hits.filter((h) => h.type === 'fiche').map((h) => h.id)

describe('search', () => {
  it('finds by title word', () => expect(ids('firefighter')).toContain('eam'))
  it('tolerates a typo', () => expect(ids('authorizaton')).toContain('missing-auth'))
  it('FR term finds EN content (tuile = tile)', () => expect(ids('tuile')).toContain('tile-missing'))
  it('FR "verrouillé" finds the lock fiche', () => expect(ids('verrouillé')).toContain('locked'))
  it('ignores accents and case', () => expect(ids('VERROUILLE')).toContain('locked'))
  it('exact t-code lookup', () => expect(eng.search('/UI2/FLIA').exact.map((h) => h.id)).toContain('/UI2/FLIA'))
  it('exact auth object lookup, case-insensitive', () => expect(eng.search('f_bkpf_buk').exact.map((h) => h.id)).toContain('F_BKPF_BUK'))
  it('fiches citing a code are findable by it', () => expect(ids('SU53')).toContain('missing-auth'))
  it('respects the mode filter', () => expect(ids('firefighter', { mode: 'roles' })).not.toContain('eam'))
  it('verify filter keeps only flagged fiches', () => { const r = ids('tile', { verifyOnly: true }); expect(r.length).toBeGreaterThan(0); for (const i of r) expect(fiches.find((f) => f.id === i).confiance).toBe('a-verifier') })
  it('returns nothing for an empty query', () => expect(eng.search('  ').hits).toEqual([]))
})
