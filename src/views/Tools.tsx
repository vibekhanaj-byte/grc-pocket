import { useMemo, useState } from 'preact/hooks'
import { DATA, ARBRES, CHECKLISTS, ALL_FICHES } from '../data'
import { update, useUser } from '../store'
import { copyText } from '../lib/util'
import { parseAuth, summarize, rcText, decodeValue, type ValueKind, type Decoded } from '../lib/decode'
import { ui } from '../ui'
import { Code } from './Parts'
import { DomIcon } from './Icon'

const title = (id: string) => ALL_FICHES.find((f) => f.id === id)?.titre ?? id
const FicheLinks = ({ ids }: { ids: string[] }) => <div class="meta lk">{ids.map((i) => <a key={i} class="chip" href={'#/f/' + i}>{title(i)}</a>)}</div>
const Back = ({ to, label }: { to: string; label: string }) => <p class="crumb"><a href={'#' + to}>← {label}</a></p>

/* ---------- Arbres de décision ---------- */
export function Trees({ arg }: { arg?: string }) {
  const u = useUser(), mode = u.settings.mode
  if (arg) return <TreeRun id={arg} />
  const list = ARBRES.filter((a) => a.modes.includes(mode))
  return (
    <>
      <div class="ph"><h1>Arbres de décision</h1><p>Répondez aux questions : l’arbre mène à la fiche utile. {list.length} arbres pour ce mode.</p></div>
      <div class="rowlist">
        {list.map((a) => <a key={a.id} class="row" href={'#/trees/' + a.id}><DomIcon name="tree" /><div><b>{a.titre}</b><p>{a.resume}</p></div></a>)}
      </div>
      <p class="small foot">Ces arbres orientent vers les fiches ; le détail et le niveau de confiance se lisent dans chaque fiche.</p>
    </>
  )
}
function TreeRun({ id }: { id: string }) {
  const a = ARBRES.find((x) => x.id === id)
  const [path, setPath] = useState<string[]>([])
  if (!a) return <><Back to="/trees" label="Arbres" /><p class="pempty">Arbre introuvable.</p></>
  const key = path.length ? path[path.length - 1] : a.start
  const n = a.nodes[key]
  return (
    <>
      <Back to="/trees" label="Arbres de décision" />
      <div class="ph"><h1>{a.titre}</h1></div>
      <ol class="tpath">{path.map((k, i) => { const prev = i ? path[i - 1] : a.start; const q = a.nodes[prev]; const ans = q.o?.find(([, nx]: [string, string]) => nx === k)?.[0]; return <li key={k + i}><small>{q.q}</small> <b>{ans}</b></li> })}</ol>
      {n.q ? (
        <div class="card tq"><h2>{n.q}</h2><div class="opts">{n.o.map(([l, nx]: [string, string]) => <button key={nx + l} class="btn opt" onClick={() => setPath([...path, nx])}>{l}</button>)}</div></div>
      ) : (
        <div class="card tr"><h2>À faire</h2><p>{n.r}</p>
          {n.tcodes?.length > 0 && <div class="meta">{n.tcodes.map((c: string) => <Code key={c} c={c} />)}</div>}
          <h3>Fiches à ouvrir</h3><FicheLinks ids={n.fiches} />
        </div>
      )}
      <div class="acts">
        {path.length > 0 && <button class="btn" onClick={() => setPath(path.slice(0, -1))}>Retour</button>}
        {path.length > 0 && <button class="btn" onClick={() => setPath([])}>Recommencer</button>}
      </div>
    </>
  )
}

/* ---------- Checklists cochables ---------- */
export function Checklists({ arg }: { arg?: string }) {
  const u = useUser(), mode = u.settings.mode
  const done = (id: string) => (u.checks[id] ?? []).length
  if (arg) return <CheckRun id={arg} />
  const list = CHECKLISTS.filter((c) => c.modes.includes(mode))
  return (
    <>
      <div class="ph"><h1>Checklists</h1><p>Cochez au fil du travail. L’état reste sur cet appareil.</p></div>
      <div class="rowlist">
        {list.map((c) => <a key={c.id} class="row" href={'#/checklists/' + c.id}><DomIcon name="checklist" /><div><b>{c.titre}</b><p>{c.resume}</p><div class="meta"><span class="cat">{done(c.id)} / {c.items.length}</span></div></div></a>)}
      </div>
    </>
  )
}
function CheckRun({ id }: { id: string }) {
  const u = useUser()
  const c = CHECKLISTS.find((x) => x.id === id)
  if (!c) return <><Back to="/checklists" label="Checklists" /><p class="pempty">Checklist introuvable.</p></>
  const on = new Set(u.checks[id] ?? [])
  const toggle = (i: number) => update((d) => { const s = new Set(d.checks[id] ?? []); const k = String(i); s.has(k) ? s.delete(k) : s.add(k); d.checks[id] = [...s] })
  const reset = () => update((d) => { delete d.checks[id] })
  return (
    <>
      <Back to="/checklists" label="Checklists" />
      <div class="ph"><h1>{c.titre}</h1><p>{on.size} / {c.items.length} faits</p></div>
      <div class="chk" role="group" aria-label={c.titre}>
        {c.items.map((t: string, i: number) => <label key={i} class={on.has(String(i)) ? 'on' : ''}><input type="checkbox" checked={on.has(String(i))} onChange={() => toggle(i)} /><span>{t}</span></label>)}
      </div>
      <h3>Fiches liées</h3><FicheLinks ids={c.fiches} />
      <div class="acts"><button class="btn" onClick={reset}>Tout décocher</button></div>
    </>
  )
}

/* ---------- Décodeurs ---------- */
const KINDS: [ValueKind, string, string][] = [['actvt', 'ACTVT', '03'], ['uflag', 'USR02-UFLAG', '192'], ['ustyp', 'USR02-USTYP', 'A'], ['http', 'Code HTTP', '403'], ['rc', 'Code retour', '4']]
export function Tools() {
  const u = useUser(), s = ui(u.settings.lang)
  const [tab, setTab] = useState<'auth' | 'val'>('auth')
  const [txt, setTxt] = useState('')
  const [kind, setKind] = useState<ValueKind>('actvt')
  const [val, setVal] = useState('')
  const meta = useMemo(() => ({ objets: DATA.objets, actvt: DATA.actvt }), [])
  const blocks = useMemo(() => (tab === 'auth' && txt.trim() ? parseAuth(txt, meta) : []), [txt, tab, meta])
  const dec: Decoded | null = useMemo(() => (tab === 'val' ? decodeValue(kind, val, meta) : null), [kind, val, tab, meta])
  const sum = summarize(blocks)
  const objDesc = (o: string) => DATA.objets.find((x) => x.name === o)?.desc
  return (
    <>
      <div class="ph"><h1>Décodeurs</h1><p>Analyse locale : le texte collé n’est ni envoyé ni enregistré. Il disparaît quand vous quittez la page.</p></div>
      <div class="chips" role="group"><button class="chip" aria-pressed={tab === 'auth'} onClick={() => setTab('auth')}>SU53 / STAUTHTRACE</button><button class="chip" aria-pressed={tab === 'val'} onClick={() => setTab('val')}>Valeurs</button></div>
      {tab === 'auth' ? (
        <>
          <textarea class="in" aria-label="Texte SU53 ou trace" placeholder={'Collez ici le texte de SU53 ou de STAUTHTRACE.\nExemple : F_BKPF_BUK BUKRS=1010 ACTVT=01 RC 4'} value={txt} onInput={(e) => setTxt((e.target as HTMLTextAreaElement).value)} />
          <div class="acts"><button class="btn" onClick={() => setTxt('')}>Effacer</button></div>
          {txt.trim() && !blocks.length && <p class="pempty">Aucun objet d’autorisation reconnu. Collez le texte tel qu’affiché (une ligne « Objet … » puis les champs et valeurs), ou saisissez « OBJET CHAMP=VALEUR RC n ».</p>}
          {blocks.map((b, i) => (
            <div class="card dblock" key={i}>
              <h3><Code c={b.object} />{b.rc !== undefined && <span class={'rc rc' + (b.rc === 0 ? 0 : b.rc === 4 ? 4 : 12)}>RC {b.rc}</span>}</h3>
              {objDesc(b.object) && <p class="small">{objDesc(b.object)}</p>}
              {b.rc !== undefined && <p>{rcText(b.rc)}</p>}
              {b.fields.length > 0 && <table class="stack"><thead><tr><th>Champ</th><th>Valeur</th><th>Sens</th></tr></thead><tbody>{b.fields.map((f, j) => <tr key={j}><td data-l="Champ"><code data-nocopy>{f.name}</code></td><td data-l="Valeur">{f.value}</td><td data-l="Sens">{f.meaning ?? ''}</td></tr>)}</tbody></table>}
              {(b.rc === undefined || b.rc !== 0) && <p class="small">Piste : trouvez le rôle qui doit porter {b.object}{b.fields.length ? ' avec ces valeurs' : ''}, puis corrigez-le en développement.</p>}
            </div>
          ))}
          {sum && <div class="card"><h3>Résumé à joindre au ticket</h3><pre><code data-nocopy>{sum}</code></pre><button class="btn on" onClick={() => copyText(sum, s.copyEtc, s.copyBlocked)}>{s.copyText}</button></div>}
          {blocks.length > 0 && <FicheLinks ids={['missing-auth', 'trace', 'ref-check-flow']} />}
        </>
      ) : (
        <>
          <div class="chips" role="group">{KINDS.map(([k, l]) => <button key={k} class="chip" aria-pressed={kind === k} onClick={() => { setKind(k); setVal('') }}>{l}</button>)}</div>
          <input class="in" inputMode="text" aria-label="Valeur à décoder" placeholder={'Exemple : ' + KINDS.find((x) => x[0] === kind)![2]} value={val} onInput={(e) => setVal((e.target as HTMLInputElement).value)} />
          {val.trim() && !dec && <p class="pempty">Valeur non reconnue pour ce type.</p>}
          {dec && <div class="card"><h3>{dec.title}</h3><ul>{dec.lines.map((l, i) => <li key={i}>{l}</li>)}</ul>{dec.fiches && <FicheLinks ids={dec.fiches} />}</div>}
        </>
      )}
    </>
  )
}
