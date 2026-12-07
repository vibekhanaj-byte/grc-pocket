import { useEffect, useMemo, useState } from 'preact/hooks'
import { DATA } from '../data'
import { useUser } from '../store'
import { fold } from '../search/engine'
import { copyText } from '../lib/util'
import { ui } from '../ui'

type Tab = 'tcodes' | 'objects' | 'tables' | 'params' | 'actvt'
interface Row { code: string; desc: string; area: string }

export function Codes() {
  const u = useUser(), s = ui(u.settings.lang), mode = u.settings.mode
  const [tab, setTab] = useState<Tab>('tcodes')
  const [f, setF] = useState('')
  const [area, setArea] = useState('all')
  useEffect(() => setArea('all'), [tab])
  const base: Row[] = useMemo(() =>
    tab === 'tcodes' ? DATA.tcodes.filter((x) => x.modes.includes(mode)).map((x) => ({ code: x.code, desc: x.desc, area: x.group }))
    : tab === 'objects' ? DATA.objets.map((x) => ({ code: x.name, desc: x.desc ?? '', area: x.area }))
    : tab === 'tables' ? DATA.tables.map((x) => ({ code: x.name, desc: x.desc, area: '' }))
    : tab === 'params' ? DATA.parametres.map((x) => ({ code: x.name, desc: x.desc, area: '' }))
    : DATA.actvt.map((x) => ({ code: x.value, desc: x.meaning, area: '' })), [tab, mode])
  const areas = [...new Set(base.map((r) => r.area).filter(Boolean))].sort()
  const q = fold(f.trim())
  const rows = base.filter((r) => (area === 'all' || r.area === area) && (!q || fold(r.code + ' ' + r.desc + ' ' + r.area).includes(q))).sort((a, b) => a.code.localeCompare(b.code))
  const tabs: Tab[] = ['tcodes', 'objects', 'tables', 'params', 'actvt']
  const copy = (c: string) => copyText(c, s.copyEtc, s.copyBlocked)
  return (
    <>
      <div class="ph"><h1>{s.codes}</h1><p>{s.codesLead}</p></div>
      <div class="filter"><input class="in" type="search" placeholder={s.codesFilter} aria-label={s.codesFilterAria} value={f} onInput={(e) => setF((e.target as HTMLInputElement).value)} /></div>
      <div class="chips" role="group">{tabs.map((x) => <button key={x} class="chip" aria-pressed={tab === x} onClick={() => setTab(x)}>{s.kinds[x]}</button>)}</div>
      {areas.length > 1 && <div class="chips" role="group">{['all', ...areas].map((a) => <button key={a} class="chip" aria-pressed={area === a} onClick={() => setArea(a)}>{a === 'all' ? s.allF : a}</button>)}</div>}
      <div class="ctable">
        {rows.map((r) => (
          <div class="crow" key={tab + r.code + r.area} role="button" tabIndex={0} onClick={() => copy(r.code)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), copy(r.code))}>
            <code>{r.code}</code><span>{r.desc}</span><small>{r.area}</small>
          </div>
        ))}
        {!rows.length && <p class="pempty">{s.codesNone}</p>}
      </div>
    </>
  )
}
