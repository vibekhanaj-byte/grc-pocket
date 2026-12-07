import type { Fiche } from '../types'
import { dict } from '../i18n'
import { domLabel } from '../data'
import { highlight } from '../lib/highlight'
import { useUser } from '../store'
import { copyText } from '../lib/util'

export function VerifyBadge() {
  const t = dict(useUser().settings.lang)
  return <span class="badge verify" title={t.verifyHelp}>{t.tobeverified}</span>
}

export function FicheItem({ f, terms = [], extra }: { f: Fiche; terms?: string[]; extra?: string }) {
  const L = useUser().settings.lang
  return (
    <a class="it" href={'#/f/' + f.id}>
      <em>{f.own ? dict(L).myEntry : domLabel(f.domaine, L)} {f.verify && <VerifyBadge />}</em>
      <b>{highlight(f.titre, terms)}</b>
      <span>{highlight(f.resume, terms)}</span>
      {extra && <small class="snip">{highlight(extra, terms)}</small>}
    </a>
  )
}

/** Tap-to-copy code chip. */
export function Code({ c }: { c: string }) {
  const t = dict(useUser().settings.lang)
  return <code onClick={() => copyText(c, t.copied, t.copyBlocked)} role="button" tabIndex={0} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && copyText(c, t.copied, t.copyBlocked)}>{c}</code>
}
