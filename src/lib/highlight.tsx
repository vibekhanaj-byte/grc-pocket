import type { ComponentChildren } from 'preact'
import { foldKeep } from '../search/engine'

/** Wraps matched terms in <mark>. Matching is accent- and case-insensitive. */
export function highlight(text: string, terms: string[]): ComponentChildren {
  if (!terms.length || !text) return text
  const f = foldKeep(text)
  const ranges: [number, number][] = []
  for (const t of terms) {
    if (!t) continue
    let i = 0
    while ((i = f.indexOf(t, i)) !== -1) { ranges.push([i, i + t.length]); i += t.length }
  }
  if (!ranges.length) return text
  ranges.sort((a, b) => a[0] - b[0])
  const merged: [number, number][] = []
  for (const r of ranges) { const l = merged[merged.length - 1]; if (l && r[0] <= l[1]) l[1] = Math.max(l[1], r[1]); else merged.push([...r]) }
  const out: ComponentChildren[] = []; let p = 0
  merged.forEach(([a, b], k) => { if (a > p) out.push(text.slice(p, a)); out.push(<mark key={k}>{text.slice(a, b)}</mark>); p = b })
  if (p < text.length) out.push(text.slice(p))
  return out
}

/** Short excerpt around the first match. */
export function snippet(text: string, terms: string[], len = 140): string {
  const f = foldKeep(text)
  let at = -1
  for (const t of terms) { const i = f.indexOf(t); if (i !== -1 && (at === -1 || i < at)) at = i }
  if (at === -1) return text.slice(0, len)
  const s = Math.max(0, at - 40)
  return (s > 0 ? '…' : '') + text.slice(s, s + len) + (s + len < text.length ? '…' : '')
}
