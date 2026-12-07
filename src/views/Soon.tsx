import { dict } from '../i18n'
import { useUser } from '../store'
import { Empty } from './Empty'

export function Soon({ title }: { title: string }) {
  const t = dict(useUser().settings.lang)
  return <><h1>{title}</h1><Empty title={t.soonTitle} hint={t.soonHint}><a class="btn pri" href="#/lib">{t.goLibrary}</a></Empty></>
}
