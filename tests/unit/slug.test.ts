import { describe, expect, it } from 'vitest'
import { slugify } from '../../src/lib/slug'

/**
 * The four cases the plan pins (plan:490), plus the properties that keep the
 * function safe to use as a URL key: it must be stable under repeated
 * application, and its `normalize('NFKD')` behaviour has to be pinned rather
 * than assumed — measured, it *splits* words at accents instead of folding them.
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

  it('splits a word at every combining mark rather than folding the accent', () => {
    // `normalize('NFKD')` decomposes `é` to `e` + U+0301, but U+0301 is not in
    // `[a-z0-9]`, so the mark itself becomes a separator. Asserted against the
    // measured output, not the apparently-intended one: this is what the plan's
    // one-liner does, and a silent "fix" to fold accents would change every
    // slug this site has ever emitted.
    expect(slugify('Café Münstér')).toBe('cafe-mu-nste-r')
    expect(slugify('Crème Brûlée')).toBe('cre-me-bru-le-e')
    expect(slugify('naïve résumé')).toBe('nai-ve-re-sume')
    expect(slugify('français')).toBe('franc-ais')
  })

  it('trims the separator a word-final accent leaves behind', () => {
    expect(slugify('café')).toBe('cafe')
    expect(slugify('brûlée')).toBe('bru-le-e')
  })

  it('deletes letters that have no NFKD decomposition instead of splitting them', () => {
    // A second, distinct failure mode: `ø` and `ł` are letters, not marks, and
    // NFKD has nothing to decompose them into, so the class drops them outright
    // rather than leaving a separator behind.
    expect(slugify('København')).toBe('k-benhavn')
    expect(slugify('Łódź')).toBe('o-dz')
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
