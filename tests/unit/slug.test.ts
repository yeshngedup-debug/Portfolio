import { describe, expect, it } from 'vitest'
import { slugify } from '../../src/lib/slug'

/**
 * The four cases the plan pins (plan:490), plus the properties that keep the
 * function safe to use as a URL key: it must be stable under repeated
 * application, and its accent behaviour has to be pinned rather than assumed —
 * `normalize('NFKD')` on its own *splits* words at combining marks, so the
 * `\p{Mn}` strip in `slug.ts` is what makes folding work at all.
 */
describe('slugify', () => {
  it.each([
    ['2D Asset Creation & Animation', '2d-asset-creation-animation'],
    ['  Hello   World!! ', 'hello-world'],
    ['LHAKGAY', 'lhakgay'],
    ['---', ''],
  ])('slugify(%j) -> %j', (input, expected) => {
    expect(slugify(input)).toBe(expected)
  })

  it('folds an accent into its base letter instead of splitting the word', () => {
    // The load-bearing case. Without `.replace(/\p{Mn}/gu, '')` after the
    // normalise, U+0301 is not in `[a-z0-9]`, so the `+` run turns the mark
    // into a separator and `Café Münstér` becomes `cafe-mu-nste-r`. Pinned so
    // the strip cannot be dropped later as an apparent no-op.
    expect(slugify('Café Münstér')).toBe('cafe-munster')
    expect(slugify('Crème Brûlée')).toBe('creme-brulee')
    expect(slugify('naïve résumé')).toBe('naive-resume')
    expect(slugify('français')).toBe('francais')
  })

  it('folds a word-final accent without leaving a separator behind', () => {
    expect(slugify('café')).toBe('cafe')
    expect(slugify('brûlée')).toBe('brulee')
  })

  it('deletes a letter that has no NFKD decomposition instead of splitting the word', () => {
    // The one failure mode folding does *not* fix. `ø` (U+00F8) and `ł`
    // (U+0142) are letters, not marks, and NFKD leaves both intact — measured,
    // neither has a decomposition — so `[^a-z0-9]` drops them and whatever
    // separator survives is trimmed. Fixing this needs an explicit letter map,
    // which is a transliteration decision rather than a normalisation one, and
    // is deliberately out of scope.
    expect(slugify('København')).toBe('k-benhavn')

    // `Łódź` is the case worth reading twice. Measured codepoints:
    //   lowercase  U+0142 U+00F3 U+0064 U+017A        ł ó d ź
    //   NFKD       U+0142 U+006F U+0301 U+0064 U+007A U+0301
    // `ł` survives NFKD untouched; `ó` and `ź` both become a base letter plus
    // U+0301. Stripping the two marks leaves `łodz`, and the lone `ł` then
    // becomes a single separator that the trim removes — so the word comes out
    // as `odz`.
    //
    // Before folding it was `o-dz`, which was *worse*: `ł` contributed one
    // separator and each combining mark contributed another, so one dropped
    // letter produced three hyphens. Folding cut it to one.
    expect(slugify('Łódź')).toBe('odz')
  })

  it('is idempotent on its own output', () => {
    // Slugs are re-derived when a title is edited, so a stable slug cannot
    // collide with a differently-spelled input. Also covers the `''` case:
    // `slugify('')` is `''`, so an empty slug is a fixed point and cannot churn.
    for (const input of [
      '2D Asset Creation & Animation',
      '  Hello   World!! ',
      '---',
      'Café Münstér',
      'Łódź',
      '日本語',
      'Node.js & PostgreSQL 17',
      '   ',
      '',
    ]) {
      const once = slugify(input)
      expect(slugify(once)).toBe(once)
    }
  })

  it('collapses internal runs and trims leading and trailing separators', () => {
    expect(slugify('a  \t\n  b')).toBe('a-b')
    // The trailing trim only works because it carries the `g` flag: without it
    // `replace` substitutes the first match — the leading `^-+` — and leaves
    // `---Node.js---` as `node-js-`.
    expect(slugify('---Node.js---')).toBe('node-js')
    expect(slugify('!!!???')).toBe('')
    expect(slugify('Project 03')).toBe('project-03')
    expect(slugify('node 22 LTS')).toBe('node-22-lts')
  })

  it('yields the empty string for scripts with no Latin decomposition', () => {
    // Documented limitation of the pinned algorithm, asserted so it cannot
    // change silently: the character class is `[a-z0-9]`, so a title written
    // entirely in a non-Latin script collapses to `''` and uniqueness checks
    // downstream have to handle that rather than assume a slug always exists.
    expect(slugify('日本語')).toBe('')
    expect(slugify('العربية')).toBe('')
  })
})
