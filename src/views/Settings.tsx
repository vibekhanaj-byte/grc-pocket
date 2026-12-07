import { useRef, useState } from 'preact/hooks'
import { BUILT } from '../data'
import { dict } from '../i18n'
import { exportJson, parseImport, replaceAll, update, useUser, wipeAll } from '../store'
import { download, toast } from '../lib/util'

export function SettingsView() {
  const u = useUser(), t = dict(u.settings.lang), s = u.settings
  const file = useRef<HTMLInputElement>(null)
  const [sure, setSure] = useState(false)
  return (
    <>
      <div class="ph"><h1>{t.settings}</h1></div>
      <div class="doc">
        <label for="lg">{t.language}</label>
        <select id="lg" class="in" value={s.lang} onChange={(e) => update((d) => { d.settings.lang = (e.target as HTMLSelectElement).value as any })}>
          <option value="en">English</option><option value="fr">Français</option>
        </select>
        <label for="th">{t.theme}</label>
        <select id="th" class="in" value={s.theme} onChange={(e) => update((d) => { d.settings.theme = (e.target as HTMLSelectElement).value as any })}>
          <option value="auto">{t.theme_auto}</option><option value="light">{t.theme_light}</option><option value="dark">{t.theme_dark}</option>
        </select>
        <label for="ts">{t.textSize}: {s.textSize}%</label>
        <input id="ts" class="in" type="range" min="90" max="140" step="5" value={s.textSize} onInput={(e) => update((d) => { d.settings.textSize = +(e.target as HTMLInputElement).value })} />
        <h3>{t.personalNotes}</h3>
        <label class="check"><input type="checkbox" checked={s.notesOn} onChange={(e) => update((d) => { d.settings.notesOn = (e.target as HTMLInputElement).checked })} /> {t.notesOnLabel}</label>
      </div>
      <section class="sec"><h2>{t.backup}</h2>
      <p class="small">{t.backupHelp}</p>
      <div class="acts">
        <button class="btn" onClick={() => download('grc-pocket-backup.json', exportJson())}>{t.exportBtn}</button>
        <button class="btn" onClick={() => file.current?.click()}>{t.importBtn}</button>
        <input ref={file} type="file" accept="application/json,.json" hidden onChange={async (e) => {
          const fl = (e.target as HTMLInputElement).files?.[0]; if (!fl) return
          const d = parseImport(await fl.text()); if (d) { replaceAll(d); toast(t.restored) } else toast(t.badFile); (e.target as HTMLInputElement).value = ''
        }} />
      </div>
      <div class="acts"><button class="btn danger" onClick={async () => { if (sure) { await wipeAll(); setSure(false); toast(t.wiped) } else setSure(true) }}>{sure ? t.wipeAsk : t.wipe}</button></div>
      </section><p class="small foot">{t.about}: GRC Pocket · {t.version} {BUILT}<br />{t.disclaimer}</p>
    </>
  )
}
