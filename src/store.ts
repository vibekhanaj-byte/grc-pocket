import { get, set, del } from 'idb-keyval'
import { useEffect, useState } from 'preact/hooks'
import type { UserData } from './types'

const KEY = 'grcpocket.user.v1'
export const DEFAULTS: UserData = {
  fav: [], notes: {}, mine: [], history: [], checks: {},
  settings: { lang: 'fr', textSize: 100, notesOn: true, mode: 'roles', ack: false, theme: 'auto' },
}
let data: UserData = structuredClone(DEFAULTS)
const subs = new Set<() => void>()
let timer: ReturnType<typeof setTimeout> | undefined

const merge = (d: any): UserData => ({
  ...structuredClone(DEFAULTS), ...d, settings: { ...DEFAULTS.settings, ...(d?.settings ?? {}) },
})
export async function loadStore() {
  try { const d = await get(KEY); if (d) data = merge(d) } catch { /* IndexedDB unavailable: stay in memory */ }
  return data
}
export const snapshot = () => data
export function update(fn: (d: UserData) => void) {
  const next = structuredClone(data); fn(next); data = next
  subs.forEach((s) => s())
  clearTimeout(timer)
  timer = setTimeout(() => { set(KEY, data).catch(() => {}) }, 250)
}
export async function wipeAll() {
  clearTimeout(timer); data = structuredClone(DEFAULTS)
  try { await del(KEY) } catch { /* ignore */ }
  subs.forEach((s) => s())
}
export function replaceAll(d: any) { update((x) => { Object.assign(x, merge(d)) }) }
export function useUser(): UserData {
  const [, bump] = useState(0)
  useEffect(() => { const s = () => bump((n) => n + 1); subs.add(s); return () => void subs.delete(s) }, [])
  return data
}
/** Export format: only user data, never content. */
export const exportJson = () => JSON.stringify({ app: 'grc-pocket', version: 1, exported: new Date().toISOString(), data }, null, 2)
export function parseImport(text: string): UserData | null {
  try {
    const j = JSON.parse(text); const d = j?.data ?? j
    if (!d || typeof d !== 'object' || !Array.isArray(d.fav ?? [])) return null
    return merge(d)
  } catch { return null }
}
