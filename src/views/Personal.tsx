import { useState } from 'preact/hooks'
import { update, useUser } from '../store'
import type { Fiche } from '../types'
import { go } from '../lib/util'
import { ui } from '../ui'
import { dict } from '../i18n'
import { Row } from './Parts'
import { mineToFiche } from '../data'

export function Saved({ byId }: { byId: Map<string, Fiche> }) {
  const u = useUser(), s = ui(u.settings.lang)
  const pick = (ids: string[]) => ids.map((i) => byId.get(i)).filter(Boolean) as Fiche[]
  const pins = pick(u.fav), notes = u.settings.notesOn ? pick(Object.keys(u.notes)) : []
  return (
    <>
      <div class="ph"><h1>{s.savedT}</h1><p>{s.savedSub}</p></div>
      <div class="rowlist">{pins.map((f) => <Row key={f.id} f={f} />)}{!pins.length && <p class="small">{s.savedHint}</p>}</div>
      <section class="sec"><h2>{s.annotated}</h2><div class="rowlist">{notes.map((f) => <Row key={f.id} f={f} />)}{!notes.length && <p class="small">{s.annotatedHint}</p>}</div></section>
    </>
  )
}

export function MineView() {
  const u = useUser(), s = ui(u.settings.lang), t = dict(u.settings.lang)
  const [f, setF] = useState({ t: '', s: '', k: '', b: '' })
  if (!u.settings.notesOn) return <><div class="ph"><h1>{s.mineT}</h1><p>{t.notesOff}</p></div><a class="btn" href="#/settings">{s.settings}</a></>
  const set = (k: keyof typeof f) => (e: Event) => setF({ ...f, [k]: (e.target as HTMLInputElement).value })
  return (
    <>
      <div class="ph"><h1>{s.mineT}</h1><p>{s.mineSub}</p></div>
      <div class="warn">{s.mineWarn}</div>
      <form class="doc" onSubmit={(e) => { e.preventDefault(); const id = 'my-' + Date.now(); update((d) => { d.mine.unshift({ id, t: f.t.trim(), s: f.s.trim(), k: f.k.trim(), b: f.b.trim() }) }); setF({ t: '', s: '', k: '', b: '' }); go('/f/' + id) }}>
        <label for="mt">{t.title}</label><input id="mt" class="in" required value={f.t} onInput={set('t')} />
        <label for="ms">{t.summary}</label><input id="ms" class="in" value={f.s} onInput={set('s')} />
        <label for="mk">{t.keywords}</label><input id="mk" class="in" value={f.k} onInput={set('k')} />
        <label for="mb">{t.answer}</label><textarea id="mb" required value={f.b} onInput={set('b')} />
        <div class="acts"><button class="btn on" type="submit">{t.saveEntry}</button></div>
      </form>
      <section class="sec"><h2>{t.yourEntries} ({u.mine.length})</h2><div class="rowlist">{u.mine.map((m) => <Row key={m.id} f={mineToFiche(m)} />)}{!u.mine.length && <p class="small">{t.none}</p>}</div></section>
      <p class="foot"><a class="btn" href="#/settings">{s.settings}</a></p>
    </>
  )
}
