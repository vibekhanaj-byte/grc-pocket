/* node scripts/enrich-data.mjs — ajoute les codes manquants révélés par la règle de validation et attache à chaque code cité
   une source (URL sap.com) : source propre si elle est connue, sinon les sources des fiches de niveau lue/recherche qui le citent
   (champ via: "fiches"), sinon verify: true. À relancer après l'ajout d'une fiche. */
import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]))
const rd = (n) => JSON.parse(fs.readFileSync(`content/data/${n}.json`, 'utf8'))
const wr = (n, d) => fs.writeFileSync(`content/data/${n}.json`, JSON.stringify(d, null, 1) + '\n')
const U = {
  solman: 'https://help.sap.com/docs/r/bdd095d01c7941c8b5d4c27e04da7315/7.2.09/en-US/29e9d5f2debd4126baa2fd36ebaad426.html',
  authchk: 'https://help.sap.com/docs/ABAP_PLATFORM_NEW/c6e6d078ab99452db94ed7b3b7bbcccf/4ca0ac7a68243b9ee10000000a42189b.html?locale=en-US',
  terms: 'https://learning.sap.com/courses/exploring-the-authorization-concept-for-sap-s-4hana-and-sap-business-suite/explaining-elements-and-terminology-of-the-abap-authorization-concept',
  tables: 'https://help.sap.com/docs/SUPPORT_CONTENT/basis/3354611388.html',
  trouble: 'https://learning.sap.com/courses/exploring-the-authorization-concept-for-sap-s-4hana-and-sap-business-suite/troubleshouting-authorization-checks',
  nw750: 'https://help.sap.com/docs/SAP_NETWEAVER_750/f7dd32926c1c4fcf889a4303d833a22b/4ac3f18f8c352470e10000000a42189c.html',
  stdroles: 'https://learning.sap.com/courses/exploring-the-authorization-concept-for-sap-s-4hana-and-sap-business-suite/creating-standard-roles',
  disable: 'https://help.sap.com/doc/saphelp_nw75/7.5.5/en-US/52/671463439b11d1896f0000e8322d00/content.htm',
  bizroles: 'https://learning.sap.com/courses/exploring-the-authorization-concept-for-sap-fiori-on-sap-s-4hana/creating-business-roles-for-sap-fiori-content',
  trace: 'https://help.sap.com/doc/saphelp_nw74/7.4.16/en-US/ca/c80adc77a440e0a855364a4267079f/content.htm',
}
const ADD = {
  tcodes: [
    { code: 'SE16', desc: 'Data Browser', group: 'Tables', kind: 'tcode', modes: ['roles', 'securite'], sources: [U.tables] },
    { code: 'SM19', desc: 'Security Audit Log configuration (older)', group: 'Audit', kind: 'tcode', modes: ['securite'] },
    { code: 'SM20', desc: 'Security Audit Log analysis (older)', group: 'Audit', kind: 'tcode', modes: ['securite'] },
    { code: 'RSUSR070', desc: 'Roles by complex selection criteria (also lists SAP role templates)', group: 'SUIM', kind: 'report', modes: ['roles'], sources: [U.stdroles] },
    { code: 'AUTH_SWITCH_OBJECTS', desc: 'Global deactivation of authorization checks for chosen objects', group: 'Authorizations', kind: 'tcode', modes: ['securite', 'roles'], sources: [U.disable] },
    { code: 'PRGN_COMPARE_ROLE_MENU', desc: 'Find roles to update after a Fiori catalog change', group: 'Fiori', kind: 'report', modes: ['roles'], sources: [U.bizroles] },
    { code: 'PFCG_TIME_DEPENDENCY', desc: 'Apply role validity dates (user comparison)', group: 'PFCG', kind: 'report', modes: ['roles'] },
    { code: 'STUSOBTRACE', desc: 'Long-term authorization trace by object, cross-client', group: 'Trace', kind: 'tcode', modes: ['roles', 'securite'], sources: [U.trace] },
  ],
  objets: [
    { name: 'S_ICF_ADM', area: 'Basis', desc: 'ICF administration', sources: [U.solman] },
    { name: 'S_PATH', area: 'Basis', desc: 'File system access via ABAP (authorization groups for paths)', sources: [U.solman] },
    { name: 'S_RAL_CFG', area: 'Basis', desc: 'Read Access Logging configuration' },
    { name: 'S_TABU_CLI', area: 'Basis', desc: 'Cross-client table maintenance', sources: [U.authchk] },
    { name: 'S_TABU_LIN', area: 'Basis', desc: 'Row-level table access (organizational criteria)', sources: [U.authchk] },
  ],
  tables: [
    { name: 'TACT', desc: 'All possible activities (ACTVT)', sources: [U.terms] },
    { name: 'TACTZ', desc: 'Valid activities per authorization object', sources: [U.terms] },
    { name: 'USOBT', desc: 'SAP defaults: transaction to authorization object', sources: [U.tables] },
    { name: 'USOBX', desc: 'SAP defaults: check indicators per transaction', sources: [U.tables] },
    { name: 'TSTCA', desc: 'Authorization objects assigned to a transaction' },
  ],
  parametres: [
    { name: 'auth/su53_buffer_entries', desc: 'Size of the SU53 buffer of failed authorization checks', sources: [U.trouble] },
    { name: 'login/fails_to_session_end', desc: 'Failed logons before the session is closed', sources: [U.nw750] },
  ],
}
const keyOf = { tcodes: 'code', objets: 'name', tables: 'name', parametres: 'name' }
const data = {}
for (const k of Object.keys(keyOf)) { data[k] = rd(k); for (const a of ADD[k]) if (!data[k].some((x) => x[keyOf[k]] === a[keyOf[k]])) data[k].push(a) }
// citations
const fiches = walk('content').filter((f) => f.endsWith('.md') && !f.endsWith('COVERAGE.md') && !f.includes(`${path.sep}data${path.sep}`)).map((f) => { const m = matter(fs.readFileSync(f, 'utf8')); return { ...m.data, body: m.content } })
const rank = { lue: 0, recherche: 1, 'a-verifier': 2 }
const citing = (code, fm) => fiches.filter((f) => (f[fm] ?? []).includes(code) || f.body.includes('`' + code + '`'))
for (const [k, fm] of [['tcodes', 'tcodes'], ['objets', 'objets'], ['tables', 'tables'], ['parametres', 'parametres']]) {
  for (const e of data[k]) {
    const c = e[keyOf[k]]; const cs = citing(c, fm)
    if (!cs.length) continue
    if (e.sources?.length) { continue }
    const good = cs.filter((f) => f.confiance !== 'a-verifier' && f.sources?.length).sort((a, b) => rank[a.confiance] - rank[b.confiance])
    if (good.length) { e.sources = [...new Set(good.flatMap((f) => f.sources))].slice(0, 2); e.via = "fiches" } else e.verify = true
  }
  wr(k, data[k])
}
console.log(Object.fromEntries(Object.entries(data).map(([k, v]) => [k, { n: v.length, sourced: v.filter((e) => e.sources?.length).length, verify: v.filter((e) => e.verify).length }])))
