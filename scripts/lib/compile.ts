import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { Marked } from 'marked'

export const MODES = ['roles', 'securite', 'grc'] as const
export const LEVELS = ['debutant', 'intermediaire', 'avance'] as const
export const RELEASES = ['S/4 on-prem', 'RISE', 'Public Cloud', 'ECC', 'GRC 12.0', 'BTP'] as const
export const TYPES = ['procedure', 'reference', 'methode', 'modele'] as const
export const REQUIRED = ['id', 'type', 'lang', 'modes', 'domaine', 'titre', 'resume', 'mots_cles', 'niveau', 'releases', 'tcodes', 'objets', 'tables', 'liens_internes', 'sources', 'confiance', 'last_reviewed'] as const

export type Section = { id: string; title: string }
export type Fiche = {
  id: string; type: string; lang: string; modes: string[]; domaine: string; titre: string; resume: string
  mots_cles: string[]; niveau: string; releases: string[]; tcodes: string[]; objets: string[]; tables: string[]
  liens_internes: string[]; sources: string[]; confiance: 'lue' | 'recherche' | 'a-verifier'; last_reviewed: string
  html: string; text: string; file: string; body: string; sections: Section[]
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

const LABELS: Record<string, Record<string, string>> = {
  en: { tip: 'Tip', pitfall: 'Pitfall', s4: 'S/4 vs ECC', audit: 'Audit note' },
  fr: { tip: 'Astuce', pitfall: 'Piège', s4: 'S/4 vs ECC', audit: 'Note d’audit' },
}
const CALLOUTS: Record<string, string> = { TIP: 'tip', WARNING: 'pitfall', PITFALL: 'pitfall', S4: 'S4', AUDIT: 'audit', NOTE: 'note' }
CALLOUTS.S4 = 's4'

export const slug = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
export const sectionsOf = (md: string): Section[] =>
  [...md.matchAll(/^## +(.+)$/gm)].map((m) => ({ id: 's-' + slug(m[1].replace(/[*_`]/g, '')), title: m[1].replace(/[*_`]/g, '').trim() }))

/** Markdown -> safe HTML. Typed callouts, template blocks, stacked tables, section ids, [[id]] links. */
export function renderBody(md: string, lang = 'en'): string {
  const m = new Marked({ gfm: true, breaks: false })
  m.use({
    renderer: {
      html: ({ text }: { text: string }) => esc(text), // raw HTML is never passed through
      code({ text, lang: l }: { text: string; lang?: string }) {
        if (l === 'template') return `<div class="tplw"><div class="tpl">${esc(text)}</div><button type="button" class="btn" data-copy-tpl></button></div>\n`
        return `<pre><code data-nocopy>${esc(text)}</code></pre>\n`
      },
      heading(this: any, { tokens, depth }: any) {
        const inner = this.parser.parseInline(tokens) as string
        return depth === 2 ? `<h2 id="s-${slug(inner)}">${inner}</h2>\n` : `<h${depth}>${inner}</h${depth}>\n`
      },
      blockquote(this: any, { tokens }: any) {
        const inner = this.parser.parse(tokens) as string
        const mm = inner.match(/^<p>\[!(TIP|WARNING|PITFALL|S4|AUDIT|NOTE)\]\s*(?:<br>|\n)?\s*([\s\S]*)$/)
        if (!mm) return `<blockquote>${inner}</blockquote>\n`
        const cls = CALLOUTS[mm[1]]
        if (cls === 'note') return `<div class="note"><p>${mm[2]}</div>\n`
        const label = (LABELS[lang] ?? LABELS.en)[cls]
        return `<div class="callout ${cls}"><div class="ch"><svg viewBox="0 0 24 24" aria-hidden="true" data-i="${cls}"></svg>${label}</div><p>${mm[2]}</div>\n`
      },
      table(this: any, { header, rows }: any) {
        const p = this.parser
        const cell = (c: any) => p.parseInline(c.tokens)
        const labels = header.map(cell)
        const th = header.map((c: any) => `<th>${cell(c)}</th>`).join('')
        const body = rows
          .map((r: any[]) => '<tr>' + r.map((c, i) => `<td data-l="${esc(String(labels[i]).replace(/<[^>]+>/g, ''))}">${cell(c)}</td>`).join('') + '</tr>')
          .join('')
        return `<table class="stack"><thead><tr>${th}</tr></thead><tbody>${body}</tbody></table>\n`
      },
    },
  })
  const linked = md.replace(/\[\[([a-z0-9-]+)\]\]/g, '[$1](#/f/$1)')
  return m.parse(linked) as string
}

const plain = (md: string) => md.replace(/```[a-z]*\n?/g, ' ').replace(/[`*_>#|\[\]()!-]/g, ' ').replace(/\s+/g, ' ').trim()

export function walk(dir: string, ext: string): string[] {
  if (!fs.existsSync(dir)) return []
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name)
    return d.isDirectory() ? walk(p, ext) : p.endsWith(ext) ? [p] : []
  })
}

export function loadFiches(root: string): Fiche[] {
  const base = path.join(root, 'content')
  const files = walk(base, '.md').filter((f) => !f.endsWith('COVERAGE.md') && !path.relative(base, f).startsWith('data'))
  return files.map((f) => {
    const { data, content } = matter(fs.readFileSync(f, 'utf8'))
    const fm = data as any
    return {
      ...fm,
      file: path.relative(root, f).replace(/\\/g, '/'),
      body: content,
      html: renderBody(content, fm.lang),
      text: plain(content),
      sections: sectionsOf(content),
    } as Fiche
  })
}

export function loadData(root: string) {
  const j = (n: string) => JSON.parse(fs.readFileSync(path.join(root, 'content/data', n), 'utf8'))
  return { tcodes: j('tcodes.json'), objets: j('objets.json'), tables: j('tables.json'), parametres: j('parametres.json'), actvt: j('actvt.json'), domaines: j('domaines.json'), arbres: j('arbres.json'), checklists: j('checklists.json'), equivalences: j('equivalences.json'), sod: j('sod.json'), quiz: j('quiz.json'), lexique: j('lexique.json') }
}
export { esc }
