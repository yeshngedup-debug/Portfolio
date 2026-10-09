// Regenerates src/app/globals.css from the recovered export.
//
// The live page's effective styling is three unlayered Tailwind
// v3.4.17 sheets, in this order (verified with
// scripts/oracle-server.mjs: the export served with /_next mapped
// to public/_oldnext reproduces the committed fidelity baseline
// at <=0.03% per region):
//   1. reference/index.html inline <style> block 1 (the big compiled copy)
//   2. public/_oldnext/static/css/main-styles.css — linked by the
//      RSC payload at hydration, absent from the static HTML.
//      (reference/_next carries a different, later build of this
//      sheet; it is NOT the one the baseline was captured with.)
//   3. reference/index.html <style id="yn-typography-style">
// The export moved out of public/ because Vercel's static handler
// serves public/index.html at "/" and shadows the app route.
// They are concatenated verbatim. Font URLs are repointed to /fonts/
// exactly for the files that resolved in that build; faces whose
// files never existed (e.g. "Bebas Neue-*.woff2") stay dead, as they
// were on the live page.
//   node scripts/build-legacy-css.mjs
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'

const BUILD = 'public/_oldnext'
const html = readFileSync('reference/index.html', 'utf8')
const styles = [...html.matchAll(/<style([^>]*)>([\s\S]*?)<\/style>/g)]
// Block 1 is unterminated in the export: its raw text runs on into
// a `<style data-precedence="next">h1,…{…}` fragment. Browsers parse
// that fragment as an invalid selector and drop the rule, so it is
// cut here rather than shipped as unparseable CSS.
const block1 = styles.find((m) => m[2].length > 50_000)?.[2]?.replace(/<style[\s\S]*$/, '')
const block2 = styles.find((m) => m[1].includes('yn-typography-style'))?.[2]
if (!block1 || !block2) throw new Error('inline style blocks not found in reference/index.html')
const main = readFileSync(`${BUILD}/static/css/main-styles.css`, 'utf8')

const liveMedia = readdirSync(`${BUILD}/static/media`).filter((f) => f.endsWith('.woff2'))
const repointUrls = (css) =>
  liveMedia.reduce(
    (out, f) => out.replaceAll(`/_next/static/media/${f}`, `/fonts/${f}`),
    css,
  )

// The one deliberate deviation from verbatim: self-hosted faces
// declared `font-display: optional` become `swap`. On the live page
// these faces always won (their files were preloaded and served
// instantly), and that settled rendering is what the baseline shows.
// `optional` only adds a load-timing race — e.g. the hero name
// falling back to real Bebas outlines when /fonts/Inter-Regular.ttf
// misses its ~100ms window. `swap` reaches the same end state
// deterministically. Dead faces are untouched.
const swapLiveOptional = (css) =>
  css.replace(/@font-face\s*\{[^}]*\}/g, (face) =>
    /url\(\/fonts\//.test(face) ? face.replace(/font-display:\s*optional/g, 'font-display: swap') : face,
  )

const repoint = (css) => swapLiveOptional(repointUrls(css))

const banner = (title) => `\n/* ${'='.repeat(70)}\n   ${title}\n   ${'='.repeat(70)} */\n`

// Second deliberate deviation, and the one that matters in production.
//
// IntroOverlay's curtain ships in the server HTML at transform:none,
// full-viewport, z-15. Two properties of it are visible above: the classes it
// uses — bg-secondary-400 and fill-secondary-400 — have no rule in any of the
// three sheets (only the arbitrary-value form .bg-[var(--color-secondary-400)]
// was ever generated), so the panel is transparent and the <path> inside it
// falls back to black, the SVG initial fill. And the only thing that ever
// removed it was framer-motion, started from a useEffect.
//
// Between those two facts, any browser that failed to execute the scripts —
// stale cached HTML from a pre-fix deployment, a blocked or slow chunk, JS
// disabled — was left staring at a black panel over a perfectly complete
// document, permanently. Text was present and painted underneath it the whole
// time; nothing could reach it.
//
// So dismissal is moved into the stylesheet, where it does not depend on
// JavaScript existing at all. The window matches the component's own unmount
// timeout exactly, so on a healthy page the element is already gone before it
// closes and the intro looks unchanged.
//
// The direction of that rule is load-bearing and was measured, not assumed.
// Written the obvious way — visible by default, animate TO visibility:hidden,
// fill:forwards — the curtain stayed on screen while the animation reported
// itself finished. A 2.6s delay parses to a floating-point value a hair above
// 2600ms, so progress settled at 0.9999999999999787 rather than 1, and
// visibility interpolates to visible at every progress below 1. Anchoring
// hidden as the element's own declared value instead needs neither fill-mode
// nor a progress of exactly 1: the animation merely holds the curtain open,
// and it closes the instant the animation stops.
const introCurtainFailSafe = [
  banner('fix-up: intro-curtain fail-safe (deliberate deviation, not verbatim)'),
  `/* Hidden by default; held open for the 2.6s the intro is meant to last, then
   released to its own value when the animation ends. */
@keyframes intro-curtain-show { 0%, 100% { visibility: visible; } }
.intro-curtain { visibility: hidden; animation: intro-curtain-show 2.6s linear; }
`,
].join('\n')

// Third deliberate deviation: the site's two photographic backdrops.
//
// The recovered sheet's own override tail already carries both images, but
// neither resolves against the app's runtime DOM:
//   - The hero rule still points at homepage.webp; the desired backdrop is
//     homepage.jpg. The rule is reproduced here so the change lives in the
//     generator rather than in read-only reference/ or the byte-identical
//     _oldnext sheet.
//   - The closer rule targets ...#232328..., which is the static markup's
//     class. The hydrated home-page chunk (and src/components/closer-section.tsx)
//     render ...#000000..., so that rule never matched and the "Let's Make It
//     Happen" panel stayed transparent. This targets the class the app emits.
const siteBackgrounds = [
  banner('custom-override: homepage + closer backdrops (deliberate deviation, not verbatim)'),
  `/* Hero backdrop. Sits on section.mb-[-100svh], behind #rising-lines-wrap
   (z-index 0) and the hero content (z-index 1). */
section.mb-\\[-100svh\\] {
  background-image: linear-gradient(rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.8)), url("/assets/images/homepage.jpg");
}
/* "Let's Make It Happen" panel, keyed to the class the app renders. */
.bg-\\[linear-gradient\\(0deg\\2c _\\#000000\\2c _\\#000000\\)\\] {
  background-image: linear-gradient(rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.8)), url("/assets/images/letshappen.webp");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}
`,
].join('\n')

const out = [
  '/* GENERATED by scripts/build-legacy-css.mjs — do not edit by hand.',
  '   Verbatim effective stylesheet of the recovered export (see script). */',
  banner('1/3 inline block 1 (reference/index.html)'),
  repoint(block1),
  banner(`2/3 main-styles.css (${BUILD}; linked at hydration by the RSC payload)`),
  repoint(main),
  banner('3/3 yn-typography-style (reference/index.html)'),
  block2,
  introCurtainFailSafe,
  siteBackgrounds,
  '',
].join('\n')

writeFileSync('src/app/globals.css', out)
console.log(`wrote src/app/globals.css (${out.length} bytes, ${liveMedia.length} live font files)`)
