import { useEffect, useState } from 'preact/hooks'

export function useHash(): string {
  const [h, setH] = useState(location.hash.slice(1) || '/home')
  useEffect(() => { const f = () => setH(location.hash.slice(1) || '/home'); addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, [])
  return h
}
export const go = (path: string) => { location.hash = path }

let toastFn: (m: string) => void = () => {}
export const setToast = (f: (m: string) => void) => { toastFn = f }
export const toast = (m: string) => toastFn(m)

export async function copyText(text: string, okMsg: string, failMsg: string) {
  try { await navigator.clipboard.writeText(text); toast(okMsg + (text.length < 40 ? ' : ' + text : '')) } catch {
    try {
      const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'
      document.body.appendChild(ta); ta.select(); const ok = document.execCommand('copy'); ta.remove()
      toast(ok ? okMsg : failMsg)
    } catch { toast(failMsg) }
  }
}
export function download(name: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }))
  const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 2000)
}
