import type { Fiche } from '../types'
import { domLabel, DOMAINS } from '../data'
import { ICONS } from '../icons'
import { highlight } from '../lib/highlight'
import { useUser } from '../store'
import { copyText } from '../lib/util'
import { ui } from '../ui'
import { DomIcon } from './Icon'

/** Codes worth showing as chips: no wildcard, no single character. */
export const usefulCodes = (f: Fiche) => [...new Set([...f.tcodes, ...f.objets, ...f.tables])].filter((c) => c !== '*' && c.length > 1 && !c.includes('*'))
export const domIcon = (id: string) => DOMAINS.find((d) => d.id === id)?.icon ?? 'book'
void ICONS

export function ConfPill({ c, type }: { c: string; type?: string }) {
  const s = ui(useUser().settings.lang)
  if ((type === 'methode' || type === 'modele') && c === 'a-verifier') return <span class="pill meth" title="Contenu de méthode : il n’affirme rien de technique propre à SAP, donc aucune source SAP n’est attendue.">{type === 'methode' ? 'Méthode' : 'Modèle'}</span>
  return <span class={'pill ' + c} title={s.confHelp[c]}>{s.conf[c]}</span>
}

/** Tap-to-copy code chip. */
export function Code({ c }: { c: string }) {
  const L = useUser().settings.lang, s = ui(L)
  const act = () => copyText(c, s.copyEtc, s.copyBlocked)
  return <code onClick={act} role="button" tabIndex={0} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), act())}>{c}</code>
}

/** Library / list row: domain icon, title, summary, category + up to 3 code chips. */
export function Row({ f, terms = [] }: { f: Fiche; terms?: string[] }) {
  const L = useUser().settings.lang, s = ui(L)
  const chips = usefulCodes(f).slice(0, 3)
  return (
    <a class="row" href={'#/f/' + f.id}>
      <DomIcon name={f.own ? 'note' : domIcon(f.domaine)} />
      <div>
        <b>{highlight(f.titre, terms)}</b>
        {f.resume && <p>{f.resume}</p>}
        <div class="meta">
          <span class="cat">{f.own ? s.nav.mine : domLabel(f.domaine, L)}</span>
          {chips.map((c) => <code key={c} data-nocopy>{c}</code>)}
          {!f.own && <ConfPill c={f.confiance} type={f.type} />}
        </div>
      </div>
    </a>
  )
}
