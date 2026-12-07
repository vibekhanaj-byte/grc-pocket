/* Screenshots: node scripts/shots.mjs <outDir> [routes comma-sep] [widths comma-sep] [themes light,dark]
   Needs `npm run build`. Uses the installed Chrome/Edge. */
import { existsSync, mkdirSync } from 'node:fs'
import { chromium } from 'playwright-core'
import { spawn } from 'node:child_process'
const [out = 'shots', routesArg = '/home', widthsArg = '360', themesArg = 'light'] = process.argv.slice(2)
const chrome = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find((p) => existsSync(p))
mkdirSync(out, { recursive: true })
const srv = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--port', '4174', '--strictPort'], { stdio: 'ignore' })
await new Promise((r) => setTimeout(r, 1500))
const browser = await chromium.launch({ executablePath: chrome, headless: true })
for (const theme of themesArg.split(',')) for (const w of widthsArg.split(',').map(Number)) {
  const ctx = await browser.newContext({ viewport: { width: w, height: w < 768 ? 800 : 900 }, deviceScaleFactor: 1, colorScheme: theme, reducedMotion: 'reduce' })
  const page = await ctx.newPage()
  await page.addInitScript(() => localStorage.setItem('shots', '1'))
  await page.goto('http://localhost:4174/')
  await page.waitForSelector('#app > *')
  const ack = page.locator('.modal .btn'); if (await ack.count()) await ack.click(); await page.waitForTimeout(400); const lt = page.locator('.update .btn'); if (await lt.count()) await lt.last().click()
  for (const r of routesArg.split(',')) {
    await page.evaluate((h) => (location.hash = h), '/' + r.replace(/^\/+/, '')); await page.waitForTimeout(250)
    const name = `${out}/${r.replace(/[^a-z0-9]+/gi, '_').replace(/^_|_$/g, '')}-${w}-${theme}.png`
    await page.screenshot({ path: name, fullPage: process.env.FULL === '1' })
    const ov = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    console.log(name, ov > 0 ? 'OVERFLOW ' + ov : 'ok')
  }
  await ctx.close()
}
await browser.close(); srv.kill()
