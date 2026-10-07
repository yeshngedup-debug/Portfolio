import { mkdirSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { expect, test } from '@playwright/test'

/**
 * Captures the screenshots the fidelity gate diffs
 * (plan Task 20): three viewports, five regions each
 * (hero + the four sections).
 *
 * Run with CAPTURE_TARGET=baseline to capture the
 * recovered export — that is how tests/visual/baseline/
 * was produced. Without it, captures go to
 * tests/visual/candidate/ for comparison against the
 * baseline via scripts/compare-fidelity.mjs.
 *
 * The legacy export animates on load (clip-reveal starts
 * 2s after load and runs 2.5s; the hero letters rise
 * from below the fold), so the spec waits for both the
 * animation settle window and document.fonts.ready before
 * capturing — otherwise the diff measures animation
 * phase, not design.
 */

const VIEWPORTS = [
  { name: '1440x900', width: 1440, height: 900 },
  { name: '768x1024', width: 768, height: 1024 },
  { name: '375x812', width: 375, height: 812 },
] as const

/** Section selectors keyed by region name. */
const SECTIONS = {
  services: '#Services',
  works: '#Works',
  about: '#About',
  contact: '#Contact',
} as const

/**
 * The hero renders the live month ("OCT'26") and the footer a
 * live clock, so captures depend on the date. The baseline was
 * captured in October 2026; shifting Date here keeps baseline and
 * candidate comparable in any month.
 *
 * Use setSystemTime (a shifted clock that keeps ticking), NOT
 * setFixedTime: gsap's ticker measures elapsed time with Date.now,
 * so a frozen Date stalls every gsap tween (the hero logo, arrow
 * and CTA never reveal) while Framer Motion, on performance.now,
 * carries on.
 */
const FIXED_NOW = new Date('2026-10-07T10:00:00+06:00')

const target = process.env.CAPTURE_TARGET ?? 'candidate'
const outDir = join(process.cwd(), 'tests/visual', target)

test.describe(`fidelity capture → tests/visual/${target}`, () => {
  for (const viewport of VIEWPORTS) {
    test(`captures ${viewport.name}`, async ({ page }) => {
      await page.setViewportSize({
        width: viewport.width,
        height: viewport.height,
      })
      // The export's infinite animations (dot, pulse-subtle)
      // have no fixed end state, so their phase differs
      // between captures and the diff would measure timing,
      // not design. The export ships prefers-reduced-motion
      // handling, so reduced motion freezes the frames.
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await page.clock.setSystemTime(FIXED_NOW)
      await page.goto('/')
      await page.waitForTimeout(6_000)
      await page.evaluate(() => document.fonts.ready)

      const viewportDir = join(outDir, viewport.name)
      rmSync(viewportDir, { recursive: true, force: true })
      mkdirSync(viewportDir, { recursive: true })

      // The hero fills the first screen (min-h-[90svh]),
      // so a viewport screenshot is the hero region.
      await page.screenshot({ path: join(viewportDir, 'hero.png') })

      for (const [region, selector] of Object.entries(SECTIONS)) {
        const element = page.locator(selector)
        await expect(element).toBeVisible()
        await element.screenshot({
          path: join(viewportDir, `${region}.png`),
        })
      }
    })
  }
})
