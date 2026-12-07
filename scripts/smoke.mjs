/* Browser smoke test: node scripts/smoke.mjs  (needs `npm run build` first; uses the installed Chrome) */
import { existsSync } from 'node:fs'
import { chromium } from 'playwright-core'
import { spawn } from 'node:child_process'

const chrome = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find((p) => existsSync(p))
const srv = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--port', '4173', '--strictPort'], { stdio: 'ignore' })
await new Promise((r) => setTimeout(r, 1500))
const fails = []
const browser = await chromium.launch({ executablePath: chrome, headless: true })
const ctx = await browser.newContext({ viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true })
const page = await ctx.newPage()
const errs = []; page.on('pageerror', (e) => errs.push(String(e))); page.on('console', (m) => m.type() === 'error' && errs.push(m.text()))
const reqs = []; page.on('request', (r) => { const u = r.url(); if (!u.startsWith('http://localhost:4173') && !u.startsWith('data:') && !u.startsWith('blob:')) reqs.push(u) })
await page.goto('http://localhost:4173/')
await page.waitForSelector('.modal')
await page.click('.modal .btn')
const overflow = async (name) => { const o = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth); if (o > 0) fails.push(`${name}: horizontal overflow ${o}px`) }
const small = async (name) => { const bad = await page.evaluate(() => [...document.querySelectorAll('a,button,input,select,textarea')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && (r.height < 43.5 || r.width < 43.5) && !e.closest('.doc') && !(e.matches('input[type=checkbox]')) && !e.hidden && getComputedStyle(e).visibility !== 'hidden' }).map((e) => (e.textContent || e.id || e.tagName).trim().slice(0, 20) + ' ' + Math.round(e.getBoundingClientRect().width) + 'x' + Math.round(e.getBoundingClientRect().height))); if (bad.length) fails.push(`${name}: small targets ${bad.join(' | ')}`) }
for (const r of ['/home', '/lib', '/codes', '/saved', '/mine', '/settings', '/f/user-types', '/f/tpl-sod', '/f/ref-objects', '/f/critical', '/trees', '/lib/pfcg']) {
  await page.evaluate((h) => (location.hash = h), r); await page.waitForTimeout(150)
  await overflow(r); await small(r)
}
await page.evaluate(() => (location.hash = '/home')); await page.waitForTimeout(150)
await page.click('.mtop .ibtn[aria-label="Rechercher"]'); await page.waitForSelector('.pal input')
await page.fill('.pal input', 'tuile'); await page.waitForTimeout(300)
if (!(await page.locator('.pr').count())) fails.push('palette "tuile" returned nothing'); await overflow('palette'); await small('palette')
if (!(await page.locator('.pr mark').count())) fails.push('no highlight in palette')
await page.fill('.pal input', '/UI2/FLIA'); await page.waitForTimeout(300)
if (!(await page.locator('.pr .k', { hasText: 'CODE' }).count())) fails.push('exact code not found')
await page.keyboard.press('Escape'); await page.waitForTimeout(100)
if (await page.locator('.pal').count()) fails.push('Escape did not close the palette')
await page.keyboard.press('Control+k'); await page.waitForSelector('.pal input'); await page.keyboard.press('Escape')
await page.screenshot({ path: process.env.SHOT || 'design/checks/smoke.png' })
if (reqs.length) fails.push('external requests: ' + reqs.join(', '))
if (errs.length) fails.push('console errors: ' + errs.join(' | '))
await browser.close(); srv.kill()
console.log(fails.length ? 'FAIL\n' + fails.join('\n') : 'smoke OK')
process.exit(fails.length ? 1 : 0)
