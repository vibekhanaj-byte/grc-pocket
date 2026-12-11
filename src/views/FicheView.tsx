import { useEffect, useRef, useState } from 'preact/hooks'
import { domLabel } from '../data'
import { update, useUser } from '../store'
import type { Fiche } from '../types'
import { copyText, go, toast } from '../lib/util'
import { ui } from '../ui'
import { Code, usefulCodes, ConfPill } from './Parts'
import { RIcon } from './Icon'

export function FicheView({ id, byId }: { id?: string; byId: Map<string, Fiche> }) {
  const u = useUser(), L = u.settings.lang, s = ui(L)
  const f = id ? byId.get(id) : undefined
  const body = useRef<HTMLDivElement>(null)
  const [sure, setSure] = useState(false)
  useEffect(() => { if (f) update((d) => { d.history = [f.id, ...d.history.filter((x) => x !== f.id)].slice(0, 20) }) }, [f?.id])
  useEffect(() => {
    body.current?.querySelectorAll<HTMLButtonElement>('[data-copy-tpl]').forEach((b) => (b.textContent = s.copyEtc === 'Copié' ? 'Copier' : 'Copy'))
  }, [f?.id, L])
  if (!f) return <><a class="crumb" href="#/lib">‹ {s.back}</a><p>{s.notFound}</p></>

  const pinned = u.fav.includes(f.id)
  const copy = (t: string) => copyText(t, s.copyEtc, s.copyBlocked)
  const onBody = (e: MouseEvent) => {
    const el = e.target as HTMLElement
    const cb = el.closest('[data-copy-tpl]')
    if (cb) { copy(cb.previousElementSibling!.textContent ?? ''); return }
    const c = el.closest('code')
    if (c) copy(c.textContent ?? '')
  }
  const related = f.liens_internes.map((x) => byId.get(x)).filter(Boolean) as Fiche[]
  const sib = f.own ? [] : [...byId.values()].filter((x) => x.domaine === f.domaine && !x.own && x.id !== f.id && x.modes.some((m) => f.modes.includes(m))).sort((a, b) => a.titre.localeCompare(b.titre, L))
  const all = f.own ? [] : [...byId.values()].filter((x) => x.domaine === f.domaine && !x.own && x.modes.some((m) => f.modes.includes(m))).sort((a, b) => a.titre.localeCompare(b.titre, L))
  const at = all.findIndex((x) => x.id === f.id)
  const prev = at > 0 ? all[at - 1] : undefined, next = at >= 0 && at < all.length - 1 ? all[at + 1] : undefined
  const codes = usefulCodes(f).slice(0, 12)
  const copyAll = () => copy(f.own ? f.raw! : body.current?.innerText ?? f.text)
  const togglePin = () => { update((d) => { d.fav = pinned ? d.fav.filter((x) => x !== f.id) : [f.id, ...d.fav] }); toast(pinned ? s.pinOff : s.pinOn) }
  return (
    <div class="entry">
      <article>
        <div class="crumb" style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">{f.own ? <a href="#/mine">{s.nav.mine}</a> : <a href={'#/lib/' + f.domaine}>{domLabel(f.domaine, L)}</a>}{!f.own && <ConfPill c={f.confiance} type={f.type} />}</div>
        <div class="ph" style="margin-bottom:0"><h1>{f.titre}</h1>{f.resume && <p>{f.resume}</p>}</div>
        {codes.length > 0 && <div class="codes">{codes.map((c) => <Code key={c} c={c} />)}</div>}
        <div class="acts" style="margin-bottom:18px">
          <button class={'btn' + (pinned ? ' on' : '')} aria-pressed={pinned} onClick={togglePin}><RIcon n="pin" />{pinned ? s.pinned : s.pin}</button>
          <button class="btn" onClick={copyAll}><RIcon n="copy" />{s.copyText}</button>
                    {f.own && <button class="btn danger" onClick={() => { if (sure) { update((d) => { d.mine = d.mine.filter((m) => m.id !== f.id) }); go('/mine') } else setSure(true) }}>{sure ? s.delSure : s.del}</button>}
        </div>
                {f.own ? <div class="doc"><div class="tpl">{f.raw}</div></div>
          : <div class="doc" ref={body} onClick={onBody} dangerouslySetInnerHTML={{ __html: f.html || '<p class="small">Chargement…</p>' }} />}
        {(prev || next) && (
          <div class="pn">
            {prev ? <a href={'#/f/' + prev.id}><small>‹ {s.prev}</small><b>{prev.titre}</b></a> : <span />}
            {next ? <a class="r" href={'#/f/' + next.id}><small>{s.next} ›</small><b>{next.titre}</b></a> : <span />}
          </div>
        )}
        {f.sources.length > 0 && <section class="sec"><h2>{s.sources}</h2><ul class="src">{f.sources.map((x) => <li key={x}><a href={x} target="_blank" rel="noopener noreferrer">{x.replace(/^https?:\/\//, '')}</a></li>)}</ul></section>}
        <p class="small foot">
          {f.releases.length > 0 && <>{f.releases.join(', ')} · </>}
          {f.last_reviewed && <>{f.last_reviewed} · </>}
          {s.disclaimer}
        </p>
      </article>
      <aside class="rail">
        {u.settings.notesOn && (
          <div class="card"><h3>{s.myNote}</h3>
            <textarea id="nt" aria-label={s.myNote} placeholder={s.notePh} value={u.notes[f.id] ?? ''} onInput={(e) => { const v = (e.target as HTMLTextAreaElement).value; update((d) => { if (v.trim()) d.notes[f.id] = v; else delete d.notes[f.id] }) }} />
            <p class="small">{s.noteSaved}</p>
          </div>
        )}
        {related.length > 0 && <div class="card"><h3>{s.related}</h3><ul class="dl">{related.map((r) => <li key={r.id}><a href={'#/f/' + r.id}>{r.titre}</a></li>)}</ul></div>}
        {sib.length > 0 && <div class="card"><h3>{s.sameDomain}</h3><ul class="dl">{sib.slice(0, 5).map((r) => <li key={r.id}><a href={'#/f/' + r.id}>{r.titre}</a></li>)}</ul></div>}
      </aside>
    </div>
  )
}
