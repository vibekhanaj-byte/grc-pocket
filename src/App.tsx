import { useEffect, useMemo, useState } from 'preact/hooks'
import { useRegisterSW } from 'virtual:pwa-register/preact'
import { DATA, MODES, fichesFor, mineToFiche } from './data'
import { dict } from './i18n'
import { update, useUser } from './store'
import { buildEngine } from './search/engine'
import { go, setToast, useHash } from './lib/util'
import type { Fiche } from './types'
import { Home } from './views/Home'
import { Library } from './views/Library'
import { FicheView } from './views/FicheView'
import { Codes } from './views/Codes'
import { Saved, MineView } from './views/Personal'
import { SettingsView } from './views/Settings'
import { Results } from './views/Results'
import { Icon } from './views/Icon'

const TABS = [
  ['/home', 'home', 'M3 11 12 4l9 7v9H3z'],
  ['/lib', 'library', 'M4 4h5v16H4zM10 4h5v16h-5zM16 5l4 1-3 14-4-1z'],
  ['/codes', 'codes', 'M8 7 3 12l5 5M16 7l5 5-5 5'],
  ['/saved', 'saved', 'M6 3h12v18l-6-4-6 4z'],
  ['/mine', 'mine', 'M12 5v14M5 12h14'],
] as const

export function App() {
  const u = useUser()
  const L = u.settings.lang
  const t = dict(L)
  const hash = useHash()
  const [q, setQ] = useState('')
  const [allModes, setAllModes] = useState(false)
  const [msg, setMsg] = useState('')
  const sw = useRegisterSW({ onRegisteredSW: () => {} })
  const [needRefresh, setNeedRefresh] = sw.needRefresh
  const [offlineReady, setOfflineReady] = sw.offlineReady

  const fiches = useMemo(() => fichesFor(L), [L])
  const mineAsFiches: Fiche[] = useMemo(() => u.mine.map(mineToFiche), [u.mine])
  const engine = useMemo(() => buildEngine({ fiches: fiches.concat(u.settings.notesOn ? mineAsFiches : []), tcodes: DATA.tcodes, objets: DATA.objets, tables: DATA.tables, parametres: DATA.parametres }), [fiches, mineAsFiches, u.settings.notesOn])
  const byId = useMemo(() => new Map(fiches.concat(mineAsFiches).map((f) => [f.id, f])), [fiches, mineAsFiches])

  useEffect(() => { document.documentElement.dataset.mode = u.settings.mode; document.documentElement.lang = L; document.documentElement.style.fontSize = (16 * u.settings.textSize) / 100 + 'px' }, [u.settings.mode, L, u.settings.textSize])
  useEffect(() => { let tm: any; setToast((m) => { setMsg(m); clearTimeout(tm); tm = setTimeout(() => setMsg(''), 1800) }) }, [])
  useEffect(() => { setQ(''); scrollTo(0, 0) }, [hash])

  const route = hash.startsWith('/') ? hash : '/home'
  const [, seg, arg] = route.split('/')
  const tab = ['home', 'lib', 'codes', 'saved', 'mine'].includes(seg) ? seg : seg === 'f' ? (arg?.startsWith('my-') ? 'mine' : 'lib') : ''
  const mode = u.settings.mode

  let view
  if (q.trim()) view = <Results q={q} engine={engine} mode={allModes ? 'all' : mode} allModes={allModes} setAll={setAllModes} byId={byId} />
  else if (seg === 'f') view = <FicheView id={arg} byId={byId} />
  else if (seg === 'lib') view = <Library fiches={fiches} arg={arg} />
  else if (seg === 'codes') view = <Codes />
  else if (seg === 'saved') view = <Saved byId={byId} />
  else if (seg === 'mine') view = <MineView />
  else if (seg === 'settings') view = <SettingsView />
  else view = <Home fiches={fiches} byId={byId} />

  const ModeInfo = (m: string) => (t as any)['mode_' + m] as string
  return (
    <>
      <header class="top">
        <div class="brand">
          <b>GRC <i>Pocket</i></b>
          <span class="tag">{t.appTag}</span>
          <a class="gear" href="#/settings" aria-label={t.settings}><Icon d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 12h2M18 12h2M12 4v2M12 18v2M6.3 6.3l1.4 1.4M16.3 16.3l1.4 1.4M17.7 6.3l-1.4 1.4M7.7 16.3l-1.4 1.4" /></a>
        </div>
        <div class="modes" role="tablist" aria-label="Mode">
          {MODES.map((m) => (
            <button key={m.id} role="tab" aria-selected={mode === m.id} data-m={m.id} onClick={() => { update((d) => { d.settings.mode = m.id }); if (seg === 'f') go('/home') }}>{ModeInfo(m.id)}</button>
          ))}
        </div>
        <div class="sw">
          <input id="q" type="search" value={q} onInput={(e) => setQ((e.target as HTMLInputElement).value)} placeholder={t.search} autocomplete="off" autocapitalize="off" spellcheck={false} aria-label={t.searchLabel} />
          {q && <button id="qx" aria-label={t.clear} onClick={() => setQ('')}>×</button>}
        </div>
      </header>
      <main id="main" aria-live="polite">{view}</main>
      <nav class="tabs" aria-label="Sections">
        {TABS.map(([href, key, d]) => (
          <a key={key} href={'#' + href} aria-current={tab === href.slice(1) ? 'page' : undefined}><Icon d={d} />{(t as any)[key]}</a>
        ))}
      </nav>
      <div id="toast" class={msg ? 'on' : ''} role="status">{msg}</div>
      {(needRefresh || offlineReady) && (
        <div class="update" role="alert">
          <span>{needRefresh ? t.newVersion : t.offlineReady}</span>
          {needRefresh && <button class="btn pri" onClick={() => sw.updateServiceWorker(true)}>{t.reload}</button>}
          <button class="btn" onClick={() => { setNeedRefresh(false); setOfflineReady(false) }}>{t.dismiss}</button>
        </div>
      )}
      {!u.settings.ack && (
        <div class="modal" role="dialog" aria-modal="true" aria-labelledby="wt">
          <div class="box">
            <h2 id="wt">{t.welcome}</h2>
            <p><b>{t.warnConf}</b></p>
            <p>{t.warnBody}</p>
            <button class="btn pri" onClick={() => update((d) => { d.settings.ack = true })}>{t.iUnderstand}</button>
          </div>
        </div>
      )}
    </>
  )
}

