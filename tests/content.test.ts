import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'
import { loadFiches, loadData, renderBody } from '../scripts/lib/compile'
import { validateAll } from '../scripts/lib/validate'

const ROOT = path.resolve(import.meta.dirname, '..')
const proto = fs.readFileSync(path.join(ROOT, 'legacy/prototype.html'), 'utf8')
const { E, TC } = vm.runInNewContext(`${proto.slice(proto.indexOf('const CATS='), proto.indexOf('/* ---------- STATE'))};({E,TC})`) as any

describe('prototype migration loses nothing', () => {
  const fiches = loadFiches(ROOT)
  const data = loadData(ROOT)
  it('every prototype answer exists with its title', () => {
    for (const e of E) { const f = fiches.find((x) => x.id === e.id); expect(f, e.id).toBeTruthy(); expect(f!.titre).toBe(e.t) }
    expect(fiches.length).toBeGreaterThanOrEqual(E.length)
  })
  // Codes deliberately removed or corrected after web verification (see the card's sources / « À confirmer » comment).
  const CORRECTED = new Set(['rfc-auth:RSUSR_S_RFC', 'eam:SAP_GRAC_SPM_FFID', 'spaces:SPACES', 'spaces:SPACES_ENABLE_USER', 'tile-missing:/UI2/FLPD_CUST', 'tile-missing:/UI2/FLPAM'])
  it('every code written in the prototype bodies survives in the migrated body', () => {
    for (const e of E) {
      const f = fiches.find((x) => x.id === e.id)!
      for (const m of e.b.matchAll(/<code>([^<]+)<\/code>/g)) { const c = m[1].replace(/&amp;/g, '&'); if (CORRECTED.has(e.id + ':' + c)) continue; expect(f.body, `${e.id}:${c}`).toContain(c) }
    }
  })
  it('every t-code of the prototype is in tcodes.json', () => {
    const have = new Set(data.tcodes.map((t: any) => t.code))
    for (const [codes] of TC) for (const c of codes.split(' / ')) expect(have.has(c), c).toBe(true)
  })
  it('template blocks keep their line breaks', () => {
    const f = fiches.find((x) => x.id === 'tpl-info')!
    expect(f.html).toContain('class="tpl"'); expect(f.html).toMatch(/Hello,\n\nThanks/)
  })
  it('validation passes on the shipped content', () => { const r = validateAll(ROOT); expect(r.errors).toEqual([]) })
})

describe('renderer', () => {
  it('turns callouts into styled blocks', () => expect(renderBody('> [!TIP]\n> hello')).toContain('class="callout tip"'))
  it('supports pitfall, s4 and audit callouts', () => { for (const k of ['PITFALL', 'S4', 'AUDIT']) expect(renderBody('> [!' + k + ']\n> x', 'fr')).toContain('callout ' + k.toLowerCase()) })
  it('adds ids to h2 headings', () => expect(renderBody('## Quand l’utiliser')).toContain('id="s-quand-l-utiliser"'))
  it('never lets raw HTML through', () => expect(renderBody('<script>alert(1)</script>')).not.toContain('<script>'))
  it('resolves [[id]] links', () => expect(renderBody('see [[trace]]')).toContain('href="#/f/trace"'))
  it('labels table cells for the stacked mobile layout', () => expect(renderBody('| A | B |\n|---|---|\n| 1 | 2 |')).toContain('data-l="A"'))
})


describe('validator patterns', async () => {
  const { scanText } = await import('../scripts/lib/validate')
  it('flags e-mails, IPs, domains and SIDs', () => {
    expect(scanText('write to john@acme.com')).not.toEqual([])
    expect(scanText('host 10.1.2.3')).not.toEqual([])
    expect(scanText('see portal.acme.com')).not.toEqual([])
    expect(scanText('SID: PRD')).not.toEqual([])
  })
  it('accepts generic examples', () => expect(scanText('BUKRS 1010, ZS_FI_AP_DISPLAY, TEST_USER01, SU53')).toEqual([]))
})
