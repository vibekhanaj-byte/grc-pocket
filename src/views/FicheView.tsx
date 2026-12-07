import { useEffect, useRef, useState } from 'preact/hooks'
import { domLabel } from '../data'
import { dict } from '../i18n'
import { update, useUser } from '../store'
import type { Fiche } from '../types'
import { copyText, go } from '../lib/util'
import { FicheItem, VerifyBadge, Code } from './Parts'

export function FicheView({ id, byId }: { id?: string; byId: Map<string, Fiche> }) {
  const u = useUser(), L = u.settings.lang, t = dict(L)
  const f = id ? byId.get(id) : undefined
  const body = useRef<HTMLDivElement>(null)
  const [sure, setSure] = useState(false)
  useEffect(() => { if (f) update((d) => { d.history = [f.id, ...d.history.filter((x) => x !== f.id)].slice(0, 20) }) }, [f?.id])
  useEffect(() => { body.current?.querySelectorAll<HTMLButtonElement>('[data-copy-tpl]').forEach((b) => (b.textContent = t.copy)) }, [f?.id, L])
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
  const copyAll = () => copyText(f.own ? f.raw! : body.current?.innerText ?? f.text, t.copied, t.copyBlocked)
  return (
    <>
      <button class="back" onClick={() => (history.length > 1 ? history.back() : go('/lib'))}>{t.back}</button>
      <p class="small crumb">{f.own ? t.myEntry : domLabel(f.domaine, L)} {f.verify && <VerifyBadge />}</p>
      <h1>{f.titre}</h1>
      {f.resume && <p class="lede">{f.resume}</p>}
      <div class="acts">
        <button class={'btn' + (pinned ? ' pri' : '')} aria-pressed={pinned} onClick={() => update((d) => { d.fav = pinned ? d.fav.filter((x) => x !== f.id) : [f.id, ...d.fav] })}>{pinned ? t.pinnedBtn : t.pin}</button>
        <button class="btn" onClick={copyAll}>{t.copySteps}</button>
        {f.own && <button class="btn" onClick={() => { if (sure) { update((d) => { d.mine = d.mine.filter((m) => m.id !== f.id) }); go('/mine') } else setSure(true) }}>{sure ? t.tapAgain : t.delete}</button>}
      </div>
      {f.verify && <div class="warn small">{t.verifyHelp}</div>}
      {f.own ? <div class="doc"><div class="tplw"><div class="tpl">{f.raw}</div></div></div>
        : <div class="doc" ref={body} onClick={onBody} dangerouslySetInnerHTML={{ __html: f.html }} />}
      {(f.tcodes.length > 0 || f.objets.length > 0 || f.tables.length > 0) && (
        <p class="codes">{[...f.tcodes, ...f.objets, ...f.tables].map((c) => <Code key={c} c={c} />)}</p>
      )}
      {related.length > 0 && <><h2>{t.related}</h2><div class="list">{related.map((r) => <FicheItem key={r.id} f={r} />)}</div></>}
      {u.settings.notesOn && (
        <>
          <label for="nt">{t.myNote}</label>
          <textarea id="nt" placeholder={t.notePh} value={u.notes[f.id] ?? ''} onInput={(e) => { const v = (e.target as HTMLTextAreaElement).value; update((d) => { if (v.trim()) d.notes[f.id] = v; else delete d.notes[f.id] }) }} />
          <p class="small">{t.noteSaved}</p>
        </>
      )}
      <p class="small foot">
        {f.releases.length > 0 && <>{t.releases}: {f.releases.join(', ')} · </>}
        {f.last_reviewed && <>{t.reviewed} {f.last_reviewed} · </>}
        {t.disclaimer}
      </p>
    </>
  )
}
