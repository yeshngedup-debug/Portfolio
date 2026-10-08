/**
 * Reports, for every text-bearing element inside the viewport, whether a
 * user could actually read it: is it geometrically on screen, is something
 * painted on top of it, and is its colour distinguishable from the
 * background.
 *
 * Occlusion tests against a single probe point are not enough on their own —
 * the hero's text container reports as unobstructed while containing no
 * text at all, because the heading is client-rendered only. This walks the
 * real text nodes instead, so "the page renders" means words a person can
 * read rather than nodes present in a tree.
 *
 *   node scripts/check-readable.mjs [baseUrl]
 */
import { chromium } from '@playwright/test'

const base = process.argv[2] ?? 'http://localhost:3000'
const browser = await chromium.launch()

async function audit(label, jsEnabled) {
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    javaScriptEnabled: jsEnabled,
  })
  const page = await ctx.newPage()
  await page.goto(base + '/', { waitUntil: 'load', timeout: 60_000 })
  await page.waitForTimeout(4_000)

  const rows = await page.evaluate(() => {
    const vw = document.documentElement.clientWidth
    const vh = document.documentElement.clientHeight
    const onScreen = (r) =>
      r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < vh && r.right > 0 && r.left < vw

    const lum = (c) => {
      const m = c.match(/\d+(\.\d+)?/g)
      if (!m) return null
      const [r, g, b] = m.map(Number)
      const f = (v) => {
        v /= 255
        return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
      }
      return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)
    }

    const out = []
    for (const el of document.querySelectorAll('body *')) {
      // Only leaves that actually carry a word of their own.
      const own = [...el.childNodes]
        .filter((n) => n.nodeType === 3)
        .map((n) => n.textContent.trim())
        .join(' ')
        .trim()
      if (!own) continue

      const r = el.getBoundingClientRect()
      if (!onScreen(r)) continue

      const cs = getComputedStyle(el)
      if (cs.display === 'none' || cs.visibility === 'hidden' || Number(cs.opacity) === 0) continue

      const cx = Math.min(vw - 1, Math.max(0, r.left + r.width / 2))
      const cy = Math.min(vh - 1, Math.max(0, r.top + r.height / 2))
      const top = document.elementFromPoint(cx, cy)
      const reachable = !!top && (top === el || el.contains(top) || top.contains(el))

      const fg = lum(cs.color)
      // Walk up for the first opaque background the text sits on.
      let bgEl = el
      let bg = null
      while (bgEl && bg === null) {
        const c = getComputedStyle(bgEl).backgroundColor
        const a = c.match(/[\d.]+/g)
        if (a && (a.length < 4 || Number(a[3]) > 0.5)) bg = c
        bgEl = bgEl.parentElement
      }
      const bl = bg ? lum(bg) : 0
      const contrast =
        fg !== null && bl !== null
          ? (Math.max(fg, bl) + 0.05) / (Math.min(fg, bl) + 0.05)
          : null

      out.push({
        text: own.slice(0, 30),
        top: Math.round(r.top),
        reachable,
        contrast: contrast ? Number(contrast.toFixed(2)) : null,
      })
    }
    return out
  })

  const reachable = rows.filter((r) => r.reachable)
  const legible = rows.filter((r) => r.reachable && r.contrast !== null && r.contrast >= 4.5)
  const blocked = rows.filter((r) => !r.reachable)

  console.log(`\n=== ${label} (js=${jsEnabled}) ===`)
  console.log(`  text nodes in viewport : ${rows.length}`)
  console.log(`  not covered            : ${reachable.length}`)
  console.log(`  contrast >= 4.5        : ${legible.length}`)
  console.log(`  COVERED                : ${blocked.length}`)
  if (blocked.length) console.log('  covered by something   :', blocked.slice(0, 6))
  console.log('  sample (first 8 readable):')
  for (const r of legible.slice(0, 8)) console.log('   ', JSON.stringify(r))

  await ctx.close()
  return { rows: rows.length, legible: legible.length, blocked: blocked.length }
}

const noJs = await audit('no-JS', false)
const withJs = await audit('with-JS', true)

await browser.close()

// The nav renders a second label layer behind the first for its hover effect;
// those sit underneath by design, in both conditions. Only occlusion that is
// *new* when scripts are withheld means something is covering the page.
const extraCovered = noJs.blocked - withJs.blocked

console.log('\n--- verdict ---')
console.log(`  readable without JS : ${noJs.legible} (with JS: ${withJs.legible})`)
console.log(`  extra coverage      : ${extraCovered} (baseline with JS: ${withJs.blocked})`)

if (noJs.legible === 0) {
  console.log('FAIL: no readable text without JS — the page presents as blank')
  process.exit(1)
}
if (extraCovered > 0) {
  console.log('FAIL: something covers text when scripts are withheld')
  process.exit(1)
}
console.log(
  'PASS: curtain yields without JS, nav stays readable, no occlusion beyond the designed baseline',
)
