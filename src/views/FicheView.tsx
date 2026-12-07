import { useEffect, useRef, useState } from 'preact/hooks'
import { domLabel } from '../data'
import { dict } from '../i18n'
import { ICONS } from '../icons'
import { update, useUser } from '../store'
import type { Fiche } from '../types'
import { copyText, go } from '../lib/util'
import { FicheItem, VerifyBadge, LevelPill, Code } from './Parts'
import { Icon } from './Icon'

export function FicheView({ id, byId }: { id?: string; byId: Map<string, Fiche> }) {
  const u = useUser(), L = u.settings.lang, t = dict(L)
  const f = id ? byId.get(id) : undefined
  const body = useRef<HTMLDivElement>(null)
  const [sure, setSure] = useState(false)
  const [active, setActive] = useState('')
  useEffect(() => { if (f) update((d) => { d.history = [f.id, ...d.history.filter((x) => x !== f.id)].slice(0, 20) }) }, [f?.id])
  useEffect(() => {
    const el = body.current; if (!el) return
    el.querySelectorAll<HTMLButtonElement>('[data-copy-tpl]').forEach((b) => (b.textContent = t.copy))
    el.querySelectorAll<SVGElement>('svg[data-i]').forEach((s) => { s.innerHTML = `<path d="${ICONS[s.dataset.i === 's4' ? 'swap' : s.dataset.i!] ?? ''}"/>` })
    const hs = [...el.querySelectorAll<HTMLElement>('h2[id]')]
    if (!hs.length || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver((es) => { const v = es.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]; if (v) setActive(v.target.id) }, { rootMargin: '-120px 0px -65% 0px' })
    hs.forEach((h) => io.observe(h)); return () => io.disconnect()
  }, [f?.id, L])
  if (!f) return <><button class="back" onClick={() => go('/lib')}>{t.back}</button><p>{t.nothing}</p></>

  const pinned = u.fav.includes(f.id)
  const onBody = (e: MouseEvent) => {
    const el = e.target as HTMLElement
    const cb = el.closest('[data-copy-tpl]')
    if (cb) { copyText(cb.previousElementSibling!.textContent ?? '', t.copied, t.copyBlocked); return }
    const c = el.closest('code')
    if (c && !c.hasAttribute('data-nocopy')) copyText(c.textContent ?? '', t.copied, t.copyBlocked)
  }
  const related = f.liens_internes.map((x) => byId.get(x)).filter(Boolean) as Fiche[]
  const sib = f.own ? [] : [...byId.values()].filter((x) => x.domaine === f.domaine && !x.own && x.modes.some((m) => f.modes.includes(m))).sort((a, b) => a.titre.localeCompare(b.titre, L))
  const at = sib.findIndex((x) => x.id === f.id)
  const prev = at > 0 ? sib[at - 1] : undefined, next = at >= 0 && at < sib.length - 1 ? sib[at + 1] : undefined
  const secs = f.sections ?? []
  const copyAll = () => copyText(f.own ? f.raw! : body.current?.innerText ?? f.text, t.copied, t.copyBlocked)
  const toSec = (sid: string) => { document.getElementById(sid)?.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); setActive(sid) }
  const codes = [...f.tcodes, ...f.objets, ...f.tables]
  const index = secs.length >= 3 && (
    <>{secs.map((s) => <button key={s.id} class={'sec' + (active === s.id ? ' on' : '')} onClick={() => toSec(s.id)}>{s.title}</button>)}</>
  )
  return (
    <div class="fgrid">
      <article>
        <button class="back" onClick={() => (history.length > 1 ? history.back() : go('/lib'))}>{t.back}</button>
        <div class="meta big">
          <em>{f.own ? t.myEntry : domLabel(f.domaine, L)}</em>
          {!f.own && <LevelPill n={f.niveau} />}
          {f.verify && <VerifyBadge />}
        </div>
        <h1>{f.titre}</h1>
        {f.resume && <p class="lede">{f.resume}</p>}
        {codes.length > 0 && (
          <div class="codebar"><span>{t.codesInCard}</span><div class="codes">{codes.map((c) => <Code key={c} c={c} />)}</div></div>
        )}
        {index && <nav class="secbar" aria-label={t.onThisPage}>{index}</nav>}
        <div class="acts">
          <button class={'btn' + (pinned ? ' pri' : '')} aria-pressed={pinned} onClick={() => update((d) => { d.fav = pinned ? d.fav.filter((x) => x !== f.id) : [f.id, ...d.fav] })}>{pinned ? t.pinnedBtn : t.pin}</button>
          <button class="btn" onClick={copyAll}>{t.copySteps}</button>
          {f.own && <button class="btn" onClick={() => { if (sure) { update((d) => { d.mine = d.mine.filter((m) => m.id !== f.id) }); go('/mine') } else setSure(true) }}>{sure ? t.tapAgain : t.delete}</button>}
        </div>
        {f.verify && <div class="callout pitfall plain"><div class="ch"><Icon d={ICONS.pitfall} size={18} />{t.tobeverified}</div><p>{t.verifyHelp}</p></div>}
        {f.own ? <div class="doc"><div class="tplw"><div class="tpl">{f.raw}</div></div></div>
          : <div class="doc" ref={body} onClick={onBody} dangerouslySetInnerHTML={{ __html: f.html }} />}
        {(prev || next) && (
          <div class="pn">
            {prev ? <a href={'#/f/' + prev.id}><small>‹ {t.prev}</small><b>{prev.titre}</b></a> : <span />}
            {next ? <a class="r" href={'#/f/' + next.id}><small>{t.next} ›</small><b>{next.titre}</b></a> : <span />}
          </div>
        )}
        {u.settings.notesOn && (
          <>
            <label for="nt">{t.myNote}</label>
            <textarea id="nt" placeholder={t.notePh} value={u.notes[f.id] ?? ''} onInput={(e) => { const v = (e.target as HTMLTextAreaElement).value; update((d) => { if (v.trim()) d.notes[f.id] = v; else delete d.notes[f.id] }) }} />
            <p class="small">{t.noteSaved}</p>
          </>
        )}
        {f.sources.length > 0 && <><h2>{t.sources}</h2><ul class="src">{f.sources.map((s) => <li key={s}><a href={s} target="_blank" rel="noopener noreferrer">{s.replace(/^https?:\/\//, '')}</a></li>)}</ul></>}
        <p class="small foot">
          {f.releases.length > 0 && <>{t.releases} : {f.releases.join(', ')} · </>}
          {f.last_reviewed && <>{t.reviewed} {f.last_reviewed} · </>}
          {t.disclaimer}
        </p>
      </article>
      <aside class="rail">
        {secs.length >= 3 && <div class="rail-box"><h3>{t.onThisPage}</h3><nav class="sidx">{index}</nav></div>}
        {related.length > 0 && <div class="rail-box"><h3>{t.related}</h3><div class="list">{related.map((r) => <FicheItem key={r.id} f={r} />)}</div></div>}
      </aside>
    </div>
  )
}
