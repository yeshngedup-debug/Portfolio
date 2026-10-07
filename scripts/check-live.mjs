/**
 * Diagnostic capture of the DEPLOYED site (not localhost).
 *
 * The fidelity gate runs against a local production build, so it can
 * pass while the deployment itself renders differently. This script
 * opens the live URL, records every console message, request failure
 * and page error, and screenshots full page + viewport at 1440x900
 * and 375x812 so the result is inspectable by eye.
 */
import { chromium } from '@playwright/test'
import { mkdirSync } from 'node:fs'
import { join } from 'node:path'

const URL = process.env.CHECK_URL ?? 'https://y3n0portfolio.vercel.app'
const OUT = join(process.cwd(), 'test-results', 'live-check')
mkdirSync(OUT, { recursive: true })

const log = []
const record = (line) => {
  log.push(line)
  console.log(line)
}

const browser = await chromium.launch()

for (const vp of [
  { name: 'desktop-1440x900', width: 1440, height: 900 },
  { name: 'mobile-375x812', width: 375, height: 812 },
]) {
  const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } })
  const page = await context.newPage()

  page.on('console', (msg) => {
    if (msg.type() === 'error' || msg.type() === 'warning') {
      record(`[console.${msg.type()}] ${vp.name}: ${msg.text()}`)
    }
  })
  page.on('requestfailed', (req) => {
    record(`[requestfailed] ${vp.name}: ${req.url()} — ${req.failure()?.errorText}`)
  })
  page.on('response', (res) => {
    if (res.status() >= 400) record(`[http ${res.status()}] ${vp.name}: ${res.url()}`)
  })
  page.on('pageerror', (err) => record(`[pageerror] ${vp.name}: ${err.message}`))

  record(`--- navigating ${vp.name} → ${URL}`)
  await page.goto(URL, { waitUntil: 'load', timeout: 60_000 })
  await page.waitForTimeout(6_000)

  // Inspect what actually rendered: text content, computed background,
  // and whether the key sections resolved (404s / empty nodes).
  const probe = await page.evaluate(() => {
    const body = document.body
    const cs = getComputedStyle(body)
    const missing = []
    for (const sel of ['#main', '#Services', '#Works', '#About', '#Contact', 'header', 'footer']) {
      const el = document.querySelector(sel)
      if (!el) missing.push(sel)
    }
    const sheets = [...document.styleSheets].map((s) => {
      try {
        return { href: s.href, rules: s.cssRules?.length ?? 0, blocked: false }
      } catch {
        return { href: s.href, rules: -1, blocked: true }
      }
    })
    const nodes = document.querySelectorAll('*').length
    const hero = document.querySelector('#main')?.textContent?.trim().slice(0, 80) ?? null
    return {
      title: document.title,
      readyState: document.readyState,
      bodyBackground: cs.backgroundColor,
      bodyColor: cs.color,
      totalNodes: nodes,
      missing,
      sheets,
      firstText: body.innerText.trim().slice(0, 200),
      mainPreview: hero,
      scripts: [...document.scripts].map((s) => s.src).filter(Boolean).length,
      scriptsFailed: [...document.scripts].filter((s) => s.src && !s.nonce && !s.tagName).length,
    }
  })

  record(`[probe] ${vp.name}: ${JSON.stringify(probe, null, 2)}`)

  await page.screenshot({ path: join(OUT, `${vp.name}-viewport.png`) })
  await page.screenshot({ path: join(OUT, `${vp.name}-full.png`), fullPage: true })

  await context.close()
}

await browser.close()

record(`--- done: screenshots in ${OUT}`)
