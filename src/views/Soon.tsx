import { ui } from '../ui'
import { useUser } from '../store'
import { Empty } from './Empty'

export function Soon({ title }: { title: string }) {
  const s = ui(useUser().settings.lang)
  return <><div class="ph"><h1>{title}</h1></div><Empty title={s.soonT} hint={s.soonHint}><a class="btn on" href="#/lib">{s.library}</a></Empty></>
}
