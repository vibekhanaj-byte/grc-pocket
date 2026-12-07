import type { Fiche } from '../types'
import { dict } from '../i18n'
import { domLabel } from '../data'
import { highlight } from '../lib/highlight'
import { useUser } from '../store'
import { copyText } from '../lib/util'

export function VerifyBadge() {
  const t = dict(useUser().settings.lang)
  return <span class="pill verify" title={t.verifyHelp}>{t.tobeverified}</span>
}
export function LevelPill({ n }: { n: string }) {
  const t = dict(useUser().settings.lang)
  return <span class={'pill lvl ' + n}>{(t as any)['level_' + n]}</span>
}

/** Inserts <wbr> after "/" and "_" so long codes wrap only there. */
export const wrapCode = (c: string) => c.split(/(?<=[/_])/).flatMap((p, i) => (i ? [<wbr key={i} />, p] : [p]))

export function FicheItem({ f, terms = [], extra }: { f: Fiche; terms?: string[]; extra?: string }) {
  const L = useUser().settings.lang
  const chips = [...f.tcodes, ...f.objets].slice(0, 3)
  return (
    <a class="it" href={'#/f/' + f.id}>
      <div class="meta">
        <em>{f.own ? dict(L).myEntry : domLabel(f.domaine, L)}</em>
        {!f.own && <LevelPill n={f.niveau} />}
        {f.verify && <VerifyBadge />}
      </div>
      <b>{highlight(f.titre, terms)}</b>
      <span class="sum">{highlight(f.resume, terms)}</span>
      {extra && <small class="snip">{highlight(extra, terms)}</small>}
      {chips.length > 0 && <div class="mini">{chips.map((c) => <i key={c}>{wrapCode(c)}</i>)}</div>}
    </a>
  )
}

/** Tap-to-copy code. */
export function Code({ c }: { c: string }) {
  const t = dict(useUser().settings.lang)
  const act = () => copyText(c, t.copied, t.copyBlocked)
  return <code onClick={act} role="button" tabIndex={0} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), act())}>{wrapCode(c)}</code>
}
