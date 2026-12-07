/* Visual checks: node scripts/shots.mjs <outDir> [widths] [themes]   (needs `npm run build`; uses the installed Chrome)
   Scenarios: home of the 3 modes, library, a fiche, codes, palette open. Prints horizontal overflow per shot. */
import { existsSync, mkdirSync } from 'node:fs'
import { chromium } from 'playwright-core'
import { spawn } from 'node:child_process'
const [out = 'design/checks', widthsArg = '360,390,768,1024,1440', themesArg = 'light,dark'] = process.argv.slice(2)
const FICHE = process.env.FICHE || 'secu-password-policy'
const chrome = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find((p) => existsSync(p))
mkdirSync(out, { recursive: true })
const srv = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--port', '4174', '--strictPort'], { stdio: 'ignore' })
await new Promise((r) => setTimeout(r, 1500))
const browser = await chromium.launch({ executablePath: chrome, headless: true })
let bad = 0
for (const theme of themesArg.split(',')) for (const w of widthsArg.split(',').map(Number)) {
  const ctx = await browser.newContext({ viewport: { width: w, height: w < 768 ? 800 : 900 }, deviceScaleFactor: 1, colorScheme: theme, reducedMotion: 'reduce' })
  const page = await ctx.newPage()
  await page.goto('http://localhost:4174/')
  await page.waitForSelector('#app > *')
  const ack = page.locator('.modal .btn'); if (await ack.count()) await ack.click()
  await page.waitForTimeout(300); const lt = page.locator('.update .btn'); if (await lt.count()) await lt.last().click()
  const setMode = async (i) => { const sel = w >= 1000 ? '.side .mode' : '.seg button'; await page.locator(sel).nth(i).click(); await page.waitForTimeout(150) }
  const shot = async (name) => {
    await page.waitForTimeout(250)
    const f = `${out}/${name}-${w}-${theme}.png`
    await page.screenshot({ path: f, fullPage: process.env.FULL === '1' })
    const ov = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    if (ov > 0) bad++
    console.log(f, ov > 0 ? 'OVERFLOW ' + ov : 'ok')
  }
  const go = async (h) => { await page.evaluate((x) => (location.hash = x), h) }
  for (const [i, m] of ['roles', 'securite', 'grc'].entries()) { await go('/home'); await setMode(i); await shot('home-' + m) }
  await setMode(0)
  await go('/lib'); await shot('library')
  await go('/f/' + FICHE); await shot('fiche')
  await go('/codes'); await shot('codes')
  await go('/home'); await page.keyboard.press('Control+k'); await page.keyboard.type('su53'); await shot('palette')
  await ctx.close()
}
await browser.close(); srv.kill()
console.log(bad ? bad + ' shot(s) overflow' : 'no overflow')
