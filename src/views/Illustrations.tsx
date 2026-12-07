import type { Mode } from '../types'

/** Deterministic PRNG so illustrations never change between renders. */
const rng = (seed: number) => { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647 }

/** Closed smooth contour (Catmull-Rom → cubic Bézier) around (cx, cy). */
function ring(cx: number, cy: number, r: number, factors: number[], squash = 0.7): string {
  const n = factors.length
  const p = factors.map((f, i) => { const t = (i / n) * Math.PI * 2; return [cx + Math.cos(t) * r * f * 1.35, cy + Math.sin(t) * r * f * squash] })
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`
  for (let i = 0; i < n; i++) {
    const p0 = p[(i - 1 + n) % n], p1 = p[i], p2 = p[(i + 1) % n], p3 = p[(i + 2) % n]
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += `C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`
  }
  return d + 'Z'
}
function hill(seed: number, cx: number, cy: number, r: number, rings = 7, squash = 0.7) {
  const rand = rng(seed)
  const base = Array.from({ length: 9 }, () => 0.8 + rand() * 0.4)
  return Array.from({ length: rings }, (_, i) => ring(cx, cy, r * (1 - i / (rings + 0.6)), base.map((b, k) => b + Math.sin(i + k) * 0.03), squash))
}

const SPEC: Record<Mode, { hills: [number, number, number, number, number][]; route: [number, number][]; glyph: string }> = {
  roles: { hills: [[3, 90, 120, 100, 8], [11, 330, 60, 70, 6], [5, 250, 190, 60, 5]], route: [[30, 190], [110, 150], [170, 120], [250, 140], [320, 90], [372, 40]], glyph: 'M-4 -1a4 4 0 1 1 3.9 4H9v3H7v2H4V6H-.1A4 4 0 0 1-4 -1z' },
  securite: { hills: [[7, 110, 90, 90, 8], [13, 300, 150, 90, 7], [2, 370, 30, 40, 4]], route: [[24, 60], [90, 100], [160, 90], [220, 130], [290, 120], [350, 170]], glyph: 'M0 -9 -8 -6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9v-6zM-3 0l2.5 2.5L4 -2' },
  grc: { hills: [[17, 280, 110, 110, 8], [4, 60, 160, 70, 6], [9, 150, 40, 45, 4]], route: [[20, 120], [80, 80], [150, 110], [215, 90], [270, 60], [340, 100]], glyph: 'M-7 -8h14v16h-14zM-3 -3h6M-3 1h6M-3 5h3' },
}

const pin = (x: number, y: number, k: number, filled: boolean) => (
  <g key={k} transform={`translate(${x} ${y})`}>
    <ellipse cx="0" cy="1" rx="6" ry="2" fill="#000" opacity=".12" />
    <path d="M0 0c-7-8-9-11-9-16a9 9 0 0 1 18 0c0 5-2 8-9 16z" fill={filled ? 'var(--acc)' : 'var(--card)'} stroke="var(--ink)" stroke-width="1.6" />
    <circle cx="0" cy="-16" r="3.4" fill={filled ? '#fff' : 'var(--acc)'} />
  </g>
)

export function Illustration({ mode }: { mode: Mode }) {
  const s = SPEC[mode]
  const path = s.route.map((p, i) => (i ? 'L' : 'M') + p.join(' ')).join('')
  const smooth = s.route.reduce((d, p, i, a) => {
    if (!i) return `M${p[0]} ${p[1]}`
    const q = a[i - 1], mx = (q[0] + p[0]) / 2
    return d + `C${mx} ${q[1]} ${mx} ${p[1]} ${p[0]} ${p[1]}`
  }, '')
  void path
  const end = s.route[s.route.length - 1]
  return (
    <svg class="illus" viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <rect width="400" height="220" fill="var(--land)" />
      <path d="M0 170c40-20 70 10 120 0s80-30 130-10 90 20 150-5v65H0z" fill="var(--sea)" opacity=".7" />
      <g fill="none" stroke="var(--contour)" stroke-width="1.1" stroke-linejoin="round">
        {s.hills.flatMap(([seed, cx, cy, r, n], i) => hill(seed, cx, cy, r, n).map((d, j) => <path key={i + '-' + j} d={d} stroke-opacity={0.35 + (j / n) * 0.55} stroke-width={j % 4 === 0 ? 1.7 : 1} />))}
      </g>
      <path d={smooth} fill="none" stroke="var(--acc)" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round" />
      {s.route.slice(0, -1).map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r="4" fill="var(--card)" stroke="var(--acc)" stroke-width="2" />)}
      {pin(end[0], end[1], 99, true)}
      {pin(s.route[0][0], s.route[0][1], 98, false)}
      <g transform={`translate(${end[0]} ${end[1] - 16}) scale(.8)`} fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d={s.glyph} /></g>
      <g stroke="var(--contour)" stroke-width=".8" opacity=".5">{[40, 120, 200, 280, 360].map((x) => <path key={x} d={`M${x} 0v220`} />)}{[55, 110, 165].map((y) => <path key={y} d={`M0 ${y}h400`} />)}</g>
    </svg>
  )
}

export function EmptyIllustration() {
  return (
    <svg class="empty-ill" viewBox="0 0 200 120" aria-hidden="true" focusable="false">
      <rect width="200" height="120" rx="14" fill="var(--sea)" opacity=".55" />
      <g fill="none" stroke="var(--contour)" stroke-width="1.2" opacity=".8"><path d={ring(60, 70, 40, [1, .9, 1.1, .95, 1, .85, 1.05, .9, 1], .6)} /><path d={ring(60, 70, 24, [1, .9, 1.1, .95, 1, .85, 1.05, .9, 1], .6)} /></g>
      <path d="M30 95c30-5 40-40 75-35s40 20 65-5" fill="none" stroke="var(--acc)" stroke-width="2.4" stroke-dasharray="2 6" stroke-linecap="round" />
      {pin(170, 55, 1, true)}
      <text x="170" y="48" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">?</text>
    </svg>
  )
}
