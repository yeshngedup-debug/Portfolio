import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

/**
 * Design tokens are recovered verbatim from the compiled stylesheet of the
 * lost source (`public/_next/static/css/main-styles.css`). This test guards
 * every token later tasks depend on — if a value drifts, the fidelity gate
 * (Task 20) would catch it far too late.
 */
const css = readFileSync(join(process.cwd(), 'src/app/globals.css'), 'utf8')

describe('recovered design tokens', () => {
  it('exports the colour custom properties later tasks rely on', () => {
    const tokens = [
      '--color-background',
      '--color-foreground',
      '--color-primary',
      '--color-primary-strong',
      '--color-secondary-50',
      '--color-secondary-400',
      '--color-accent-600',
    ]
    for (const token of tokens) {
      expect(css, `missing custom property ${token}`).toContain(token)
    }
  })

  it('exports the font custom properties later tasks rely on', () => {
    const tokens = [
      '--font-geist-sans',
      '--font-geist-mono',
      '--font-montreal',
      '--font-montreal-mono',
    ]
    for (const token of tokens) {
      expect(css, `missing custom property ${token}`).toContain(token)
    }
  })

  it('asserts the six palette hexes with the source stylesheet casing', () => {
    // Guardsman Red, Madder, Aesthetic White, Pale Powder, Aurora Black,
    // Rich Black — casing as it appears in main-styles.css.
    const hexes = ['#a50113', '#c10206', '#fffbf2', '#dfe2db', '#2E2E30', '#000000']
    for (const hex of hexes) {
      expect(css, `missing palette hex ${hex}`).toContain(hex)
    }
  })

  it('asserts the recovered font fallback metrics', () => {
    // GeistSans Fallback ascent and montreal Fallback size-adjust.
    expect(css).toContain('85.83%')
    expect(css).toContain('131.49%')
  })

  it('declares the four recovered keyframes', () => {
    const keyframes = ['pulse-subtle', 'dot', 'pulse', 'revealFromTop']
    for (const name of keyframes) {
      expect(css, `missing @keyframes ${name}`).toContain(`@keyframes ${name}`)
    }
  })

  it('points every font face at the self-hosted /fonts/ directory', () => {
    const fonts = [
      'geist-sans-variable.woff2',
      'geist-mono-variable.woff2',
      'montreal-variable.woff2',
      'montreal-mono-400.woff2',
      'montreal-mono-500.woff2',
    ]
    for (const font of fonts) {
      expect(css, `missing self-hosted font ${font}`).toContain(`/fonts/${font}`)
    }
  })
})
