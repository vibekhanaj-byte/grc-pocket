import { useEffect, useMemo, useRef, useState } from 'preact/hooks'
import { domLabel } from '../data'
import { highlight } from '../lib/highlight'
import { copyText, go } from '../lib/util'
import { useUser } from '../store'
import type { Fiche } from '../types'
import type { buildEngine, Hit } from '../search/engine'
import { ui } from '../ui'
import { RIcon } from './Icon'

type Item = { t: 'f'; f: Fiche } | { t: 'c'; code: string; desc: string }
const codeDesc = (h: Hit) => (h.type === 'fiche' ? '' : h.type === 'tcode' ? h.row.desc : h.type === 'objet' ? h.row.area + (h.row.desc ? ' · ' + h.row.desc : '') : h.row.desc)

export function Palette({ engine, byId, onClose }: { engine: ReturnType<typeof buildEngine>; byId: Map<string, Fiche>; onClose: () => void }) {
  const u = useUser(), L = u.settings.lang, s = ui(L), mode = u.settings.mode
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const input = useRef<HTMLInputElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const prevFocus = useRef<Element | null>(document.activeElement)

  const { items, terms } = useMemo(() => {
    const v = q.trim()
    if (!v) {
      let r = u.history.map((id) => byId.get(id)).filter(Boolean).slice(0, 6) as Fiche[]
      if (!r.length) r = [...byId.values()].filter((f) => f.modes.includes(mode) && !f.own).slice(0, 6)
      return { items: r.map((f): Item => ({ t: 'f', f })), terms: [] as string[] }
    }
    const { exact, hits, terms } = engine.search(v, { mode: 'all', limit: 40 })
    const codes: Item[] = [...exact, ...hits.filter((h) => h.type !== 'fiche')].slice(0, 8).map((h) => ({ t: 'c', code: h.id, desc: codeDesc(h) }))
    const fiches: Item[] = hits.filter((h): h is Extract<Hit, { type: 'fiche' }> => h.type === 'fiche').slice(0, 12).map((h) => ({ t: 'f', f: h.fiche }))
    // an exact code match comes first, otherwise fiches first
    return { items: exact.length ? [...codes, ...fiches] : [...fiches, ...codes], terms }
  }, [q, engine, byId, mode, u.history])

  useEffect(() => { input.current?.focus(); return () => { (prevFocus.current as HTMLElement | null)?.focus?.() } }, [])
  useEffect(() => { setSel(0) }, [q])
  useEffect(() => { list.current?.querySelector('[aria-selected=true]')?.scrollIntoView({ block: 'nearest' }) }, [sel, items])

  const choose = (it: Item | undefined) => {
    if (!it) return
    if (it.t === 'f') { go('/f/' + it.f.id); onClose() } else copyText(it.code, s.copyEtc, s.copyBlocked)
  }
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSel((i) => Math.min(i + 1, items.length - 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setSel((i) => Math.max(i - 1, 0)) }
    else if (e.key === 'Enter') { e.preventDefault(); choose(items[sel]) }
    else if (e.key === 'Escape') { e.preventDefault(); onClose() }
    else if (e.key === 'Tab') { e.preventDefault(); input.current?.focus() }
  }
  return (
    <div class="pal" role="dialog" aria-modal="true" aria-label={s.palLabel} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }} onKeyDown={onKey}>
      <div class="pbox">
        <div class="pin">
          <RIcon n="search" />
          <input ref={input} type="search" value={q} onInput={(e) => setQ((e.target as HTMLInputElement).value)} placeholder={s.palPh} autocomplete="off" autocapitalize="off" spellcheck={false} aria-label={s.search} aria-activedescendant={items.length ? 'pr-' + sel : undefined} />
          <kbd>{s.palEsc}</kbd>
        </div>
        <div class="pres" id="pres" role="listbox" ref={list}>
          {items.map((it, i) => it.t === 'f' ? (
            <a key={'f' + it.f.id} id={'pr-' + i} class="pr" role="option" aria-selected={i === sel} href={'#/f/' + it.f.id} onMouseMove={() => setSel(i)} onClick={() => onClose()}>
              <span class="k">{s.fiche}</span>
              <span><b>{highlight(it.f.titre, terms)}</b><small>{it.f.own ? s.nav.mine : domLabel(it.f.domaine, L)} · {it.f.resume}</small></span>
              <span />
            </a>
          ) : (
            <div key={'c' + it.code + i} id={'pr-' + i} class="pr" role="option" aria-selected={i === sel} onMouseMove={() => setSel(i)} onClick={() => choose(it)}>
              <span class="k">{s.code}</span>
              <span><b>{highlight(it.code, terms)}</b><small>{it.desc}</small></span>
              <RIcon n="copy" style="width:16px;height:16px;color:var(--mut)" />
            </div>
          ))}
          {!items.length && <p class="pempty">{s.palEmpty(q)}</p>}
        </div>
        <div class="pfoot"><span><kbd>↑</kbd> <kbd>↓</kbd> {s.palNav}</span><span><kbd>Entrée</kbd> {s.palOpen}</span><span>{s.palAll}</span></div>
      </div>
    </div>
  )
}
