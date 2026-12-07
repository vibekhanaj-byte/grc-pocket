import type { ComponentChildren } from 'preact'
import { EmptyIllustration } from './Illustrations'

export function Empty({ title, hint, children }: { title: string; hint?: string; children?: ComponentChildren }) {
  return (
    <div class="empty">
      <EmptyIllustration />
      <h2>{title}</h2>
      {hint && <p class="lede">{hint}</p>}
      {children && <div class="acts center">{children}</div>}
    </div>
  )
}
