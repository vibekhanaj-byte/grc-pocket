import { loadFiches, loadData, REQUIRED, MODES, LEVELS, RELEASES } from './compile'

const ALLOWED_HOSTS = /^(https:\/\/)?([a-z0-9-]+\.)*sap\.com(\/|$)/i
const PATTERNS: [string, RegExp][] = [
  ['e-mail', /[\w.+-]+@[\w-]+\.[\w.-]+/],
  ['adresse IP', /\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/],
  ['SID plausible', /\b(?:SID|system id|system)\s*[:=]\s*[A-Z][A-Z0-9]{2}\b/i],
  ['nom de domaine', /\b[a-z0-9-]+\.(?:com|net|org|fr|io|eu|local|corp|internal|intra|lan)\b/i],
]

export function scanText(text: string): string[] {
  return PATTERNS.flatMap(([name, re]) => { const m = text.match(re); return m ? [name + ' : ' + m[0]] : [] })
}

export function validateAll(root: string) {
  const errors: string[] = [], warnings: string[] = []
  const fiches = loadFiches(root)
  const data = loadData(root)
  const tc = new Set<string>(data.tcodes.map((x: any) => x.code))
  const ob = new Set<string>(data.objets.map((x: any) => x.name))
  const tb = new Set<string>(data.tables.map((x: any) => x.name))
  const ids = new Set(fiches.map((f) => f.id))
  const seen = new Map<string, string>()
  for (const f of fiches) {
    const at = (m: string) => errors.push(`${f.file}: ${m}`)
    for (const k of REQUIRED) if ((f as any)[k] === undefined || (f as any)[k] === null || (f as any)[k] === '') at(`frontmatter: champ manquant « ${k} »`)
    if (!/^[a-z0-9-]+$/.test(f.id ?? '')) at(`id invalide « ${f.id} » (a-z, 0-9, -)`)
    const key = f.id + ':' + f.lang
    if (seen.has(key)) at(`id dupliqué « ${f.id} » (${f.lang}) — déjà dans ${seen.get(key)}`)
    seen.set(key, f.file)
    if (!['en', 'fr'].includes(f.lang)) at(`lang invalide « ${f.lang} »`)
    if (!Array.isArray(f.modes) || !f.modes.length || f.modes.some((m) => !(MODES as readonly string[]).includes(m))) at('modes[] invalide')
    const dom = (data.domaines as any[]).find((d) => d.id === f.domaine)
    if (!dom) at(`domaine inconnu « ${f.domaine} » (voir content/data/domaines.json)`)
    else if (!f.modes?.some((m) => dom.modes.includes(m))) at(`le domaine « ${f.domaine} » n'existe dans aucun des modes de la fiche`)
    if (!(LEVELS as readonly string[]).includes(f.niveau)) at(`niveau invalide « ${f.niveau} »`)
    for (const r of f.releases ?? []) if (!(RELEASES as readonly string[]).includes(r)) at(`release inconnue « ${r} »`)
    if (!['lue', 'recherche', 'a-verifier'].includes(f.confiance)) at(`confiance invalide « ${f.confiance} » (lue | recherche | a-verifier)`)
    if ((f.confiance === 'lue' || f.confiance === 'recherche') && !f.sources?.length) at(`confiance « ${f.confiance} » exige au moins une source`)
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(f.last_reviewed))) at('last_reviewed doit être AAAA-MM-JJ')
    // Depth gate for cards written in the 6-section format
    if (/^## /m.test(f.body)) {
      const sec = (re: RegExp) => { const parts = f.body.split(/^## /m).slice(1); const p = parts.find((x) => re.test(x.split('\n')[0])); return p ?? '' }
      const need: [string, RegExp][] = [['Quand utiliser', /quand|when/i], ['Diagnostic rapide', /diagnostic|quick/i], ['Procédure', /proc[ée]dure|steps/i], ['Pièges', /pi[èe]ges|pitfalls/i], ['Vérification', /v[ée]rification|verification/i], ['Fiches liées', /li[ée]es|related/i]]
      for (const [n, re] of need) if (!sec(re)) at(`section manquante « ${n} »`)
      const steps = (sec(/proc[ée]dure|steps/i).match(/^\d+\. /gm) ?? []).length
      if (steps < 5) at(`procédure : ${steps} étape(s), minimum 5`)
      const traps = (sec(/pi[èe]ges|pitfalls/i).match(/^- /gm) ?? []).length
      if (traps < 3) at(`pièges : ${traps}, minimum 3`)
      if ((f.liens_internes?.length ?? 0) < 2) at('au moins 2 liens_internes requis')
    }
    for (const l of f.liens_internes ?? []) if (!ids.has(l)) at(`lien interne cassé « ${l} »`)
    for (const m of f.body.matchAll(/\[\[([a-z0-9-]+)\]\]/g)) if (!ids.has(m[1])) at(`lien [[${m[1]}]] cassé`)
    for (const c of f.tcodes ?? []) if (!tc.has(c)) at(`t-code « ${c} » absent de content/data/tcodes.json`)
    for (const c of f.objets ?? []) if (!ob.has(c)) at(`objet « ${c} » absent de content/data/objets.json`)
    for (const c of f.tables ?? []) if (!tb.has(c)) at(`table « ${c} » absente de content/data/tables.json`)
    for (const s of f.sources ?? []) if (!ALLOWED_HOSTS.test(s)) at(`source « ${s} » : seuls les liens sap.com sont acceptés`)
    const hay = [f.titre, f.resume, f.body].join('\n')
    for (const [name, re] of PATTERNS) { const m = hay.match(re); if (m) at(`motif de donnée réelle (${name}) : « ${m[0]} »`) }
  }
  for (const t of data.tcodes) if (!t.code || !t.desc) errors.push('tcodes.json: entrée incomplète ' + JSON.stringify(t))
  const dup = (arr: string[], what: string) => { const s = new Set<string>(); for (const a of arr) { if (s.has(a)) errors.push(`${what} dupliqué « ${a} »`); s.add(a) } }
  dup(data.tcodes.map((x: any) => x.code), 't-code'); dup(data.objets.map((x: any) => x.name), 'objet'); dup(data.tables.map((x: any) => x.name), 'table')
  return { errors, warnings, stats: { fiches: fiches.length, lue: fiches.filter((f) => f.confiance === 'lue').length, recherche: fiches.filter((f) => f.confiance === 'recherche').length, verify: fiches.filter((f) => f.confiance === 'a-verifier').length } }
}
