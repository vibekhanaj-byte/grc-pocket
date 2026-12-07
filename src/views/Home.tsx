import { DOMAINS, domLabel } from '../data'
import { dict } from '../i18n'
import { useUser } from '../store'
import type { Fiche } from '../types'
import { FicheItem } from './Parts'

export function Home({ fiches, byId }: { fiches: Fiche[]; byId: Map<string, Fiche> }) {
  const u = useUser(), L = u.settings.lang, t = dict(L), mode = u.settings.mode
  const inMode = fiches.filter((f) => f.modes.includes(mode))
  const doms = [...new Set(inMode.map((f) => f.domaine))].sort((a, b) => Object.keys(DOMAINS).indexOf(a) - Object.keys(DOMAINS).indexOf(b))
  const pins = u.fav.map((id) => byId.get(id)).filter(Boolean).slice(0, 5) as Fiche[]
  const recent = u.history.map((id) => byId.get(id)).filter(Boolean).slice(0, 5) as Fiche[]
  return (
    <>
      <h1>{(t as any)['modeLong_' + mode]}</h1>
      <p class="lede">{t.whatSolving}</p>
      <div class="legend">
        {doms.map((d) => (
          <a class="cat" key={d} href={'#/lib/' + d}>
            <b>{domLabel(d, L)}</b>
            <small>{inMode.filter((f) => f.domaine === d).length}</small>
          </a>
        ))}
        <a class="cat alt" href="#/codes"><b>{t.codes}</b><small>{t.tapCopy}</small></a>
      </div>
      {mode === 'roles' && (
        <div class="tri"><b>{t.triageTitle}</b><ol>{t.triage.map((x, i) => <li key={i} dangerouslySetInnerHTML={{ __html: x }} />)}</ol></div>
      )}
      {pins.length > 0 && <><h2>{t.pinned}</h2><div class="list">{pins.map((f) => <FicheItem key={f.id} f={f} />)}</div></>}
      {recent.length > 0 && <><h2>{t.recent}</h2><div class="list">{recent.map((f) => <FicheItem key={f.id} f={f} />)}</div></>}
      <p class="small foot">{t.disclaimer}</p>
    </>
  )
}
