import { useState } from 'preact/hooks'
import { domLabel, DOMAINS } from '../data'
import { dict } from '../i18n'
import { useUser } from '../store'
import type { Fiche } from '../types'
import { FicheItem } from './Parts'

export function Library({ fiches, arg }: { fiches: Fiche[]; arg?: string }) {
  const u = useUser(), L = u.settings.lang, t = dict(L), mode = u.settings.mode
  const [lvl, setLvl] = useState('all')
  const [vo, setVo] = useState(false)
  const inMode = fiches.filter((f) => f.modes.includes(mode))
  const doms = [...new Set(inMode.map((f) => f.domaine))].sort((a, b) => Object.keys(DOMAINS).indexOf(a) - Object.keys(DOMAINS).indexOf(b))
  const dom = arg ?? 'all'
  const list = inMode.filter((f) => (dom === 'all' || f.domaine === dom) && (lvl === 'all' || f.niveau === lvl) && (!vo || f.verify))
  return (
    <>
      <h1>{t.library}</h1>
      <div class="chips" role="group" aria-label="Domain">
        {['all', ...doms].map((d) => <a class="chip" key={d} href={d === 'all' ? '#/lib' : '#/lib/' + d} aria-pressed={dom === d}>{d === 'all' ? t.all : domLabel(d, L)}</a>)}
      </div>
      <div class="chips" role="group" aria-label={t.level}>
        {['all', 'debutant', 'intermediaire', 'avance'].map((l) => <button class="chip" key={l} aria-pressed={lvl === l} onClick={() => setLvl(l)}>{l === 'all' ? t.level + ': ' + t.all : (t as any)['level_' + l]}</button>)}
        <button class="chip" aria-pressed={vo} onClick={() => setVo(!vo)}>{t.onlyVerify}</button>
      </div>
      <div class="list">{list.map((f) => <FicheItem key={f.id} f={f} />)}</div>
      {!list.length && <p class="small">{t.nothing}</p>}
    </>
  )
}
