/**
 * Post-deploy gate for the LIVE site (not localhost).
 *
 * The fidelity gate runs against a local production build, so it can pass
 * while the deployment itself is broken — which is exactly what happened
 * when Vercel served only `public/` and 404'd every route. This script opens
 * the live URL and fails loudly on: HTTP errors, console/page errors, missing
 * sections, an unstyled or empty document, and a missing pageview beacon.
 *
 * Two details that are load-bearing rather than cosmetic:
 *
 * - Vercel's collector bails on `navigator.webdriver || ua.includes("Headless")`,
 *   and Playwright sets both. Without masking them this script would report a
 *   permanently missing analytics beacon (a false negative).
 * - The footer is deliberately a <div>, not a <footer> — see footer.tsx — so
 *   it is detected by its content ("Local time") rather than by tag name.
 *
 * Screenshots land in test-results/live-check/.
 *
 *   node scripts/check-live.mjs
 */
import { chromium } from '@playwright/test'
import { mkdirSync } from 'node:fs'
import { join } from 'node:path'

const TARGET = process.env.CHECK_URL ?? 'https://y3n0portfolio.vercel.app'
const OUT = join(process.cwd(), 'test-results', 'live-check')
mkdirSync(OUT, { recursive: true })

// No "Headless" substring: the analytics script checks for it explicitly.
const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36'

const log = []
const failures = []
const record = (line) => {
  log.push(line)
  console.log(line)
}
const fail = (line) => {
  failures.push(line)
  record(`[FAIL] ${line}`)
}

const browser = await chromium.launch()

for (const vp of [
  { name: 'desktop-1440x900', width: 1440, height: 900 },
  { name: 'mobile-375x812', width: 375, height: 812 },
]) {
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    userAgent: UA,
  })
  const page = await context.newPage()

  await page.addInitScript(() => {
    Object.defineProperty(Navigator.prototype, 'webdriver', { get: () => undefined })
  })

  page.on('console', (msg) => {
    if (msg.type() === 'error' || msg.type() === 'warning') {
      fail(`console.${msg.type()} ${vp.name}: ${msg.text()}`)
    }
  })
  page.on('requestfailed', (req) => {
    fail(`requestfailed ${vp.name}: ${req.url()} — ${req.failure()?.errorText}`)
  })
  page.on('response', (res) => {
    if (res.status() >= 400) fail(`http ${res.status()} ${vp.name}: ${res.url()}`)
  })
  page.on('pageerror', (err) => fail(`pageerror ${vp.name}: ${err.message}`))

  // The collector posts to a deployment-scoped path like /<id>/view, so match
  // on the final segment rather than on "insights"/"analytics".
  const beacons = []
  page.on('request', (req) => {
    if (req.method() !== 'POST') return
    const path = new URL(req.url()).pathname
    if (/(\/view|\/event|\/session)$/.test(path)) {
      beacons.push({ path, body: req.postData() })
    }
  })

  record(`--- navigating ${vp.name} → ${TARGET}`)
  await page.goto(TARGET, { waitUntil: 'load', timeout: 60_000 })
  await page.waitForTimeout(6_000)

  // Inspect what actually rendered: text content, computed background,
  // and whether the key sections resolved (404s / empty nodes).
  const probe = await page.evaluate(() => {
    const body = document.body
    const cs = getComputedStyle(body)
    const missing = []
    // `footer` is intentionally absent as a tag — see footer.tsx.
    for (const sel of ['#main', '#Services', '#Works', '#About', '#Contact', 'header']) {
      if (!document.querySelector(sel)) missing.push(sel)
    }
    // innerText honours text-transform, and this label is uppercase.
    if (!/local time/i.test(body.innerText)) missing.push('footer (content)')
    const sheets = [...document.styleSheets].map((s) => {
      try {
        return { href: s.href, rules: s.cssRules?.length ?? 0, blocked: false }
      } catch {
        return { href: s.href, rules: -1, blocked: true }
      }
    })
    return {
      title: document.title,
      readyState: document.readyState,
      bodyBackground: cs.backgroundColor,
      bodyColor: cs.color,
      totalNodes: document.querySelectorAll('*').length,
      missing,
      sheets,
      firstText: body.innerText.trim().slice(0, 200),
      mainPreview: document.querySelector('#main')?.textContent?.trim().slice(0, 80) ?? null,
      scripts: [...document.scripts].filter((s) => s.src).length,
    }
  })

  record(`[probe] ${vp.name}: ${JSON.stringify(probe, null, 2)}`)

  // --- assertions -------------------------------------------------------
  if (probe.readyState !== 'complete') fail(`${vp.name}: document never reached complete`)
  if (/404|NOT_FOUND/.test(probe.title)) fail(`${vp.name}: served a 404 (title ${probe.title})`)
  if (probe.totalNodes < 200) fail(`${vp.name}: only ${probe.totalNodes} DOM nodes — blank page`)
  if (probe.missing.length) fail(`${vp.name}: missing ${probe.missing.join(', ')}`)
  const rules = probe.sheets.reduce((n, s) => n + Math.max(s.rules, 0), 0)
  if (rules < 100) fail(`${vp.name}: only ${rules} CSS rules — unstyled document`)
  if (beacons.length === 0) {
    fail(`${vp.name}: no analytics pageview beacon transmitted`)
  } else {
    record(`[analytics] ${vp.name}: ${beacons.length} beacon(s) → ${beacons[0].path}`)
    record(`[analytics] ${vp.name}: ${beacons[0].body}`)
  }

  await page.screenshot({ path: join(OUT, `${vp.name}-viewport.png`) })
  await page.screenshot({ path: join(OUT, `${vp.name}-full.png`), fullPage: true })

  await context.close()
}

await browser.close()

record(`--- screenshots in ${OUT}`)
if (failures.length) {
  record(`--- FAIL: ${failures.length} problem(s) on ${TARGET}`)
  process.exit(1)
}
record(`--- PASS: ${TARGET} renders, styles, and transmits analytics`)
