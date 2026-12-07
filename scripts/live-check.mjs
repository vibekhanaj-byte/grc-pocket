/* node scripts/live-check.mjs [url]  — loads the deployed app on a mobile viewport, waits for the service worker, goes offline, reloads. */
import { existsSync } from 'node:fs'
import { chromium } from 'playwright-core'
const url = process.argv[2] || 'https://vibekhanaj-byte.github.io/grc-pocket/'
const chrome = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find((p) => existsSync(p))
const browser = await chromium.launch({ executablePath: chrome, headless: true })
const ctx = await browser.newContext({ viewport: { width: 390, height: 780 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true })
const page = await ctx.newPage()
const errs = []; page.on('pageerror', (e) => errs.push(String(e)))
const bad = []; page.on('response', (r) => { if (r.status() >= 400) bad.push(r.status() + ' ' + r.url()) })
const ext = []; page.on('request', (r) => { const u = r.url(); if (!u.startsWith(url) && !u.startsWith('data:') && !u.startsWith('blob:')) ext.push(u) })
await page.goto(url, { waitUntil: 'networkidle' })
if (await page.locator('.modal .btn').count()) await page.click('.modal .btn')
const sw = await page.evaluate(async () => { const r = await navigator.serviceWorker.ready; return r.active?.scriptURL })
const man = await page.evaluate(async () => { const l = document.querySelector('link[rel=manifest]'); const j = await (await fetch(l.href)).json(); return { href: l.href, start: j.start_url, scope: j.scope, icons: j.icons.map((i) => new URL(i.src, l.href).href) } })
const iconStatus = []; for (const i of man.icons) iconStatus.push((await ctx.request.get(i)).status())
await page.waitForTimeout(2500)
await page.screenshot({ path: 'design/checks/live-online.png' })
await ctx.setOffline(true)
await page.reload({ waitUntil: 'domcontentloaded' })
await page.waitForTimeout(1500)
const offlineOk = (await page.locator('body').innerText()).length > 100
await page.evaluate(() => (location.hash = '/f/user-types')); await page.waitForTimeout(500)
const fiche = (await page.locator('.doc, article').first().innerText().catch(() => '')).length
await page.screenshot({ path: 'design/checks/live-offline.png' })
console.log(JSON.stringify({ url, sw, manifest: man, iconStatus, offlineOk, ficheChars: fiche, http4xx: bad, external: ext, errors: errs }, null, 1))
await browser.close()
