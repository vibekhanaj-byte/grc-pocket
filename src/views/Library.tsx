import { useState } from 'preact/hooks'
import { domLabel, domainsFor } from '../data'
import { dict } from '../i18n'
import { useUser } from '../store'
import type { Fiche } from '../types'
import { FicheItem } from './Parts'
import { Empty } from './Empty'

const RANK: Record<string, number> = { debutant: 0, intermediaire: 1, avance: 2 }
export function Library({ fiches, arg }: { fiches: Fiche[]; arg?: string }) {
  const u = useUser(), L = u.settings.lang, t = dict(L), mode = u.settings.mode
  const [lvl, setLvl] = useState('all')
  const [vo, setVo] = useState(false)
  const [sort, setSort] = useState<'relevance' | 'az' | 'level'>('relevance')
  const inMode = fiches.filter((f) => f.modes.includes(mode))
  const doms = domainsFor(mode).filter((d) => inMode.some((f) => f.domaine === d.id))
  const dom = arg ?? 'all'
  let list = inMode.filter((f) => (dom === 'all' || f.domaine === dom) && (lvl === 'all' || f.niveau === lvl) && (!vo || f.verify))
  if (sort === 'az') list = [...list].sort((a, b) => a.titre.localeCompare(b.titre, L))
  if (sort === 'level') list = [...list].sort((a, b) => RANK[a.niveau] - RANK[b.niveau] || a.titre.localeCompare(b.titre, L))
  const reset = () => { setLvl('all'); setVo(false); location.hash = '/lib' }
  return (
    <>
      <h1>{t.library}</h1>
      <div class="chips" role="group" aria-label="Domaine">
        {[{ id: 'all' }, ...doms].map((d) => <a class="chip" key={d.id} href={d.id === 'all' ? '#/lib' : '#/lib/' + d.id} aria-pressed={dom === d.id}>{d.id === 'all' ? t.all : domLabel(d.id, L)}</a>)}
      </div>
      <div class="chips" role="group" aria-label={t.level}>
        {['all', 'debutant', 'intermediaire', 'avance'].map((l) => <button class="chip" key={l} aria-pressed={lvl === l} onClick={() => setLvl(l)}>{l === 'all' ? t.level + ' : ' + t.all : (t as any)['level_' + l]}</button>)}
        <button class="chip" aria-pressed={vo} onClick={() => setVo(!vo)}>{t.onlyVerify}</button>
      </div>
      <div class="chips" role="group" aria-label={t.sort}>
        <span class="chip-label">{t.sort}</span>
        {(['relevance', 'az', 'level'] as const).map((s) => <button class="chip" key={s} aria-pressed={sort === s} onClick={() => setSort(s)}>{(t as any)['sort_' + s]}</button>)}
      </div>
      <div class="list grid">{list.map((f) => <FicheItem key={f.id} f={f} />)}</div>
      {!list.length && <Empty title={t.empty_lib} hint={t.empty_lib_hint}><button class="btn pri" onClick={reset}>{t.resetFilters}</button></Empty>}
    </>
  )
}
