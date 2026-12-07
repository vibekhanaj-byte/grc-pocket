import { useEffect, useMemo, useState } from 'preact/hooks'
import { DATA, CODE_INDEX } from '../data'
import { dict } from '../i18n'
import { useUser } from '../store'
import { fold } from '../search/engine'
import { Code, VerifyBadge } from './Parts'
import type { Fiche } from '../types'

type Tab = 'tcodes' | 'objects' | 'tables' | 'params' | 'actvt'
interface Row { code: string; desc: string; area: string; verify?: boolean }
const letter = (c: string) => { const ch = c[0]; return /[A-Za-z]/.test(ch) ? ch.toUpperCase() : /\d/.test(ch) ? '#' : ch }

export function Codes({ byId }: { byId: Map<string, Fiche> }) {
  const u = useUser(), t = dict(u.settings.lang), mode = u.settings.mode
  const [tab, setTab] = useState<Tab>('tcodes')
  const [f, setF] = useState('')
  const [area, setArea] = useState('all')
  useEffect(() => setArea('all'), [tab])
  const base: Row[] = useMemo(() =>
    tab === 'tcodes' ? DATA.tcodes.filter((x) => x.modes.includes(mode)).map((x) => ({ code: x.code, desc: x.desc, area: x.group, verify: x.verify }))
    : tab === 'objects' ? DATA.objets.map((x) => ({ code: x.name, desc: x.desc ?? '', area: x.area }))
    : tab === 'tables' ? DATA.tables.map((x) => ({ code: x.name, desc: x.desc, area: '' }))
    : tab === 'params' ? DATA.parametres.map((x) => ({ code: x.name, desc: x.desc, area: '' }))
    : DATA.actvt.map((x) => ({ code: x.value, desc: x.meaning, area: '' })), [tab, mode])
  const areas = [...new Set(base.map((r) => r.area).filter(Boolean))].sort()
  const q = fold(f.trim())
  const rows = base.filter((r) => (area === 'all' || r.area === area) && (!q || fold(r.code + ' ' + r.desc + ' ' + r.area).includes(q))).sort((a, b) => a.code.localeCompare(b.code))
  const letters = [...new Set(rows.map((r) => letter(r.code)))]
  const seen = new Set<string>()
  const tabs: Tab[] = ['tcodes', 'objects', 'tables', 'params', 'actvt']
  const jump = (l: string) => document.getElementById('az-' + l)?.scrollIntoView({ block: 'start' })
  return (
    <>
      <h1>{t.codes}</h1>
      <p class="lede">{t.tapCopy}</p>
      <div class="chips" role="tablist">{tabs.map((x) => <button key={x} class="chip" role="tab" aria-selected={tab === x} aria-pressed={tab === x} onClick={() => setTab(x)}>{t[x]}</button>)}</div>
      {areas.length > 1 && <div class="chips" role="group" aria-label={t.area}>{['all', ...areas].map((a) => <button key={a} class="chip" aria-pressed={area === a} onClick={() => setArea(a)}>{a === 'all' ? t.all : a}</button>)}</div>}
      <input class="in" type="search" placeholder={t.filterList} aria-label={t.filterList} value={f} onInput={(e) => setF((e.target as HTMLInputElement).value)} />
      {letters.length > 4 && <div class="az" role="group" aria-label={t.jump}>{letters.map((l) => <button key={l} onClick={() => jump(l)} aria-label={t.jump + ' ' + l}>{l}</button>)}</div>}
      <div class="crows">
        {rows.map((r) => {
          const l = letter(r.code); const first = !seen.has(l); seen.add(l)
          const cards = (CODE_INDEX.get(r.code) ?? []).map((id) => byId.get(id)).filter(Boolean).slice(0, 3) as Fiche[]
          return (
            <div class="crow" key={r.code + r.area} id={first ? 'az-' + l : undefined}>
              <div class="cc">{tab === 'actvt' ? <b>{r.code}</b> : <Code c={r.code} />}</div>
              <div class="cd">
                {r.desc}{r.verify && <> <VerifyBadge /></>}
                {r.area && <small>{r.area}</small>}
                {cards.length > 0 && <div class="ment"><span>{t.mentionedIn}</span>{cards.map((c) => <a key={c.id} href={'#/f/' + c.id}>{c.titre}</a>)}</div>}
              </div>
            </div>
          )
        })}
      </div>
      {!rows.length && <p class="small">{t.nothing}</p>}
    </>
  )
}
