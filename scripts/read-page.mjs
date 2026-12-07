/* Reads ONE public page with a headless browser and saves its main text to sources-cache/.
   node scripts/read-page.mjs <url> [name]      Rules: one page at a time, >=3 s between requests, no crawl, login pages are skipped. */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { chromium } from 'playwright-core'
const [url, nameArg] = process.argv.slice(2)
if (!url || !/^https:\/\/([a-z0-9-]+\.)*sap\.com\//i.test(url)) { console.error('usage: node scripts/read-page.mjs <https://…sap.com/… url> [name]'); process.exit(2) }
const dir = new URL('../sources-cache/', import.meta.url); mkdirSync(dir, { recursive: true })
const stamp = new URL('.last', dir)
const last = existsSync(stamp) ? +readFileSync(stamp, 'utf8') : 0
const wait = 3200 - (Date.now() - last); if (wait > 0) await new Promise((r) => setTimeout(r, wait))
writeFileSync(stamp, String(Date.now()))
const chrome = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find((p) => existsSync(p))
const browser = await chromium.launch({ executablePath: chrome, headless: true })
const page = await (await browser.newContext({ viewport: { width: 1400, height: 1000 }, locale: 'en-US' })).newPage()
let code = 0
try {
  const resp = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 })
  await page.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => {})
  const status = resp?.status() ?? 0
  const final = page.url()
  if (status >= 400) { console.log(`SKIP http ${status}`); code = 1 }
  else if (/accounts\.sap\.com|login|signin|authenticate/i.test(new URL(final).host + new URL(final).pathname)) { console.log('SKIP login required: ' + final); code = 1 }
  else {
    await page.waitForFunction(() => { const e = document.querySelector('article, main, [role=main], .markdown-body, #content, .content'); return e && e.innerText.trim().length > 300 }, null, { timeout: 15000 }).catch(() => {})
    const out = await page.evaluate(() => {
      const kill = 'nav, header, footer, aside, script, style, noscript, [role=navigation], [role=banner], [role=contentinfo], [class*=cookie], [id*=cookie], [class*=breadcrumb]'
      const cand = ['article', '[role=main]', 'main', '.markdown-body', '#content', '.content'].map((s) => document.querySelector(s)).filter(Boolean)
      let root = cand.sort((a, b) => b.innerText.length - a.innerText.length)[0] ?? document.body
      root = root.cloneNode(true); root.querySelectorAll(kill).forEach((e) => e.remove())
      // the clone is detached, so innerText is unavailable: use textContent with block breaks
      root.querySelectorAll('p,li,h1,h2,h3,h4,h5,tr,pre,br,div').forEach((e) => e.append('\n'))
      return { title: document.title, text: root.textContent.replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim() }
    })
    if (out.text.length < 200) { console.log('EMPTY (' + out.text.length + ' chars) — page not readable'); code = 1 }
    else {
      const slug = (nameArg || new URL(final).pathname.split('/').filter(Boolean).slice(-2).join('-')).replace(/[^a-z0-9._-]+/gi, '_').slice(0, 80)
      const file = new URL(slug + '.txt', dir)
      writeFileSync(file, `URL: ${final}\nTITLE: ${out.title}\nREAD: ${new Date().toISOString()}\n\n${out.text}\n`)
      console.log(`OK ${out.text.length} chars → sources-cache/${slug}.txt\nTITLE: ${out.title}`)
    }
  }
} catch (e) { console.log('FAIL ' + String(e).split('\n')[0]); code = 1 }
await browser.close(); process.exit(code)
