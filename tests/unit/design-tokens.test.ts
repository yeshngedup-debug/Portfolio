import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

/**
 * The page's stylesheet is the recovered export's EFFECTIVE CSS,
 * generated verbatim by scripts/build-legacy-css.mjs:
 *   1. reference/index.html inline block 1
 *   2. public/_oldnext/static/css/main-styles.css (linked at hydration)
 *   3. reference/index.html yn-typography-style
 * That combination (served via scripts/oracle-server.mjs with /_next
 * mapped to public/_oldnext) reproduces the committed fidelity
 * baseline at <=0.03% per region, so these tests pin the generator
 * contract instead of individual token values.
 *
 * CRLF is folded because core.autocrlf materialises CRLF on Windows
 * checkouts while the generator writes LF.
 */
const read = (p: string) => readFileSync(join(process.cwd(), p), 'utf8').replace(/\r\n/g, '\n')
const css = read('src/app/globals.css')

const SHEET_1 = '1/3 inline block 1 (reference/index.html)'
const SHEET_2 = '2/3 main-styles.css (public/_oldnext'
const SHEET_3 = '3/3 yn-typography-style (reference/index.html)'

describe('generated legacy stylesheet', () => {
  it('is exactly what the generator produces from the recovered sources', () => {
    const before = css
    execFileSync(process.execPath, ['scripts/build-legacy-css.mjs'], { cwd: process.cwd() })
    expect(read('src/app/globals.css'), 'globals.css is hand-edited or stale — rerun the generator').toBe(
      before,
    )
  })

  it('concatenates the three effective sheets in live cascade order', () => {
    const a = css.indexOf(SHEET_1)
    const b = css.indexOf(SHEET_2)
    const c = css.indexOf(SHEET_3)
    expect(a).toBeGreaterThan(-1)
    expect(b).toBeGreaterThan(a)
    expect(c).toBeGreaterThan(b)
  })

  it('ships no Tailwind v4 layer of its own (the sheets are v3 output)', () => {
    expect(css).not.toMatch(/@import\s+["']tailwindcss["']/)
    expect(css).not.toMatch(/@theme\b/)
    expect(css).toContain('tailwindcss v3.4.17')
  })

  it('carries the palette and section surfaces the baseline was captured with', () => {
    expect(css).toContain('--color-secondary-400:')
    expect(css).toContain('background-color: #232328')
    expect(css).toContain('url("/assets/images/homepage.webp")')
  })

  it('applies the deliberate backdrop override (hero jpg, closer webp)', () => {
    // Hero: section.mb-[-100svh] re-pointed from homepage.webp to homepage.jpg.
    expect(css).toContain('url("/assets/images/homepage.jpg")')
    // Closer: the class the app renders (…,#000000,…), not the static
    // markup's …#232328…, so the "Let's Make It Happen" panel gets artwork.
    const closer = '.bg-\\[linear-gradient\\(0deg\\2c _\\#000000\\2c _\\#000000\\)\\]'
    const idx = css.indexOf(closer)
    expect(idx, 'closer backdrop rule must exist').toBeGreaterThan(-1)
    expect(css.slice(idx, idx + 400)).toContain('url("/assets/images/letshappen.webp")')
  })

  it('drops the unterminated <style> fragment browsers discard from block 1', () => {
    expect(css).not.toContain('<style')
  })

  it('serves every font that resolved on the live build from /fonts/', () => {
    const live = readdirSync('public/_oldnext/static/media').filter((f) => f.endsWith('.woff2'))
    for (const f of live) {
      expect(css, `${f} must be repointed`).not.toContain(`/_next/static/media/${f}`)
      expect(existsSync(join('public/fonts', f)), `public/fonts/${f} must exist`).toBe(true)
    }
  })

  it('leaves faces whose files never existed dead, as on the live page', () => {
    expect(css).toContain('/_next/static/media/Bebas Neue-variable.woff2')
  })

  it('makes self-hosted faces deterministic (swap, never optional)', () => {
    const faces = css.match(/@font-face\s*\{[^}]*\}/g) ?? []
    const selfHosted = faces.filter((f) => f.includes('url(/fonts/'))
    expect(selfHosted.length).toBeGreaterThan(0)
    for (const f of selfHosted) expect(f).not.toMatch(/font-display:\s*optional/)
  })
})
