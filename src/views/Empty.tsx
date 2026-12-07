import type { ComponentChildren } from 'preact'

export function Empty({ title, hint, children }: { title: string; hint?: string; children?: ComponentChildren }) {
  return (
    <div class="empty">
      <h2>{title}</h2>
      {hint && <p>{hint}</p>}
      {children && <div class="acts" style="justify-content:center">{children}</div>}
    </div>
  )
}
