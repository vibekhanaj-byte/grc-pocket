import { useState } from 'preact/hooks'
import { domLabel, domainsFor } from '../data'
import { useUser } from '../store'
import { ui } from '../ui'
import type { Fiche } from '../types'
import { Row } from './Parts'

export function Library({ fiches, arg }: { fiches: Fiche[]; arg?: string }) {
  const u = useUser(), L = u.settings.lang, s = ui(L), mode = u.settings.mode
  const [lvl, setLvl] = useState('all')
  const [cf, setCf] = useState('all')
  const inMode = fiches.filter((f) => f.modes.includes(mode))
  const doms = domainsFor(mode)
  const dom = arg ?? 'all'
  const list = inMode.filter((f) => (dom === 'all' || f.domaine === dom) && (lvl === 'all' || f.niveau === lvl) && (cf === 'all' || f.confiance === cf)).sort((a, b) => a.titre.localeCompare(b.titre, L))
  return (
    <>
      <div class="ph">
        <span class="crumb">{s.modes[mode].n}</span>
        <h1>{s.library}</h1>
        <p>{s.nCards(list.length)}{dom !== 'all' ? ' · ' + domLabel(dom, L) : ''}</p>
      </div>
      <div class="chips" role="group" aria-label={s.domains}>
        {[{ id: 'all' }, ...doms].map((d) => <a class="chip" key={d.id} href={d.id === 'all' ? '#/lib' : '#/lib/' + d.id} aria-pressed={dom === d.id}>{d.id === 'all' ? s.all : domLabel(d.id, L)}</a>)}
      </div>
      <div class="chips" role="group" aria-label={s.level}>
        {['all', 'debutant', 'intermediaire', 'avance'].map((l) => <button class="chip" key={l} aria-pressed={lvl === l} onClick={() => setLvl(l)}>{l === 'all' ? s.level + ' : ' + s.all.toLowerCase() : s.levels[l]}</button>)}
        </div>
      <div class="chips" role="group" aria-label={s.confLabel}>
        {['all', 'lue', 'recherche', 'a-verifier'].map((c) => <button class="chip" key={c} aria-pressed={cf === c} onClick={() => setCf(c)}>{c === 'all' ? s.confLabel + ' : ' + s.all.toLowerCase() : s.conf[c]}</button>)}
      </div>
      <div class="rowlist">{list.map((f) => <Row key={f.id} f={f} />)}</div>
      {!list.length && <p class="pempty">{s.libEmpty}</p>}
    </>
  )
}
