import { useState } from 'preact/hooks'
import { dict } from '../i18n'
import { update, useUser } from '../store'
import type { Fiche } from '../types'
import { go } from '../lib/util'
import { FicheItem } from './Parts'
import { mineToFiche } from '../data'

export function Saved({ byId }: { byId: Map<string, Fiche> }) {
  const u = useUser(), t = dict(u.settings.lang)
  const pick = (ids: string[]) => ids.map((i) => byId.get(i)).filter(Boolean) as Fiche[]
  const pins = pick(u.fav), notes = u.settings.notesOn ? pick(Object.keys(u.notes)) : [], hist = pick(u.history)
  const L = (arr: Fiche[], empty: string) => <div class="list">{arr.map((f) => <FicheItem key={f.id} f={f} />)}{!arr.length && <p class="small">{empty}</p>}</div>
  return <><h1>{t.saved}</h1><h2>{t.savedPins}</h2>{L(pins, t.pinHint)}{u.settings.notesOn && <><h2>{t.savedNotes}</h2>{L(notes, t.none)}</>}<h2>{t.history}</h2>{L(hist, t.none)}</>
}

export function MineView() {
  const u = useUser(), t = dict(u.settings.lang)
  const [f, setF] = useState({ t: '', s: '', k: '', b: '' })
  if (!u.settings.notesOn) return <><h1>{t.mine}</h1><p class="lede">{t.notesOff}</p><a class="btn" href="#/settings">{t.settings}</a></>
  const set = (k: keyof typeof f) => (e: Event) => setF({ ...f, [k]: (e.target as HTMLInputElement).value })
  return (
    <>
      <h1>{t.mine}</h1>
      <p class="lede">{t.mineLead}</p>
      <form class="doc" onSubmit={(e) => { e.preventDefault(); const id = 'my-' + Date.now(); update((d) => { d.mine.unshift({ id, t: f.t.trim(), s: f.s.trim(), k: f.k.trim(), b: f.b.trim() }) }); setF({ t: '', s: '', k: '', b: '' }); go('/f/' + id) }}>
        <label for="mt">{t.title}</label><input id="mt" class="in" required value={f.t} onInput={set('t')} />
        <label for="ms">{t.summary}</label><input id="ms" class="in" value={f.s} onInput={set('s')} />
        <label for="mk">{t.keywords}</label><input id="mk" class="in" value={f.k} onInput={set('k')} />
        <label for="mb">{t.answer}</label><textarea id="mb" required value={f.b} onInput={set('b')} />
        <div class="acts"><button class="btn pri" type="submit">{t.saveEntry}</button></div>
      </form>
      <h2>{t.yourEntries} ({u.mine.length})</h2>
      <div class="list">{u.mine.map((m) => <FicheItem key={m.id} f={mineToFiche(m)} />)}{!u.mine.length && <p class="small">{t.none}</p>}</div>
    </>
  )
}
