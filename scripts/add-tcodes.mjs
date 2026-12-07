/* node scripts/add-tcodes.mjs '<json array of {code,desc,group,modes}>' — appends missing t-codes to content/data/tcodes.json */
import fs from 'node:fs'
const f = 'content/data/tcodes.json'
const d = JSON.parse(fs.readFileSync(f, 'utf8'))
for (const t of JSON.parse(process.argv[2])) { if (!d.some((x) => x.code === t.code)) d.push({ code: t.code, desc: t.desc, group: t.group, kind: 'tcode', modes: t.modes }); else console.log('exists', t.code) }
fs.writeFileSync(f, JSON.stringify(d, null, 1) + '\n'); console.log('tcodes', d.length)
