/**
 * URL-safe key for a title, as pinned by the plan (plan:477, plan:509-511).
 *
 * **The `\p{Mn}` strip is an addition to the plan's one-liner, and it is
 * load-bearing.** `normalize('NFKD')` decomposes `é` to `e` + U+0301, but
 * U+0301 is not in `[a-z0-9]`, so without the strip the `+` run turns the
 * combining mark itself into a separator and words come apart mid-syllable.
 * Measured on this tree, plan-literal:
 *
 *   `Café Münstér` -> `cafe-mu-nste-r`
 *   `Crème Brûlée` -> `cre-me-bru-le-e`
 *   `français`     -> `franc-ais`
 *
 * With the strip: `cafe-munster`, `creme-brulee`, `francais`.
 *
 * It was added deliberately rather than left as the plan wrote it, because the
 * cost is zero *now*: every seeded title is ASCII (LHAKGAY, RIGPEL, Project
 * 03–05), so no existing slug changes and no redirect is owed. Once the owner
 * enters an accented title through the CMS the old behaviour becomes a
 * correctness bug, and fixing it then silently rewrites a live URL.
 * `tests/unit/slug.test.ts` pins the folded output so this cannot be reverted
 * by accident.
 *
 * **What folding does not cover.** `\p{Mn}` removes *marks*, not *letters*, and
 * NFKD has no decomposition for a letter like `ø` (U+00F8) or `ł` (U+0142) —
 * measured, both survive NFKD intact. They are therefore dropped by the
 * character class, and whatever separator is left is trimmed away:
 *
 *   `København` -> `k-benhavn`      (ø deleted)
 *   `Łódź`      -> `odz`            (ł deleted)
 *
 * Fixing those needs an explicit letter map, which is a transliteration
 * decision rather than a normalisation one and is deliberately out of scope.
 * A script with no Latin decomposition at all — `日本語` — still collapses to
 * `''`, so **callers must treat an empty slug as a real case**, not assume one
 * always exists.
 *
 * What each remaining part of the expression is for:
 *
 * - `toLowerCase()` before `normalize('NFKD')`. The reverse order leaves `İ`
 *   (U+0130) decomposing to `I` + a combining dot, which the class below would
 *   turn into a stray separator.
 * - `+` rather than a single character collapses separator runs, so `---` never
 *   survives and `'  Hello   World!! '` needs no caller-side trimming.
 * - The trailing `-` trim needs its `g` flag: without it `replace` substitutes
 *   only the leading `^-+` and leaves `---Node.js---` as `node-js-`.
 */
export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFKD')
    .replace(/\p{Mn}/gu, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}
