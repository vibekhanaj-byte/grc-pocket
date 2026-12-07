import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'
const out = path.resolve(import.meta.dirname, '../public/icons')
fs.mkdirSync(out, { recursive: true })
// Console mark of the reference design: three trace lines + green RC 0 dot on ink blue
const svg = (pad: number) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
<rect width="512" height="512" fill="#0a1020"/>
<g transform="translate(256 256) scale(${1 - pad}) translate(-256 -256)">
<rect x="56" y="56" width="400" height="400" rx="100" fill="#111a2e"/>
<path d="M144 176h224M144 256h144M144 336h176" stroke="#22d3ee" stroke-width="38" stroke-linecap="round" fill="none"/>
<circle cx="368" cy="336" r="38" fill="#34d399"/>
</g></svg>`
const jobs: [string, number, number][] = [['icon-192.png', 192, 0], ['icon-512.png', 512, 0], ['icon-maskable-512.png', 512, 0.2], ['apple-touch-icon.png', 180, 0.08]]
for (const [n, size, pad] of jobs) await sharp(Buffer.from(svg(pad))).resize(size, size).png().toFile(path.join(out, n))
fs.writeFileSync(path.join(out, 'favicon.svg'), svg(0))
console.log('icons ok')
