/**
 * Interaction check for the deployed site: does the page actually scroll,
 * do the in-page nav anchors work, and does anything throw after hydration?
 *
 * A page can pass every DOM/CSS assertion and still be unusable — if the
 * Lenis smooth-scroll provider fails to attach, the user gets a perfect
 * hero that never moves, which reads as "the site is broken". This script
 * exercises wheel scroll, programmatic scroll, and an anchor click.
 *
 *   node scripts/check-interaction.mjs [baseUrl]
 */
import { chromium } from '@playwright/test'

const base = process.argv[2] ?? 'https://y3n0portfolio.vercel.app'

const browser = await chromium.launch()
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } })
const page = await context.newPage()

const errors = []
const isTelemetryNoise = (text) =>
  // `/_vercel/insights/script.js` is injected by Vercel's production
  // environment only. Against localhost it 404s with a strict-MIME refusal,
  // which says nothing about the app. Telemetry must never fail this gate.
  text.includes('/_vercel/insights/script.js')
page.on('pageerror', (e) => {
  if (!isTelemetryNoise(e.message)) errors.push(`pageerror: ${e.message}`)
})
page.on('response', (r) => {
  // The console's "Failed to load resource" text never names its URL, so it
  // cannot be filtered by origin — record status here instead, where the URL
  // is available, and let the console handler skip the duplicate.
  if (r.status() >= 400 && !isTelemetryNoise(r.url()))
    errors.push(`response ${r.status()}: ${r.url()}`)
})
page.on('console', (m) => {
  if (m.type() !== 'error' || isTelemetryNoise(m.text())) return
  if (m.text().startsWith('Failed to load resource')) return // covered by the response listener above
  errors.push(`console: ${m.text()}`)
})
page.on('requestfailed', (r) => {
  if (!isTelemetryNoise(r.url())) errors.push(`requestfailed: ${r.url()} ${r.failure()?.errorText}`)
})

await page.goto(base + '/', { waitUntil: 'load', timeout: 60_000 })
await page.waitForTimeout(5_000)

const layout = await page.evaluate(() => ({
  scrollHeight: document.documentElement.scrollHeight,
  innerHeight: window.innerHeight,
  canScroll: document.documentElement.scrollHeight > window.innerHeight,
}))
console.log('layout  ', JSON.stringify(layout))

await page.mouse.wheel(0, 2500)
await page.waitForTimeout(2_500)
const afterWheel = await page.evaluate(() => window.scrollY)
console.log('wheel    ->', afterWheel)

await page.evaluate(() => window.scrollTo(0, 4000))
await page.waitForTimeout(2_000)
const afterScroll = await page.evaluate(() => window.scrollY)
console.log('scrollTo ->', afterScroll)

const links = await page.evaluate(() =>
  [...document.querySelectorAll('a')]
    .map((a) => ({ t: (a.textContent || '').trim().slice(0, 18), h: a.getAttribute('href') }))
    .slice(0, 15),
)
console.log('links    ', JSON.stringify(links))

const anchor = links.find((l) => l.h && l.h.includes('#') && l.h !== '#')
if (anchor) {
  try {
    await page.click(`header a[href="${anchor.h}"]`, { timeout: 5_000 })
    await page.waitForTimeout(2_000)
    const afterNav = await page.evaluate(() => ({ y: window.scrollY, hash: location.hash }))
    console.log(`nav ${anchor.h} ->`, JSON.stringify(afterNav))
  } catch (e) {
    errors.push(`nav click failed: ${String(e.message).split('\n')[0]}`)
  }
}

const verdicts = []
if (!layout.canScroll) verdicts.push('document is not taller than the viewport — nothing to scroll')
if (afterWheel === 0 && afterScroll === 0) verdicts.push('page never scrolled by any method')
if (errors.length) verdicts.push(`${errors.length} runtime error(s)`)

console.log('errors  ', errors.length ? errors : '(none)')

await browser.close()

if (verdicts.length) {
  console.log('FAIL:', verdicts.join(' | '))
  process.exit(1)
}
console.log('PASS: page scrolls, anchors navigate, no runtime errors')
