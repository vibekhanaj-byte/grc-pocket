import { loadFiches, loadData, REQUIRED, TYPES, MODES, LEVELS, RELEASES } from './compile'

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
    // Structure par type
    if (!(TYPES as readonly string[]).includes(f.type)) at(`type invalide « ${f.type} » (procedure | reference | methode | modele)`)
    const parts = f.body.split(/^## /m).slice(1)
    const sec = (re: RegExp) => parts.find((x) => re.test(x.split('\n')[0])) ?? ''
    const count = (s: string, re: RegExp) => (s.match(re) ?? []).length
    const need = (list: [string, RegExp][]) => { for (const [n, re] of list) if (!sec(re)) at(`[${f.type}] section manquante « ${n} »`) }
    if (f.type === 'procedure') {
      need([['Quand utiliser', /quand|when/i], ['Diagnostic rapide', /diagnostic|quick/i], ['Procédure', /proc[ée]dure|steps/i], ['Pièges', /pi[èe]ges|pitfalls/i], ['Vérification', /v[ée]rification|verification/i], ['Fiches liées', /li[ée]es|related/i]])
      const steps = count(sec(/proc[ée]dure|steps/i), /^\d+\. /gm)
      if (steps < 5) at(`procédure : ${steps} étape(s), minimum 5`)
      if (count(sec(/pi[èe]ges|pitfalls/i), /^- /gm) < 3) at('pièges : minimum 3')
      if ((f.liens_internes?.length ?? 0) < 2) at('au moins 2 liens_internes requis')
    } else if (f.type === 'reference') {
      if (!/^\|.+\|\s*$/m.test(f.body) && !/^(- |\d+\. )/m.test(f.body)) at('[reference] doit contenir un tableau ou une liste')
      if (/^## /m.test(f.body)) at('[reference] ne doit pas avoir de sections ## (utiliser le type procedure)')
    } else if (f.type === 'methode') {
      need([['Objectif', /objectif/i], ['Préparation', /pr[ée]paration/i], ['Déroulé', /d[ée]roul[ée]/i], ['Livrables', /livrables/i], ['Pièges', /pi[èe]ges/i]])
      if (!/\d+\s*min/i.test(sec(/d[ée]roul[ée]/i))) at('[methode] le déroulé doit être minuté (ex. « 10 min »)')
      if (count(sec(/pi[èe]ges/i), /^- /gm) < 3) at('[methode] pièges : minimum 3')
    } else if (f.type === 'modele') {
      need([['Contexte d’usage', /contexte/i], ['Texte FR', /texte fr/i], ['Texte EN', /texte en/i]])
      if (count(f.body, /^```template/gm) < 2) at('[modele] deux blocs template requis (FR et EN)')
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
  // Règle de référence : tout t-code, objet, table ou paramètre cité dans une fiche existe dans les données, avec une source (ou verify: true)
  {
    const pm = new Map<string, any>(data.parametres.map((x: any) => [x.name, x]))
    const tm = new Map<string, any>(data.tcodes.map((x: any) => [x.code, x]))
    const om = new Map<string, any>(data.objets.map((x: any) => [x.name, x]))
    const bm = new Map<string, any>(data.tables.map((x: any) => [x.name, x]))
    const cited = new Map<string, { map: Map<string, any>; what: string; by: Set<string> }>()
    const cite = (map: Map<string, any>, what: string, code: string, by: string) => {
      const k = what + ':' + code
      if (!map.has(code)) { errors.push(`${by}: ${what} « ${code} » cité mais absent des données de référence`); return }
      if (!cited.has(k)) cited.set(k, { map, what, by: new Set() }); cited.get(k)!.by.add(by)
    }
    const TBL = /^(USR\d+|UST\d+|USH\d+|USOB[TX](_C)?|AGR_[A-Z0-9_]+|TACTZ?|TSTCA?|TDDAT|PRGN_CUST)$/
    for (const f of fiches) {
      for (const c of f.tcodes ?? []) cite(tm, 't-code', c, f.file)
      for (const c of f.objets ?? []) cite(om, 'objet', c, f.file)
      for (const c of f.tables ?? []) cite(bm, 'table', c, f.file)
      for (const m of f.body.matchAll(/`([^`\s]+)`/g)) {
        const c = m[1]
        if (/^(login|auth|rdisp|rsau|icm|ssl|rfc|gw|snc|sec|abap)\/[a-z0-9_\/.]+$/i.test(c)) cite(pm, 'paramètre', c, f.file)
        else if (/^S_[A-Z0-9_]{2,}$/.test(c) && !/_$/.test(c)) cite(om, 'objet', c, f.file)
        else if (TBL.test(c)) cite(bm, 'table', c, f.file)
      }
    }
    for (const [k, { map, by }] of cited) { const e = map.get(k.split(':').slice(1).join(':')); if (!e.sources?.length && !e.verify) errors.push(`donnée ${k} (citée par ${[...by][0]}) : source ou verify: true requis`); for (const s of e.sources ?? []) if (!ALLOWED_HOSTS.test(s)) errors.push(`donnée ${k}: source non sap.com`) }
  }
  // Arbres de décision et checklists
  const ficheIds = ids
  const refs = (what: string, id: string, fl: string[] = [], tl: string[] = []) => {
    for (const x of fl) if (!ficheIds.has(x)) errors.push(`${what} ${id}: fiche inconnue « ${x} »`)
    for (const x of tl) if (!tc.has(x)) errors.push(`${what} ${id}: t-code absent de tcodes.json « ${x} »`)
  }
  const tid = new Set<string>()
  for (const a of data.arbres as any[]) {
    if (tid.has(a.id)) errors.push('arbre dupliqué ' + a.id); tid.add(a.id)
    if (!a.modes?.length || a.modes.some((m: string) => !(MODES as readonly string[]).includes(m))) errors.push('arbre ' + a.id + ': modes invalides')
    if (!a.nodes?.[a.start]) errors.push('arbre ' + a.id + ': départ introuvable')
    const reach = new Set<string>(); const walkN = (k: string) => { if (reach.has(k)) return; reach.add(k); for (const [, n] of a.nodes[k]?.o ?? []) walkN(n) }; walkN(a.start)
    for (const [k, n] of Object.entries<any>(a.nodes)) {
      if (!reach.has(k)) errors.push(`arbre ${a.id}: nœud inaccessible « ${k} »`)
      if (n.q) { if (!n.o?.length || n.o.length < 2) errors.push(`arbre ${a.id}/${k}: au moins 2 réponses`); for (const [, nx] of n.o ?? []) if (!a.nodes[nx]) errors.push(`arbre ${a.id}/${k}: suite inconnue « ${nx} »`) }
      else if (n.r) { if (!n.fiches?.length) errors.push(`arbre ${a.id}/${k}: une conclusion cite au moins une fiche`); refs('arbre', a.id + '/' + k, n.fiches, n.tcodes) }
      else errors.push(`arbre ${a.id}/${k}: nœud sans question ni conclusion`)
      for (const [name, re] of PATTERNS) { const m = JSON.stringify(n).match(re); if (m) errors.push(`arbre ${a.id}: motif de donnée réelle (${name}) « ${m[0]} »`) }
    }
  }
  for (const m of MODES) if ((data.arbres as any[]).filter((a) => a.modes.includes(m)).length < 6) errors.push(`moins de 6 arbres de décision pour le mode ${m}`)
  const cid = new Set<string>()
  for (const c of data.checklists as any[]) {
    if (cid.has(c.id)) errors.push('checklist dupliquée ' + c.id); cid.add(c.id)
    if (!c.items?.length || c.items.length < 5) errors.push('checklist ' + c.id + ': au moins 5 éléments')
    refs('checklist', c.id, c.fiches)
    if (!c.modes?.length || c.modes.some((m: string) => !(MODES as readonly string[]).includes(m))) errors.push('checklist ' + c.id + ': modes invalides')
  }
  // Matrice SoD, quiz, lexique, équivalences
  const sid = new Set((data.sod as any).fonctions.map((f: any) => f.id))
  for (const k of (data.sod as any).conflits) { if (!sid.has(k.a) || !sid.has(k.b)) errors.push('sod: fonction inconnue ' + k.a + '/' + k.b); if (!['haut', 'moyen'].includes(k.niveau)) errors.push('sod: niveau invalide ' + k.a + '/' + k.b); if (!k.pourquoi || !k.mitigation) errors.push('sod: texte manquant ' + k.a + '/' + k.b) }
  const qids = new Set<string>()
  for (const q of data.quiz as any[]) {
    if (qids.has(q.id)) errors.push('quiz dupliqué ' + q.id); qids.add(q.id)
    if (!Array.isArray(q.o) || q.o.length !== 4 || !Number.isInteger(q.a) || q.a < 0 || q.a > 3) errors.push('quiz ' + q.id + ': 4 réponses et un index valide requis')
    refs('quiz', q.id, q.f ? [q.f] : [])
    for (const [name, re] of PATTERNS) { const m = JSON.stringify(q).match(re); if (m) errors.push(`quiz ${q.id}: motif de donnée réelle (${name}) « ${m[0]} »`) }
  }
  if ((data.quiz as any[]).length < 25) errors.push('moins de 25 questions de quiz')
  for (const l of data.lexique as any[]) { if (!l.t || !l.d) errors.push('lexique: entrée incomplète ' + JSON.stringify(l)); refs('lexique', l.t, l.f ? [l.f] : []) }
  for (const e of data.equivalences as any[]) {
    if (!e.old || !e.new || !e.note_fr) errors.push('équivalence incomplète ' + JSON.stringify(e))
    else if (!e.verify && !/^Simplification List S\/4HANA 20\d\d, élément \d+(\.\d+)+/.test(e.source ?? '')) errors.push(`équivalence ${e.old}: source « Simplification List S/4HANA <année>, élément <n°> » ou verify: true requis`)
  }
  for (const t of data.tcodes) if (!t.code || !t.desc) errors.push('tcodes.json: entrée incomplète ' + JSON.stringify(t))
  const dup = (arr: string[], what: string) => { const s = new Set<string>(); for (const a of arr) { if (s.has(a)) errors.push(`${what} dupliqué « ${a} »`); s.add(a) } }
  dup(data.tcodes.map((x: any) => x.code), 't-code'); dup(data.objets.map((x: any) => x.name), 'objet'); dup(data.tables.map((x: any) => x.name), 'table')
  return { errors, warnings, stats: { fiches: fiches.length, lue: fiches.filter((f) => f.confiance === 'lue').length, recherche: fiches.filter((f) => f.confiance === 'recherche').length, verify: fiches.filter((f) => f.confiance === 'a-verifier').length } }
}
