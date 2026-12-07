import { describe, it, expect } from 'vitest'
import { parseAuth, summarize, decodeUflag, decodeHttp, decodeValue, actvtMeaning } from '../src/lib/decode'

const meta = {
  objets: [{ name: 'S_TCODE' }, { name: 'F_BKPF_BUK' }, { name: 'S_RFC' }],
  actvt: [{ value: '01', meaning: 'Créer' }, { value: '02', meaning: 'Modifier' }, { value: '03', meaning: 'Afficher' }],
}

describe('parseAuth', () => {
  it('reads an SU53-style paste in French', () => {
    const t = `Vérification d'autorisation échouée\nObjet d'autorisation   F_BKPF_BUK\nChamp   Valeur\nBUKRS   1010\nACTVT   01\n`
    const b = parseAuth(t, meta)
    expect(b).toHaveLength(1)
    expect(b[0].object).toBe('F_BKPF_BUK')
    expect(b[0].fields.map((f) => f.name + '=' + f.value)).toEqual(['BUKRS=1010', 'ACTVT=01'])
    expect(b[0].fields[1].meaning).toContain('Créer')
  })
  it('reads an English paste', () => {
    const b = parseAuth('Authorization object: S_TCODE\nTCD    FB60', meta)
    expect(b[0].object).toBe('S_TCODE'); expect(b[0].fields[0]).toMatchObject({ name: 'TCD', value: 'FB60' })
  })
  it('reads STAUTHTRACE-style lines with RC', () => {
    const b = parseAuth('S_TCODE TCD=FB60 RC 0\nF_BKPF_BUK BUKRS=1010 ACTVT=01 RC 4\nS_RFC RFC_NAME=SYST ACTVT=16 RC=12', meta)
    expect(b.map((x) => [x.object, x.rc])).toEqual([['S_TCODE', 0], ['F_BKPF_BUK', 4], ['S_RFC', 12]])
    expect(b[1].fields.map((f) => f.name)).toEqual(['BUKRS', 'ACTVT'])
    expect(summarize(b)).toBe('F_BKPF_BUK (RC 4) : BUKRS=1010, ACTVT=01\nS_RFC (RC 12) : RFC_NAME=SYST, ACTVT=16')
  })
  it('returns nothing for unrelated text', () => expect(parseAuth('bonjour tout le monde', meta)).toEqual([]))
  it('maps several ACTVT values', () => expect(actvtMeaning('01, 02', meta.actvt)).toBe('01 = Créer ; 02 = Modifier'))
})

describe('value decoders', () => {
  it('decodes UFLAG bit masks', () => {
    expect(decodeUflag(0).lines[0]).toMatch(/non verrouillé/)
    expect(decodeUflag(192).lines.join(' ')).toMatch(/localement.*échouées/)
    expect(decodeUflag(128).lines.join(' ')).toMatch(/échouées/)
  })
  it('decodes HTTP codes', () => { expect(decodeHttp(403)!.title).toContain('Accès refusé'); expect(decodeHttp(799)).toBeNull() })
  it('dispatches by kind', () => {
    expect(decodeValue('rc', '12', meta)!.lines[0]).toMatch(/Aucune autorisation pour l’objet/)
    expect(decodeValue('ustyp', 'a', meta)!.lines[0]).toBe('Dialogue')
    expect(decodeValue('actvt', '3', meta)!.lines[0]).toBe('03 = Afficher')
    expect(decodeValue('http', 'abc', meta)).toBeNull()
  })
})
