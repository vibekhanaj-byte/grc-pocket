import { dict } from '../i18n'
import { useUser } from '../store'
import type { Fiche } from '../types'
import { FicheItem, Code } from './Parts'
import { highlight, snippet } from '../lib/highlight'
import type { buildEngine, Hit } from '../search/engine'

export function Results({ q, engine, mode, allModes, setAll, byId }: { q: string; engine: ReturnType<typeof buildEngine>; mode: any; allModes: boolean; setAll: (b: boolean) => void; byId: Map<string, Fiche> }) {
  const u = useUser(), t = dict(u.settings.lang)
  const { exact, hits, terms } = engine.search(q, { mode })
  const fiches = hits.filter((h): h is Extract<Hit, { type: 'fiche' }> => h.type === 'fiche')
  const refs = hits.filter((h) => h.type !== 'fiche')
  const desc = (h: Hit) => (h.type === 'fiche' ? '' : h.type === 'tcode' ? h.row.desc : h.type === 'objet' ? h.row.area : h.row.desc)
  const refRow = (h: Hit) => <tr key={h.type + h.id}><td><Code c={h.id} /></td><td>{highlight(desc(h), terms)}<small>{h.type}</small></td></tr>
  // fiches that cite an exact code are surfaced first
  const exactIds = new Set(exact.map((e) => e.id))
  const citing = fiches.filter((h) => [...h.fiche.tcodes, ...h.fiche.objets, ...h.fiche.tables].some((c) => exactIds.has(c)))
  const total = exact.length + hits.length
  return (
    <>
      <div class="rhead">
        <h2>{t.results(total, q)}</h2>
        <button class="chip" aria-pressed={allModes} onClick={() => setAll(!allModes)}>{allModes ? t.thisMode : t.allModes}</button>
      </div>
      {exact.length > 0 && <><h3>{t.exactCode}</h3><table class="tc"><tbody>{exact.map(refRow)}</tbody></table></>}
      {citing.length > 0 && <div class="list">{citing.map((h) => <FicheItem key={h.id} f={h.fiche} terms={terms} />)}</div>}
      {fiches.length > citing.length && <><h3>{t.fiches}</h3><div class="list">{fiches.filter((h) => !citing.includes(h)).map((h) => <FicheItem key={h.id} f={h.fiche} terms={terms} extra={h.fiche.titre.length + h.fiche.resume.length ? snippet(h.fiche.text, terms) : ''} />)}</div></>}
      {refs.length > 0 && <><h3>{t.refData}</h3><table class="tc"><tbody>{refs.map(refRow)}</tbody></table></>}
      {!total && <p class="small">{t.nothing}</p>}
      {void byId}
    </>
  )
}
