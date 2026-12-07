import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'
const out = path.resolve(import.meta.dirname, '../public/icons')
fs.mkdirSync(out, { recursive: true })
// Survey-map mark: contour rings + route pin on the dark sea colour
const svg = (pad: number) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
<rect width="512" height="512" fill="#13242e"/>
<g transform="translate(256 256) scale(${1 - pad}) translate(-256 -256)" fill="none" stroke-linecap="round">
<circle cx="256" cy="256" r="190" stroke="#bfe3ee" stroke-width="10" opacity=".35"/>
<circle cx="256" cy="256" r="140" stroke="#bfe3ee" stroke-width="10" opacity=".55"/>
<circle cx="256" cy="256" r="90" stroke="#bfe3ee" stroke-width="10" opacity=".8"/>
<path d="M256 120c-48 0-84 36-84 82 0 62 84 150 84 150s84-88 84-150c0-46-36-82-84-82z" fill="#d6127e" stroke="#fbfbf2" stroke-width="12"/>
<path d="m222 204 26 26 46-52" stroke="#fbfbf2" stroke-width="22" stroke-linejoin="round"/>
</g></svg>`
const jobs: [string, number, number][] = [['icon-192.png', 192, 0], ['icon-512.png', 512, 0], ['icon-maskable-512.png', 512, 0.2], ['apple-touch-icon.png', 180, 0.08]]
for (const [n, size, pad] of jobs) await sharp(Buffer.from(svg(pad))).resize(size, size).png().toFile(path.join(out, n))
fs.writeFileSync(path.join(out, 'favicon.svg'), svg(0))
console.log('icons ok')
