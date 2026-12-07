import { useState } from 'preact/hooks'
import { DATA } from '../data'
import { dict } from '../i18n'
import { useUser } from '../store'
import { fold } from '../search/engine'
import { Code, VerifyBadge } from './Parts'

type Tab = 'tcodes' | 'objects' | 'tables' | 'params' | 'actvt'
export function Codes() {
  const u = useUser(), t = dict(u.settings.lang), mode = u.settings.mode
  const [tab, setTab] = useState<Tab>('tcodes')
  const [f, setF] = useState('')
  const q = fold(f.trim())
  const m = (...s: string[]) => !q || fold(s.join(' ')).includes(q)
  const rows =
    tab === 'tcodes' ? DATA.tcodes.filter((x) => x.modes.includes(mode) && m(x.code, x.desc, x.group)).map((x) => [x.code, x.desc, x.group, x.verify] as const)
    : tab === 'objects' ? DATA.objets.filter((x) => m(x.name, x.area, x.desc ?? '')).map((x) => [x.name, x.desc ?? '', x.area, false] as const)
    : tab === 'tables' ? DATA.tables.filter((x) => m(x.name, x.desc)).map((x) => [x.name, x.desc, '', false] as const)
    : tab === 'params' ? DATA.parametres.filter((x) => m(x.name, x.desc)).map((x) => [x.name, x.desc, '', false] as const)
    : DATA.actvt.filter((x) => m(x.value, x.meaning)).map((x) => [x.value, x.meaning, '', false] as const)
  const tabs: Tab[] = ['tcodes', 'objects', 'tables', 'params', 'actvt']
  return (
    <>
      <h1>{t.codes}</h1>
      <p class="lede">{t.tapCopy}</p>
      <div class="chips" role="tablist">{tabs.map((x) => <button key={x} class="chip" role="tab" aria-selected={tab === x} aria-pressed={tab === x} onClick={() => setTab(x)}>{t[x]}</button>)}</div>
      <input class="in" type="search" placeholder={t.filterList} aria-label={t.filterList} value={f} onInput={(e) => setF((e.target as HTMLInputElement).value)} />
      <div class="crows">
        {rows.map(([c, d, g, v]) => (
          <div class="crow" key={c + g}><div class="cc">{tab === 'actvt' ? <b>{c}</b> : <Code c={c} />}</div><div class="cd">{d}{g && <small>{g}</small>}{v && <> <VerifyBadge /></>}</div></div>
        ))}
      </div>
      {!rows.length && <p class="small">{t.nothing}</p>}
    </>
  )
}
