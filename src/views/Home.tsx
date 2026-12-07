import { DATA, TREE_COUNT, ALL_FICHES, domainsFor, domDesc, domLabel } from '../data'
import { dict } from '../i18n'
import { ICONS } from '../icons'
import { useUser } from '../store'
import type { Fiche } from '../types'
import { FicheItem } from './Parts'
import { Icon } from './Icon'
import { Illustration } from './Illustrations'

const QUICK: [string, string, string, boolean][] = [
  ['qa_su53', 'decode', '/tools/su53', false],
  ['qa_trees', 'tree', '/trees', false],
  ['qa_lists', 'checklist', '/checklists', false],
  ['qa_codes', 'codes', '/codes', true],
  ['qa_quiz', 'quiz', '/quiz', false],
]

export function Home({ fiches, byId }: { fiches: Fiche[]; byId: Map<string, Fiche> }) {
  const u = useUser(), L = u.settings.lang, t = dict(L), mode = u.settings.mode
  const inMode = fiches.filter((f) => f.modes.includes(mode))
  const pins = u.fav.map((id) => byId.get(id)).filter(Boolean).slice(0, 5) as Fiche[]
  const recent = u.history.map((id) => byId.get(id)).filter(Boolean).slice(0, 5) as Fiche[]
  const triage = (t as any)['triage_' + mode] as string[]
  const stats: [number, string][] = [[inMode.length, t.st_cards], [DATA.tcodes.filter((x) => x.modes.includes(mode)).length, t.st_codes], [DATA.objets.length, t.st_objects]]
  if (TREE_COUNT) stats.push([TREE_COUNT, t.st_trees])
  void ALL_FICHES
  return (
    <>
      <section class="hero">
        <Illustration mode={mode} />
        <div class="hero-txt">
          <h1>{(t as any)['modeLong_' + mode]}</h1>
          <p>{(t as any)['hero_' + mode]}</p>
        </div>
      </section>

      <div class="quick">
        {QUICK.map(([k, ic, href, live]) => (
          <a key={k} class={'qa' + (live ? '' : ' soon')} href={'#' + href}>
            <span class="qi"><Icon d={ICONS[ic]} /></span>
            <b>{(t as any)[k]}</b>
            {!live && <small>{t.soon}</small>}
          </a>
        ))}
      </div>

      <div class="stats">{stats.map(([n, l]) => <div key={l}><b>{n}</b><span>{l}</span></div>)}</div>

      <section class="tri" aria-labelledby="tri-t">
        <h2 id="tri-t">{(t as any)['triageTitle_' + mode]}</h2>
        <ol>{triage.map((x, i) => <li key={i} dangerouslySetInnerHTML={{ __html: x }} />)}</ol>
      </section>

      <h2>{t.areas}</h2>
      <div class="legend">
        {domainsFor(mode).map((d) => {
          const cards = inMode.filter((f) => f.domaine === d.id).sort((a, b) => a.titre.localeCompare(b.titre, L))
          return (
            <div class="cat" key={d.id}>
              <a class="cat-h" href={'#/lib/' + d.id}>
                <span class="ci"><Icon d={ICONS[d.icon]} /></span>
                <span class="cn"><b>{domLabel(d.id, L)}</b><small>{domDesc(d.id, L)}</small></span>
              </a>
              {cards.length >= 3 ? <span class="count">{t.cardsN(cards.length)}</span> : <span class="count muted">{t.comingSoon}{cards.length ? ' · ' + t.cardsN(cards.length) : ''}</span>}
              {cards.length > 0 && <ul class="cat-links">{cards.slice(0, 3).map((f) => <li key={f.id}><a href={'#/f/' + f.id}>{f.titre}</a></li>)}</ul>}
            </div>
          )
        })}
      </div>

      {pins.length > 0 && <><h2>{t.pinned}</h2><div class="list">{pins.map((f) => <FicheItem key={f.id} f={f} />)}</div></>}
      {recent.length > 0 && <><h2>{t.recent}</h2><div class="list">{recent.map((f) => <FicheItem key={f.id} f={f} />)}</div></>}
      <p class="small foot">{t.disclaimer}</p>
    </>
  )
}
