import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { Marked } from 'marked'

export const MODES = ['roles', 'securite', 'grc'] as const
export const LEVELS = ['debutant', 'intermediaire', 'avance'] as const
export const RELEASES = ['S/4 on-prem', 'RISE', 'Public Cloud', 'ECC', 'GRC 12.0', 'BTP'] as const
export const REQUIRED = ['id', 'lang', 'modes', 'domaine', 'titre', 'resume', 'mots_cles', 'niveau', 'releases', 'tcodes', 'objets', 'tables', 'liens_internes', 'sources', 'verify', 'last_reviewed'] as const

export type Fiche = {
  id: string; lang: string; modes: string[]; domaine: string; titre: string; resume: string
  mots_cles: string[]; niveau: string; releases: string[]; tcodes: string[]; objets: string[]; tables: string[]
  liens_internes: string[]; sources: string[]; verify: boolean; last_reviewed: string
  html: string; text: string; file: string; body: string
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

/** Markdown -> safe HTML. Callouts, template blocks, stacked tables, [[id]] links. */
export function renderBody(md: string): string {
  const m = new Marked({ gfm: true, breaks: false })
  m.use({
    renderer: {
      html: ({ text }: { text: string }) => esc(text), // raw HTML is never passed through
      code({ text, lang }: { text: string; lang?: string }) {
        if (lang === 'template') return `<div class="tplw"><div class="tpl">${esc(text)}</div><button type="button" class="btn" data-copy-tpl></button></div>\n`
        return `<pre><code data-nocopy>${esc(text)}</code></pre>\n`
      },
      blockquote(this: any, { tokens }: any) {
        const inner = this.parser.parse(tokens) as string
        const mm = inner.match(/^<p>\[!(TIP|WARNING|NOTE)\]\s*(?:<br>|\n)?\s*([\s\S]*)$/)
        if (!mm) return `<blockquote>${inner}</blockquote>\n`
        const cls = { TIP: 'tip', WARNING: 'warn', NOTE: 'note' }[mm[1] as 'TIP'] as string
        return `<div class="${cls}"><p>${mm[2]}</div>\n`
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
    return { ...fm, file: path.relative(root, f).replace(/\\/g, '/'), body: content, html: renderBody(content), text: plain(content) } as Fiche
  })
}

export function loadData(root: string) {
  const j = (n: string) => JSON.parse(fs.readFileSync(path.join(root, 'content/data', n), 'utf8'))
  return { tcodes: j('tcodes.json'), objets: j('objets.json'), tables: j('tables.json'), parametres: j('parametres.json'), actvt: j('actvt.json') }
}
export { esc }
