/* Décodeurs locaux : le texte collé n'est ni stocké, ni envoyé nulle part. Fonctions pures, testées. */

export interface FieldVal { name: string; value: string; meaning?: string }
export interface AuthBlock { object: string; fields: FieldVal[]; rc?: number; line: number }
export interface Meta { objets: { name: string; desc?: string }[]; actvt: { value: string; meaning: string }[] }

export const RC_TEXT: Record<number, string> = {
  0: 'Autorisé.',
  4: 'L’utilisateur a une autorisation pour l’objet, mais pas pour les valeurs contrôlées.',
  12: 'Aucune autorisation pour l’objet.',
  16: 'Aucun profil dans le maître utilisateur.',
}
export const rcText = (rc: number) => RC_TEXT[rc] ?? 'Autre code retour : voir l’aide de l’instruction AUTHORITY-CHECK.'

const FIELD = /^[A-Z][A-Z0-9_]{1,10}$/
const OBJ_LABEL = /(?:objet(?:\s+d['’]autorisation)?|authori[sz]ation\s+object|object)\s*[:=]?\s+([A-Z][A-Z0-9_/]{2,})\b/i
const RC_RE = /(?:\bRC|code\s+retour|return\s+code)\s*[=:]?\s*(\d+)/i
const SKIP = new Set(['RC', 'FIELD', 'VALUE', 'CHAMP', 'VALEUR', 'OBJECT', 'OBJET', 'TEXT', 'TEXTE'])

const pairsIn = (line: string): FieldVal[] => {
  const out: FieldVal[] = []
  for (const m of line.matchAll(/\b([A-Z][A-Z0-9_]{1,10})\s*=\s*([^\s,;=][^=;]*?)(?=\s+[A-Z][A-Z0-9_]{1,10}\s*=|\s+RC\b|;|$)/g)) if (!SKIP.has(m[1])) out.push({ name: m[1], value: m[2].trim() })
  return out
}

/** Reads text pasted from SU53, STAUTHTRACE or a typed list "OBJET CHAMP=VALEUR RC n". */
export function parseAuth(text: string, meta: Meta): AuthBlock[] {
  const known = new Set(meta.objets.map((o) => o.name))
  const blocks: AuthBlock[] = []
  let cur: AuthBlock | null = null
  const lines = text.replace(/\r/g, '').split('\n')
  lines.forEach((raw, idx) => {
    const line = raw.trim()
    if (!line) return
    const rc = line.match(RC_RE)
    const lab = line.match(OBJ_LABEL)
    const first = line.split(/[\s:=]+/)[0]
    const startsObj = lab ? lab[1].toUpperCase() : known.has(first) ? first : /^[A-Z][A-Z0-9]*_[A-Z0-9_]+$/.test(first) && pairsIn(line.slice(first.length)).length ? first : null
    if (startsObj) {
      cur = { object: startsObj, fields: [], line: idx + 1 }
      blocks.push(cur)
      const rest = lab ? line.slice((lab.index ?? 0) + lab[0].length) : line.slice(first.length)
      cur.fields.push(...pairsIn(rest))
      if (rc) cur.rc = Number(rc[1])
      return
    }
    if (!cur) return
    if (rc && !/^[A-Z]/.test(line.replace(RC_RE, '').trim())) { cur.rc = Number(rc[1]); return }
    const pr = pairsIn(line)
    if (pr.length) cur.fields.push(...pr)
    else {
      const m = line.match(/^([A-Z][A-Z0-9_]{1,10})(?:\s*:\s*|\s{2,}|\t+|\s+)(\S.*)$/)
      if (m && FIELD.test(m[1]) && !SKIP.has(m[1])) cur.fields.push({ name: m[1], value: m[2].trim() })
    }
    if (rc) cur.rc = Number(rc[1])
  })
  for (const b of blocks) for (const f of b.fields) if (f.name === 'ACTVT') f.meaning = actvtMeaning(f.value, meta.actvt)
  return blocks
}

export function actvtMeaning(value: string, table: { value: string; meaning: string }[]): string | undefined {
  const parts = value.split(/\s*(?:,|\bou\b|\bor\b|\+)\s*|\s+/).filter(Boolean)
  const out = parts.map((p) => {
    if (p === '*') return '* = toutes les activités'
    const v = /^\d$/.test(p) ? '0' + p : p
    const hit = table.find((a) => a.value === v)
    return hit ? `${hit.value} = ${hit.meaning}` : ''
  }).filter(Boolean)
  return out.length ? out.join(' ; ') : undefined
}

/** Text proposed for a ticket: objects and values that fail (RC != 0) or, when no RC is present, all of them. */
export function summarize(blocks: AuthBlock[]): string {
  const withRc = blocks.some((b) => b.rc !== undefined)
  const sel = withRc ? blocks.filter((b) => b.rc !== undefined && b.rc !== 0) : blocks
  if (!sel.length) return ''
  return sel.map((b) => `${b.object}${b.rc !== undefined ? ' (RC ' + b.rc + ')' : ''} : ` + (b.fields.map((f) => `${f.name}=${f.value}`).join(', ') || 'valeurs non lues')).join('\n')
}

/* ---- Décodeur de valeurs ---- */
export interface Decoded { title: string; lines: string[]; verify?: boolean; fiches?: string[] }

export function decodeUflag(n: number): Decoded {
  const bits: [number, string][] = [[32, 'Verrou global posé par un administrateur (ou administration centrale)'], [64, 'Verrou posé localement par un administrateur'], [128, 'Verrou après des tentatives de connexion échouées']]
  const hit = bits.filter(([b]) => (n & b) === b).map(([, t]) => t)
  const rest = n & ~(32 | 64 | 128)
  const lines = n === 0 ? ['Utilisateur non verrouillé.'] : hit.slice()
  if (rest) lines.push(`Part non décodée : ${rest} (autre valeur de UFLAG)`)
  if (n & 128) lines.push('Un verrou de mots de passe (128) ne bloque pas à lui seul les autres verrous : ne déverrouillez pas un compte qui porte aussi 32 ou 64.')
  return { title: `USR02-UFLAG = ${n}`, lines, fiches: ['locked', 'secu-password-policy'] }
}

const USTYP: Record<string, string> = { A: 'Dialogue', B: 'Système', C: 'Communication', L: 'Référence', S: 'Service' }
export function decodeUstyp(v: string): Decoded | null {
  const t = USTYP[v.toUpperCase()]
  return t ? { title: `USR02-USTYP = ${v.toUpperCase()}`, lines: [t], fiches: ['user-types', 'secu-technical-users'] } : null
}

const HTTP: Record<number, [string, string[]]> = {
  400: ['Requête incorrecte', ['La requête est mal formée : paramètres, URL ou contenu invalides.']],
  401: ['Non authentifié', ['Identifiants absents, invalides ou session expirée. Vérifiez aussi que l’utilisateur n’est pas verrouillé.']],
  403: ['Accès refusé', ['Authentifié mais non autorisé. Pistes : trace d’autorisation pendant l’appel (valeurs par défaut de l’application, rôle), service ICF ou OData non autorisé pour l’utilisateur.']],
  404: ['Ressource introuvable', ['Pistes : service OData non activé ou mal nommé, service ICF inactif, URL erronée, application absente du système.']],
  405: ['Méthode non autorisée', ['La méthode HTTP (GET, POST…) n’est pas acceptée par cette ressource.']],
  408: ['Délai dépassé', ['Le serveur a attendu trop longtemps la requête.']],
  500: ['Erreur interne du serveur', ['Erreur côté serveur : consultez le journal d’erreurs de la passerelle et l’onglet Réseau du navigateur pour le détail.']],
  502: ['Mauvaise passerelle', ['Un composant intermédiaire a reçu une réponse invalide du serveur amont.']],
  503: ['Service indisponible', ['Serveur surchargé, arrêté ou en maintenance : contrôlez l’état du serveur d’applications.']],
  504: ['Délai de la passerelle dépassé', ['Un composant intermédiaire n’a pas reçu de réponse à temps.']],
}
export function decodeHttp(n: number): Decoded | null {
  const h = HTTP[n]
  if (!h) return null
  const fiches = n === 403 ? ['app-fails', 'trace'] : n === 404 ? ['odata-activate', 'secu-icf-services'] : n === 401 ? ['locked'] : ['fiori-debug']
  return { title: `HTTP ${n} · ${h[0]}`, lines: [...h[1], 'Les pistes SAP ci-dessus sont à vérifier selon votre contexte.'], fiches }
}

export type ValueKind = 'actvt' | 'uflag' | 'ustyp' | 'http' | 'rc'
export function decodeValue(kind: ValueKind, input: string, meta: Meta): Decoded | null {
  const v = input.trim()
  if (!v) return null
  if (kind === 'actvt') { const m = actvtMeaning(v, meta.actvt); return m ? { title: 'ACTVT ' + v, lines: m.split(' ; '), fiches: ['ref-actvt'] } : { title: 'ACTVT ' + v, lines: ['Valeur absente de la table de référence de l’application.'] } }
  if (kind === 'uflag') return /^\d+$/.test(v) ? decodeUflag(Number(v)) : null
  if (kind === 'ustyp') return decodeUstyp(v)
  if (kind === 'http') return /^\d{3}$/.test(v) ? decodeHttp(Number(v)) ?? { title: 'HTTP ' + v, lines: ['Code non détaillé ici : voir la norme HTTP.'] } : null
  if (kind === 'rc') return /^\d+$/.test(v) ? { title: 'Code retour ' + v, lines: [rcText(Number(v))], fiches: ['ref-check-flow', 'trace'] } : null
  return null
}
