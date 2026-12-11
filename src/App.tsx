import { useEffect, useMemo, useState } from 'preact/hooks'
import { useRegisterSW } from 'virtual:pwa-register/preact'
import { DATA, MODES, bodiesReady, domainsFor, domLabel, fichesFor, mineToFiche } from './data'
import { dict } from './i18n'
import { update, useUser } from './store'
import { buildEngine } from './search/engine'
import { go, setToast, toast, useHash } from './lib/util'
import { bindPalette, openPalette } from './lib/palette'
import { MODE_COLOR, modeAttr, ui } from './ui'
import type { Fiche, Mode } from './types'
import { Home } from './views/Home'
import { Library } from './views/Library'
import { FicheView } from './views/FicheView'
import { Codes } from './views/Codes'
import { Saved, MineView } from './views/Personal'
import { SettingsView } from './views/Settings'
import { Soon } from './views/Soon'
import { Trees, Checklists, Tools } from './views/Tools'
import { Equiv, Sod, Quiz, Lexique } from './views/Tools2'
import { Palette } from './views/Palette'
import { RIcon, DomIcon } from './views/Icon'
import { domIcon } from './views/Parts'

const NAV = [['home', '/home', 'home'], ['library', '/lib', 'lib'], ['codes', '/codes', 'code'], ['saved', '/saved', 'pin'], ['mine', '/mine', 'note']] as const
const NEXT_THEME = { auto: 'dark', dark: 'light', light: 'auto' } as const

const Logo = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#111a2e" /><path d="M9 11h14M9 16h9M9 21h11" stroke="var(--acc)" stroke-width="2.4" stroke-linecap="round" /><circle cx="23" cy="21" r="2.4" fill="#34d399" /></svg>
)

function SwToast({ t }: { t: any }) {
  const sw = useRegisterSW({ onRegisteredSW: () => {} })
  const [needRefresh, setNeedRefresh] = sw.needRefresh
  const [offlineReady, setOfflineReady] = sw.offlineReady
  if (!needRefresh && !offlineReady) return null
  return (
    <div class="update" role="alert">
      <span>{needRefresh ? t.newVersion : t.offlineReady}</span>
      {needRefresh && <button class="btn on" onClick={() => sw.updateServiceWorker(true)}>{t.reload}</button>}
      <button class="btn" onClick={() => { setNeedRefresh(false); setOfflineReady(false) }}>{t.dismiss}</button>
    </div>
  )
}

export function App() {
  const u = useUser()
  const L = u.settings.lang
  const t = dict(L), s = ui(L)
  const hash = useHash()
  const [msg, setMsg] = useState('')
  const [pal, setPal] = useState(false)
  const [ready, setReady] = useState(false) // corps des fiches (chunk séparé) chargés
  const [searched, setSearched] = useState(false) // l'index de recherche n'est construit qu'à la première ouverture
  const [swOn, setSwOn] = useState(false) // service worker enregistré après le chargement initial
  useEffect(() => { const id = setTimeout(() => setSwOn(true), 4000); return () => clearTimeout(id) }, [])

  const fiches = useMemo(() => fichesFor(L), [L])
  const mineAsFiches: Fiche[] = useMemo(() => u.mine.map(mineToFiche), [u.mine])
  const engine = useMemo(() => (!searched || !ready ? null : buildEngine({ fiches: fiches.concat(u.settings.notesOn ? mineAsFiches : []), tcodes: DATA.tcodes, objets: DATA.objets, tables: DATA.tables, parametres: DATA.parametres })), [searched, ready, fiches, mineAsFiches, u.settings.notesOn])
  const byId = useMemo(() => new Map(fiches.concat(mineAsFiches).map((f) => [f.id, f])), [fiches, mineAsFiches])
  const mode = u.settings.mode
  const theme = u.settings.theme

  useEffect(() => {
    const r = document.documentElement
    r.dataset.mode = modeAttr(mode)
    if (theme === 'auto') delete r.dataset.theme; else r.dataset.theme = theme
    r.lang = L
    r.style.fontSize = (16 * u.settings.textSize) / 100 + 'px'
  }, [mode, theme, L, u.settings.textSize])
  useEffect(() => {
    let tm: any
    setToast((m) => { setMsg(m); clearTimeout(tm); tm = setTimeout(() => setMsg(''), 1600) })
    bindPalette(setPal)
    const onKey = (e: KeyboardEvent) => {
      const el = document.activeElement as HTMLElement | null
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPal((p) => !p) }
      else if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && !(el && (/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) || el.isContentEditable))) { e.preventDefault(); setPal(true) }
      else if (e.key === 'Escape') setPal(false)
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [])
  useEffect(() => { setPal(false); scrollTo(0, 0) }, [hash])
  useEffect(() => { if (pal) setSearched(true) }, [pal])
  useEffect(() => { document.body.style.overflow = pal ? 'hidden' : '' }, [pal])

  const route = hash.startsWith('/') ? hash : '/home'
  const [, seg, arg] = route.split('/')
  useEffect(() => { // à la demande (fiche, recherche) ou, sinon, dès que le navigateur est au repos
    const load = () => bodiesReady().then(() => setReady(true))
    if (pal || seg === 'f') { load(); return }
    const id = setTimeout(load, 12000) // préchargement tardif : n'entre pas dans la mesure de chargement
    return () => clearTimeout(id)
  }, [pal, seg])
  const current = seg === 'f' ? (arg?.startsWith('my-') ? 'mine' : 'library') : seg === 'lib' ? 'library' : seg === 'settings' ? '' : seg === 'home' ? 'home' : ['codes', 'saved', 'mine'].includes(seg) ? seg : ['trees', 'checklists', 'tools', 'quiz', 'equiv', 'sod', 'lexicon'].includes(seg) ? 'home' : ''
  const inMode = useMemo(() => (m: Mode) => fiches.filter((f) => f.modes.includes(m)), [fiches])
  const setMode = (m: Mode) => { update((d) => { d.settings.mode = m }); if (seg === 'lib' && arg) go('/lib') }
  const cycleTheme = () => { const n = NEXT_THEME[theme]; update((d) => { d.settings.theme = n }); toast(s.themeToast(n)) }
  const counts: Record<string, number> = { saved: u.fav.length, mine: u.mine.length }

  let view
  if (seg === 'f') view = <FicheView id={arg} byId={byId} />
  else if (seg === 'lib') view = <Library fiches={fiches} arg={arg} />
  else if (seg === 'codes') view = <Codes />
  else if (seg === 'trees') view = <Trees arg={arg} />
  else if (seg === 'checklists') view = <Checklists arg={arg} />
  else if (seg === 'quiz') view = <Quiz />
  else if (seg === 'equiv') view = <Equiv />
  else if (seg === 'sod') view = <Sod />
  else if (seg === 'lexicon') view = <Lexique />
  else if (seg === 'tools') view = <Tools />
  else if (seg === 'saved') view = <Saved byId={byId} />
  else if (seg === 'mine') view = <MineView />
  else if (seg === 'settings') view = <SettingsView />
  else view = <Home fiches={fiches} byId={byId} />

  const themeIcon = theme === 'auto' ? 'auto' : theme === 'light' ? 'sun' : 'moon'
  const navLinks = (side: boolean) => NAV.map(([k, href, ic]) => (
    <a key={k} href={'#' + href} aria-current={current === k ? 'page' : undefined}><RIcon n={ic} />{s.nav[k]}{side && counts[k] ? <b>{counts[k]}</b> : null}</a>
  ))
  return (
    <>
      <div class="shell">
        <aside class="side" aria-label="Navigation">
          <a class="logo" href="#/home"><Logo /><div>GRC Pocket<small>{s.logoSub}</small></div></a>
          <div class="modes">
            {MODES.map((m) => <button key={m.id} class="mode" style={'--c:' + MODE_COLOR[m.id]} aria-pressed={mode === m.id} onClick={() => setMode(m.id)}><i></i><span>{s.modes[m.id].n}</span><small>{inMode(m.id).length}</small></button>)}
          </div>
          <button class="launch" onClick={openPalette}><RIcon n="search" /><span>{s.search}</span><kbd>Ctrl K</kbd></button>
          <nav class="snav" aria-label="Sections">{navLinks(true)}</nav>
          <div>
            <div class="sh">{s.domains}</div>
            <nav class="snav" aria-label={s.domains}>
              {domainsFor(mode).map((d) => { const n = inMode(mode).filter((f) => f.domaine === d.id).length; return <a key={d.id} class={n ? '' : 'dim'} href={'#/lib/' + d.id} aria-current={seg === 'lib' && arg === d.id ? 'page' : undefined}><DomIcon name={domIcon(d.id)} />{domLabel(d.id, L)}<b>{n || s.soonLow}</b></a> })}
            </nav>
          </div>
          <div class="sfoot">
            <button class="themebtn" onClick={cycleTheme}><RIcon n={themeIcon} style="width:16px;height:16px" />{s.themeLabel(theme)}</button>
            <p>{s.sideNote}</p>
            <a href="#/settings" style="color:var(--mut)">{s.settings}</a>
          </div>
        </aside>
        <div class="work">
          <header class="mtop">
            <div class="mrow">
              <a class="logo" href="#/home"><Logo />GRC Pocket</a>
              <div style="display:flex;gap:8px">
                <button class="ibtn" onClick={cycleTheme} aria-label={s.themeAria + ' : ' + s.themeLabel(theme)}><RIcon n={themeIcon} /></button>
                <button class="ibtn" onClick={openPalette} aria-label={s.searchAria}><RIcon n="search" /></button>
              </div>
            </div>
            <div class="seg" role="group" aria-label="Mode">
              {MODES.map((m) => <button key={m.id} style={'--c:' + MODE_COLOR[m.id]} aria-pressed={mode === m.id} onClick={() => setMode(m.id)}><i></i>{s.modes[m.id].s}</button>)}
            </div>
          </header>
          <main id="main" key={route} aria-live="polite">{view}</main>
        </div>
      </div>
      <nav class="tabs" aria-label="Sections">{navLinks(false)}</nav>
      {pal && engine && <Palette engine={engine} byId={byId} onClose={() => setPal(false)} />}
      <div id="toast" class={msg ? 'on' : ''} role="status">{msg}</div>
      {swOn && <SwToast t={t} />}
      {!u.settings.ack && (
        <div class="modal" role="dialog" aria-modal="true" aria-labelledby="wt">
          <div class="box">
            <h2 id="wt">{t.welcome}</h2>
            <p><b>{t.warnConf}</b></p>
            <p>{t.warnBody}</p>
            <button class="btn on" onClick={() => update((d) => { d.settings.ack = true })}>{t.iUnderstand}</button>
          </div>
        </div>
      )}
    </>
  )
}
