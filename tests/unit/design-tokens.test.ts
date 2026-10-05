import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

/**
 * Design tokens are recovered verbatim from the compiled stylesheet of
 * the lost source (`reference/_next/static/css/main-styles.css`).
 *
 * Every assertion checks name AND value: a token whose value drifts
 * (e.g. `--color-primary` silently swapped to another palette hex)
 * must fail here, not eight tasks later at Task 20's screenshot gate.
 * Palette assertions are scoped to the @theme block because several
 * palette hexes also appear in the hand-written base layer.
 */
/**
 * Read with CRLF normalised to LF.
 *
 * The repo has no .gitattributes and the machine's global `core.autocrlf`
 * is true, so git stores LF in the blob but materialises CRLF in a
 * Windows working tree. That makes the raw bytes checkout-dependent:
 * a file authored in place stays LF, while the same file created by a
 * checkout or fast-forward arrives CRLF. These assertions are about CSS
 * content, which is line-ending agnostic, so the encoding is folded here
 * rather than baked into every multi-line literal below.
 */
const css = readFileSync(join(process.cwd(), 'src/app/globals.css'), 'utf8').replace(
  /\r\n/g,
  '\n',
)

/** Collapses whitespace so multi-line declarations compare cleanly. */
const collapse = (value: string): string => value.replace(/\s+/g, ' ').trim()

/**
 * The @theme block, isolated. The block contains no nested braces,
 * so the first column-0 closing brace ends it.
 */
const theme = css.match(/@theme\s*\{([\s\S]*?)\n\}/)?.[1] ?? ''

/** Body of a @keyframes rule, so frames are asserted, not just names. */
const keyframes = (name: string): string =>
  css.match(new RegExp(`@keyframes ${name}\\s*\\{([\\s\\S]*?)\\n\\}`))?.[1] ?? ''

describe('recovered design tokens', () => {
  it('declares the colour palette as name–value pairs in @theme', () => {
    const palette: Array<[string, string]> = [
      ['--color-background', '#2E2E30'],
      ['--color-foreground', '#fffbf2'],
      ['--color-primary', '#c10206'],
      ['--color-primary-strong', '#a50113'],
      ['--color-secondary-50', '#dfe2db'],
      ['--color-secondary-75', '#dfe2db'],
      ['--color-secondary-100', '#fffbf2'],
      ['--color-secondary-200', '#dfe2db'],
      ['--color-secondary-300', '#fffbf2'],
      ['--color-secondary-400', '#fffbf2'],
      ['--color-accent-200', '#fffbf2'],
      ['--color-accent-400', '#dfe2db'],
      ['--color-accent-500', '#dfe2db'],
      ['--color-accent-600', '#a50113'],
      ['--color-error', '#a50113'],
      ['--color-text-bg', '#fffbf2'],
      ['--color-ad1a1a', '#c10206'],
    ]
    for (const [name, value] of palette) {
      expect(collapse(theme), `@theme must declare ${name}: ${value}`).toContain(
        collapse(`${name}: ${value};`),
      )
    }
  })

  it('anchors each palette hex where the live build declares it', () => {
    // Five of the six brand colours are @theme values. Rich Black
    // (#000000) is not in the live :root — the live build uses it
    // only in the hand-written section backgrounds — so it is
    // asserted there, where it actually lives.
    for (const hex of ['#a50113', '#c10206', '#fffbf2', '#dfe2db', '#2E2E30']) {
      expect(theme, `@theme must contain palette hex ${hex}`).toContain(hex)
    }
    expect(css, 'section backgrounds must paint Rich Black').toContain(
      'background-color: #000000;',
    )
  })

  it('declares the font variables with their recovered stacks', () => {
    const fonts: Array<[string, string]> = [
      ['--font-geist-sans', '"GeistSans", "GeistSans Fallback"'],
      ['--font-montreal', '"montreal", "montreal Fallback"'],
      ['--font-montreal-mono', '"montrealMono", "montrealMono Fallback"'],
    ]
    for (const [name, value] of fonts) {
      expect(collapse(theme), `@theme must declare ${name}: ${value}`).toContain(
        collapse(`${name}: ${value};`),
      )
    }
    // GeistMono's stack wraps across lines in the source; assert head and tail.
    expect(collapse(theme)).toContain(
      '--font-geist-mono: "GeistMono", ui-monospace, SFMono-Regular,',
    )
    expect(collapse(theme)).toContain('Courier New, monospace;')
  })

  it('resolves the preflight mono stack to montrealMono without re-typing --font-mono', () => {
    // The live build shows both behaviours at once: the preflight mono
    // rule resolves to montrealMono, while the .font-mono utility emits
    // Tailwind's default stack. Only --default-mono-font-family (the
    // Tailwind v4 preflight hook) reproduces that — --font-mono would
    // re-type .font-mono as montrealMono, which the live build does not.
    expect(collapse(theme), '@theme must declare --default-mono-font-family').toContain(
      '--default-mono-font-family: var(--font-montreal-mono);',
    )
    expect(
      theme,
      '--font-mono must not be declared in @theme',
    ).not.toMatch(/^\s*--font-mono\s*:/m)
  })

  it('declares the recovered typography, spacing and layout scale verbatim', () => {
    const scale: Array<[string, string]> = [
      ['--text-mono', 'clamp(0.6rem, 0.5143rem + 0.3571vi, 0.9rem)'],
      ['--text-skill', 'clamp(0.8rem, 0.5143rem + 0.3571vi, 0.9rem)'],
      ['--text-base-small', '1rem'],
      ['--text-base', 'clamp(1rem, 0.9286rem + 0.3571vi, 1.25rem)'],
      ['--text-base-large', 'clamp(1rem, 0.8571rem + 0.7143vi, 1.5rem)'],
      ['--text-h6', 'clamp(1rem, 0.928rem + 0.36vw, 1.25rem)'],
      ['--text-h5', 'clamp(1.13rem, 1.004rem + 0.63vw, 1.57rem)'],
      ['--text-h4', 'clamp(1.25rem, 1.0359rem + 1.0707vi, 1.9995rem)'],
      ['--text-h3', 'clamp(1.5625rem, 1.2474rem + 1.5755vi, 2.6653rem)'],
      ['--text-h2', 'clamp(1.9531rem, 1.496rem + 2.2854vi, 3.5529rem)'],
      ['--text-h1', 'clamp(3.5rem, 2.3571rem + 5.5143vi, 10.5rem)'],
      ['--text-display', 'clamp(4rem, 1.203rem + 10.0714vw, 10.25rem)'],
      ['--text-body', 'clamp(1rem, 0.6071rem + 1.0143vi, 2.25rem)'],
      ['--text-h1-alt', 'clamp(3rem, 2.5rem + 3.75vi, 5.625rem)'],
      ['--text-h1-display', 'clamp(3.2rem, 2.3571rem + 5.5143vi, 6rem)'],
      ['--text-menu', 'clamp(2.5rem, 1.107rem + 3.5714vi, 4.5rem)'],
      ['--text-heading-1', 'clamp(3.5rem, 2.3571rem + 5.5143vw, 10.5rem)'],
      ['--text-heading-1--alt', 'clamp(3rem, 2.25rem + 3.75vi, 5.625rem)'],
      ['--text-heading-2', 'clamp(1.9531rem, 1.496rem + 2.2854vi, 3.5529rem)'],
      ['--text-heading-3', 'clamp(1.5625rem, 1.2474rem + 1.5755vi, 2.6653rem)'],
      ['--text-heading-4', 'clamp(1.25rem, 1.0359rem + 1.0707vi, 1.9995rem)'],
      ['--text-heading-5', 'clamp(1.13rem, 1.004rem + 0.63vw, 1.57rem)'],
      ['--text-heading-display', 'clamp(2.25rem, 0.5rem + 8.5vw, 12rem)'],
      ['--text-heading-body', 'clamp(1rem, 0.6071rem + 1.0143vi, 2.25rem)'],
      ['--padding-horizontal--main', 'clamp(1rem, 0.428rem + 2.86vw, 3rem)'],
      ['--padding-v', 'clamp(0.89rem, 0.862rem + 0.14vw, 0.99rem)'],
      ['--padding-button', 'clamp(0.89rem, 0.7rem + 0.14vw, 0.88rem)'],
      ['--padding-top--main', 'clamp(1rem, 1.8571rem + 1.5143vi, 3.5rem)'],
      ['--space-3xs', 'clamp(0.3125rem, 0.3125rem + 0vi, 0.3125rem)'],
      ['--space-2xs', 'clamp(0.5625rem, 0.5446rem + 0.0893vi, 0.625rem)'],
      ['--space-xs', 'clamp(0.875rem, 0.8571rem + 0.0893vi, 0.9375rem)'],
      ['--space-sm', 'clamp(1.125rem, 1.0893rem + 0.1786vi, 1.25rem)'],
      ['--space-md', 'clamp(1.6875rem, 1.6339rem + 0.2679vi, 1.875rem)'],
      ['--space-lg', 'clamp(2.25rem, 2.1786rem + 0.3571vi, 2.5rem)'],
      ['--space-xl', 'clamp(3.375rem, 3.2679rem + 0.5357vi, 3.75rem)'],
      ['--space-2xl', 'clamp(4.5rem, 4.3571rem + 0.7143vi, 5rem)'],
      ['--space-3xl', 'clamp(5.25rem, 5.8571rem + 0.9023vi, 6.25rem)'],
      ['--gap-fluid', 'clamp(1rem, 0.8571rem + 1.0143vi, 3.5rem)'],
      ['--column-count', '12'],
      ['--grid-main', 'repeat(var(--column-count), minmax(0, 1fr))'],
      ['--grid-gap-total', 'calc(var(--gap-fluid) * (var(--column-count) - 1))'],
      [
        '--column-width',
        'calc(\n    (100% - var(--grid-gap-total)) / var(--column-count) + var(--gap-fluid)\n  )',
      ],
    ]
    for (const [name, value] of scale) {
      expect(collapse(theme), `@theme must declare ${name}: ${value}`).toContain(
        collapse(`${name}: ${value};`),
      )
    }
  })

  it('pins the animation tokens', () => {
    expect(collapse(theme)).toContain('--animate-dot: dot 2.5s linear infinite;')
    expect(collapse(theme)).toContain(
      '--animate-pulse: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;',
    )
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

  it('declares the four recovered keyframes with their frames', () => {
    const pulseSubtle = keyframes('pulse-subtle')
    expect(pulseSubtle).toContain('opacity: 1;')
    expect(pulseSubtle).toContain('opacity: 0.85;')

    const dot = keyframes('dot')
    expect(dot).toContain('opacity: 1;')
    expect(dot).toContain('33%')
    expect(dot).toContain('66%')
    expect(dot).toContain('opacity: 0;')

    expect(keyframes('pulse')).toContain('opacity: 0.5;')

    const revealFromTop = keyframes('revealFromTop')
    expect(revealFromTop).toContain('clip-path: inset(0 0 100% 0);')
    expect(revealFromTop).toContain('opacity: 0;')
    expect(revealFromTop).toContain('scale: 1.3;')
    expect(revealFromTop).toContain('clip-path: inset(0 0 0 0);')
    expect(revealFromTop).toContain('opacity: 1;')
    expect(revealFromTop).toContain('scale: 1;')
  })

  it('ships the two hand-written utilities that consume the keyframes', () => {
    expect(css).toContain(
      '.animate-pulse-subtle {\n  animation: pulse-subtle 1.8s ease-in-out infinite;\n}',
    )
    expect(css).toContain('.clip-reveal {')
    expect(css).toContain(
      'animation: revealFromTop 2.5s cubic-bezier(0.65, 0, 0.35, 1) 2s forwards;',
    )
    expect(css).toContain('will-change: clip-path, opacity;')
    expect(css).toContain('transform: translateZ(0);')
  })

  it('transcribes the remaining hand-written base rules from the compiled tail', () => {
    expect(css).toContain('html {\n  scroll-behavior: smooth;\n}')
    expect(css).toContain('input,\ntextarea {\n  color: #fffbf2;\n}')
    expect(css).toContain(
      'input::placeholder,\ntextarea::placeholder {\n  color: #dfe2db;\n}',
    )
    expect(css).toContain('body:after,\nbody:before {')
    expect(css).toContain('z-index: 30;')
    expect(css).toContain('pointer-events: none;')
    expect(css).toContain('opacity: 0.2;')
    expect(css).toContain('filter: url(#grainy);')
  })
})
