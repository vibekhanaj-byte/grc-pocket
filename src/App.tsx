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
import { Soon } from './views/Soon'
import { ICONS } from './icons'

const TABS = [['/home', 'home'], ['/lib', 'library'], ['/codes', 'codes'], ['/saved', 'saved'], ['/mine', 'plus']] as const
const TAB_KEY = ['home', 'library', 'codes', 'saved', 'mine']
const NEXT_THEME = { auto: 'light', light: 'dark', dark: 'auto' } as const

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

  useEffect(() => { document.documentElement.dataset.mode = u.settings.mode; if (u.settings.theme === 'auto') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = u.settings.theme; document.documentElement.lang = L; document.documentElement.style.fontSize = (16 * u.settings.textSize) / 100 + 'px' }, [u.settings.mode, L, u.settings.textSize, u.settings.theme])
  useEffect(() => { const h = document.querySelector<HTMLElement>('.top'); if (!h) return; const set = () => document.documentElement.style.setProperty('--hh', (getComputedStyle(h).position === 'sticky' ? h.offsetHeight : 0) + 'px'); set(); const ro = new ResizeObserver(set); ro.observe(h); return () => ro.disconnect() }, [])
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
  else if (seg === 'codes') view = <Codes byId={byId} />
  else if (seg === 'trees') view = <Soon title={t.qa_trees} />
  else if (seg === 'checklists') view = <Soon title={t.qa_lists} />
  else if (seg === 'quiz') view = <Soon title={t.qa_quiz} />
  else if (seg === 'tools') view = <Soon title={t.qa_su53} />
  else if (seg === 'saved') view = <Saved byId={byId} />
  else if (seg === 'mine') view = <MineView />
  else if (seg === 'settings') view = <SettingsView />
  else view = <Home fiches={fiches} byId={byId} />

  const ModeInfo = (m: string) => (t as any)['mode_' + m] as string
  return (
    <>
      <div class="shell">
      <div class="side">
      <header class="top">
        <div class="brand">
          <b>GRC <i>Pocket</i></b>
          <span class="tag">{t.appTag}</span>
          <button class="gear" onClick={() => update((d) => { d.settings.theme = NEXT_THEME[d.settings.theme] })} aria-label={t.theme + ' : ' + (t as any)['theme_' + u.settings.theme]} title={t.theme + ' : ' + (t as any)['theme_' + u.settings.theme]}><Icon d={ICONS[u.settings.theme === 'auto' ? 'auto' : u.settings.theme === 'light' ? 'sun' : 'moon']} /></button>
          <a class="gear" href="#/settings" aria-label={t.settings}><Icon d={ICONS.gear} /></a>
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
      <nav class="tabs" aria-label="Sections">
        {TABS.map(([href, ic], i) => (
          <a key={href} href={'#' + href} aria-current={tab === href.slice(1) ? 'page' : undefined}><Icon d={ICONS[ic]} />{(t as any)[TAB_KEY[i]]}</a>
        ))}
        <a class="only-desk" href="#/settings" aria-current={seg === 'settings' ? 'page' : undefined}><Icon d={ICONS.gear} />{t.settings}</a>
      </nav>
      </div>
      <main id="main" key={route + (q.trim() ? '?' : '')} aria-live="polite">{view}</main>
      </div>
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

