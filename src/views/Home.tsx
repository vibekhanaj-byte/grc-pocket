import { useEffect, useRef } from 'preact/hooks'
import { DATA, ARBRES, CHECKLISTS, QUIZ, LEXIQUE, domainsFor, domLabel, domDesc } from '../data'
import { useUser } from '../store'
import { TRACE, ui } from '../ui'
import type { Fiche, Mode } from '../types'
import { Row, domIcon } from './Parts'
import { DomIcon, RIcon } from './Icon'
import { openPalette } from '../lib/palette'

function Trace({ mode }: { mode: Mode }) {
  const body = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = body.current; if (!el) return
    el.textContent = ''
    const T = TRACE[mode]; let i = 0; const clock = new Date()
    const add = () => {
      const [o, f, rc] = T[i % T.length]; i++
      clock.setSeconds(clock.getSeconds() + 1 + (i % 3))
      const r = document.createElement('div'); r.className = 'trow'
      const t = document.createElement('span'); t.className = 't'; t.textContent = clock.toTimeString().slice(0, 8)
      const ob = document.createElement('span'); ob.className = 'o'; ob.append(o + ' ')
      const em = document.createElement('em'); em.textContent = f; ob.append(em)
      const c = document.createElement('span'); c.className = 'rc rc' + rc; c.textContent = 'RC ' + rc
      r.append(t, ob, c); el.prepend(r)
      while (el.children.length > 7) el.lastElementChild!.remove()
    }
    for (let k = 0; k < 6; k++) add()
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let iv: any; const st = setTimeout(() => { iv = setInterval(add, 1800) }, 6000) // l'animation démarre après le chargement
    return () => { clearTimeout(st); clearInterval(iv) }
  }, [mode])
  return <div class="tbody" ref={body} />
}

export function Home({ fiches, byId }: { fiches: Fiche[]; byId: Map<string, Fiche> }) {
  const u = useUser(), L = u.settings.lang, s = ui(L), mode = u.settings.mode, M = s.modes[mode]
  const inMode = fiches.filter((f) => f.modes.includes(mode))
  const recent = u.history.map((id) => byId.get(id)).filter(Boolean).slice(0, 4) as Fiche[]
  const codesN = DATA.tcodes.filter((x) => x.modes.includes(mode)).length
  const doms = domainsFor(mode).map((d) => ({ d, list: inMode.filter((f) => f.domaine === d.id).sort((a, b) => a.titre.localeCompare(b.titre, L)) }))
  return (
    <>
      <section class="hero">
        <div>
          <h1>{M.n}</h1>
          <p class="lede">{M.lede}</p>
          <button class="big" onClick={openPalette}><RIcon n="search" /><span>{s.heroSearch}</span><kbd>Ctrl K</kbd></button>
          <div class="stats">
            <div>{inMode.length}<small>{s.stCards}<span class="hide-sm">{s.stCardsMore}</span></small></div>
            <div>{codesN}<small>{s.stCodes}</small></div>
            <div>{u.fav.length}<small>{s.stPins}</small></div>
          </div>
        </div>
        <div class="trace" role="img" aria-label={s.traceAria}>
          <div class="thead"><span><b>STAUTHTRACE</b> · TEST_USER01</span><span class="live"><i></i>{s.traceLive}</span></div>
          <Trace mode={mode} />
          <div class="tfoot"><span><span class="rc rc0">RC 0</span>{s.rc0}</span><span><span class="rc rc4">RC 4</span>{s.rc4}</span><span><span class="rc rc12">RC 12</span>{s.rc12}</span></div>
        </div>
      </section>

      <section class="sec">
        <h2>Outils</h2><p>Arbres de décision, checklists, décodeurs.</p>
        <div class="doms">
          <a class="dom tool" href="#/trees"><span class="dh"><DomIcon name="tree" /><span><b>Arbres de décision</b><small>{ARBRES.filter((a) => a.modes.includes(mode)).length} pour ce mode</small></span></span></a>
          <a class="dom tool" href="#/checklists"><span class="dh"><DomIcon name="checklist" /><span><b>Checklists</b><small>{CHECKLISTS.filter((a) => a.modes.includes(mode)).length} cochables</small></span></span></a>
          <a class="dom tool" href="#/equiv"><span class="dh"><DomIcon name="decode" /><span><b>Équivalences ECC → S/4</b><small>ancien code, nouveau code</small></span></span></a>
          <a class="dom tool" href="#/sod"><span class="dh"><DomIcon name="shieldcheck" /><span><b>Matrice SoD</b><small>fonctions incompatibles</small></span></span></a>
          <a class="dom tool" href="#/quiz"><span class="dh"><DomIcon name="checksquare" /><span><b>Quiz</b><small>{QUIZ.length} questions</small></span></span></a>
          <a class="dom tool" href="#/lexicon"><span class="dh"><DomIcon name="book" /><span><b>Lexique</b><small>{LEXIQUE.length} termes</small></span></span></a>
          <a class="dom tool" href="#/tools"><span class="dh"><DomIcon name="code" /><span><b>Décodeurs</b><small>SU53, trace, ACTVT, UFLAG, HTTP</small></span></span></a>
        </div>
      </section>

      <section class="sec">
        <h2>{s.triage}</h2><p>{s.triageSub}</p>
        <div class="steps">{M.tri.map((t, i) => <div class="step" key={i} dangerouslySetInnerHTML={{ __html: t }} />)}</div>
      </section>

      <section class="sec">
        <h2>{s.domains}</h2><p>{s.domSub}</p>
        <div class="doms">
          {doms.map(({ d, list }) => (
            <div class="dom" key={d.id}>
              <a class="dh" href={'#/lib/' + d.id}>
                <DomIcon name={domIcon(d.id)} />
                <span><b>{domLabel(d.id, L)}</b><small>{domDesc(d.id, L)} · {s.nCards(list.length)}</small></span>
              </a>
              {list.length > 0 ? <ul class="dl">{list.slice(0, 3).map((f) => <li key={f.id}><a href={'#/f/' + f.id}>{f.titre}</a></li>)}</ul> : <p class="soon">{s.soon}</p>}
              {list.length > 3 && <a class="more" href={'#/lib/' + d.id}>{s.seeAll(list.length)}</a>}
            </div>
          ))}
        </div>
      </section>

      {recent.length > 0 && <section class="sec"><h2>{s.recent}</h2><div class="rowlist">{recent.map((f) => <Row key={f.id} f={f} />)}</div></section>}
      <p class="small foot">{s.disclaimer}</p>
    </>
  )
}
