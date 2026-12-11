import { useMemo, useState } from 'preact/hooks'
import { EQUIV, SOD, QUIZ, LEXIQUE, ALL_FICHES } from '../data'
import { update, useUser } from '../store'
import { fold } from '../search/engine'
import { Code } from './Parts'

const title = (id: string) => ALL_FICHES.find((f) => f.id === id)?.titre ?? id
const FicheLink = ({ id }: { id: string }) => <a class="chip" href={'#/f/' + id}>{title(id)}</a>

/* ---------- Équivalences ECC → S/4HANA ---------- */
export function Equiv() {
  const [q, setQ] = useState('')
  const f = fold(q.trim())
  const rows = EQUIV.filter((e) => !f || fold(e.old + ' ' + e.new + ' ' + e.note_fr).includes(f))
  return (
    <>
      <div class="ph"><h1>Équivalences ECC → S/4HANA</h1><p>Retrouvez le remplaçant d’un ancien code. {EQUIV.length} équivalences, issues de la Simplification List S/4HANA 2025 (l’élément est cité sur chaque ligne) ; à confirmer sur la liste de votre release.</p></div>
      <div class="filter"><input class="in" type="search" placeholder="Ancien ou nouveau code : XD01, BP, KONV…" aria-label="Filtrer les équivalences" value={q} onInput={(e) => setQ((e.target as HTMLInputElement).value)} /></div>
      <div class="ctable">
        {rows.map((e) => (
          <div class="crow eq" key={e.old + e.new + e.action}>
            <span><Code c={e.old} /> → <Code c={e.new} /></span>
            <span>{e.note_fr}</span>
            <small>{({ table: 'table', object: 'objet', concept: 'concept' } as Record<string, string>)[e.type] ?? 't-code'}{e.source ? ' · ' + e.source.replace('Simplification List S/4HANA ', 'SL ') : ''}{e.verify ? ' · à vérifier' : ''}</small>
          </div>
        ))}
        {!rows.length && <p class="pempty">Aucune équivalence pour « {q} ». La liste est volontairement courte : seules les équivalences confirmées par une source SAP y figurent.</p>}
      </div>
      <div class="meta lk"><FicheLink id="s4-obsolete-tcodes" /><FicheLink id="s4-bp-auth" /><FicheLink id="su25-conversion" /></div>
    </>
  )
}

/* ---------- Matrice SoD ---------- */
export function Sod() {
  const [sel, setSel] = useState<[string, string] | null>(null)
  const F = SOD.fonctions
  const find = (a: string, b: string) => SOD.conflits.find((c) => (c.a === a && c.b === b) || (c.a === b && c.b === a))
  const cur = sel ? find(sel[0], sel[1]) : undefined
  const name = (id: string) => F.find((x) => x.id === id)?.fr ?? id
  return (
    <>
      <div class="ph"><h1>Matrice de séparation des tâches</h1><p>Touchez une case pour lire le risque et la mitigation habituelle.</p></div>
      <p class="small">{SOD.avertissement}</p>
      <div class="sodw"><table class="sod" aria-label="Matrice SoD">
        <thead><tr><th></th>{F.map((x) => <th key={x.id} scope="col" title={x.fr}>{x.id.slice(1)}</th>)}</tr></thead>
        <tbody>{F.map((r) => (
          <tr key={r.id}><th scope="row" title={r.fr}>{r.id.slice(1)}</th>
            {F.map((c) => {
              const k = r.id === c.id ? undefined : find(r.id, c.id)
              return <td key={c.id}>{r.id === c.id ? <span class="sd none">·</span> : k ? <button class={'sd ' + k.niveau} aria-label={`${r.fr} avec ${c.fr} : risque ${k.niveau}`} aria-pressed={!!sel && ((sel[0] === r.id && sel[1] === c.id) || (sel[0] === c.id && sel[1] === r.id))} onClick={() => setSel([r.id, c.id])}>{k.niveau === 'haut' ? 'H' : 'M'}</button> : <span class="sd none">–</span>}</td>
            })}
          </tr>))}</tbody>
      </table></div>
      <div class="small sodkey">H : risque élevé · M : risque moyen · – : pas d’exemple dans cette liste</div>
      {cur && sel && <div class="card"><h3>{name(sel[0])} + {name(sel[1])}</h3><p><b>Risque ({cur.niveau}).</b> {cur.pourquoi}</p><p><b>Mitigation habituelle.</b> {cur.mitigation}</p><div class="meta lk"><FicheLink id="mitigation" /><FicheLink id="ruleset" /><FicheLink id="ws-sod" /></div></div>}
      <details class="card sodlist"><summary>Légende des fonctions</summary><ol>{F.map((x) => <li key={x.id} value={Number(x.id.slice(1))}>{x.fr}</li>)}</ol></details>
    </>
  )
}

/* ---------- Quiz ---------- */
export function Quiz() {
  const u = useUser()
  const mastered = new Set(u.checks['quiz'] ?? [])
  const [order] = useState(() => [...QUIZ].sort(() => Math.random() - 0.5))
  const [i, setI] = useState(0)
  const [pick, setPick] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const done = i >= order.length
  const q = order[i]
  const answer = (k: number) => {
    if (pick !== null) return
    setPick(k)
    if (k === q.a) { setScore(score + 1); update((d) => { const s = new Set(d.checks['quiz'] ?? []); s.add(q.id); d.checks['quiz'] = [...s] }) }
  }
  return (
    <>
      <div class="ph"><h1>Quiz</h1><p>{QUIZ.length} questions tirées des fiches. {mastered.size} réussies au total sur cet appareil.</p></div>
      {done ? (
        <div class="card"><h2>Score : {score} / {order.length}</h2><p>Revoyez les fiches des réponses manquées, puis recommencez.</p><div class="acts"><button class="btn on" onClick={() => location.reload()}>Recommencer</button><button class="btn" onClick={() => update((d) => { delete d.checks['quiz'] })}>Effacer ma progression</button></div></div>
      ) : (
        <div class="card quiz">
          <small>Question {i + 1} / {order.length}</small>
          <h2>{q.q}</h2>
          <div class="opts">{q.o.map((o, k) => <button key={k} class={'btn opt' + (pick !== null ? (k === q.a ? ' good' : k === pick ? ' bad' : '') : '')} disabled={pick !== null} onClick={() => answer(k)}>{o}</button>)}</div>
          {pick !== null && <div class="note"><p>{pick === q.a ? 'Exact. ' : 'Pas tout à fait. '}{q.e}</p>{q.f && <p><a href={'#/f/' + q.f}>Voir la fiche : {title(q.f)}</a></p>}</div>}
          {pick !== null && <div class="acts"><button class="btn on" onClick={() => { setI(i + 1); setPick(null) }}>{i + 1 >= order.length ? 'Voir le score' : 'Suivante'}</button></div>}
        </div>
      )}
    </>
  )
}

/* ---------- Lexique ---------- */
export function Lexique() {
  const [q, setQ] = useState('')
  const f = fold(q.trim())
  const rows = useMemo(() => [...LEXIQUE].sort((a, b) => a.t.localeCompare(b.t, 'fr')).filter((t) => !f || fold(t.t + ' ' + t.en + ' ' + t.d).includes(f)), [f])
  return (
    <>
      <div class="ph"><h1>Lexique</h1><p>{LEXIQUE.length} termes, avec leur équivalent anglais.</p></div>
      <div class="filter"><input class="in" type="search" placeholder="Filtrer : rôle, SoD, catalogue…" aria-label="Filtrer le lexique" value={q} onInput={(e) => setQ((e.target as HTMLInputElement).value)} /></div>
      <div class="rowlist lex">
        {rows.map((t) => <div class="row" key={t.t}><div><b>{t.t} <small>· {t.en}</small></b><p>{t.d}</p>{t.f && <div class="meta lk"><FicheLink id={t.f} /></div>}</div></div>)}
        {!rows.length && <p class="pempty">Aucun terme ne correspond.</p>}
      </div>
    </>
  )
}
