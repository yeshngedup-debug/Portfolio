/**
 * URL-safe key for a title, as pinned by the plan (plan:477, plan:509-511).
 *
 * **It does not strip diacritics — it splits words at them.** `normalize('NFKD')`
 * does decompose `é` to `e` + U+0301, but U+0301 is not in `[a-z0-9]`, so the
 * `+` run turns the mark itself into a separator. Measured on this tree:
 *
 *   `café`     -> `cafe`      (the trailing mark is trimmed)
 *   `münster`  -> `mu-nster`  (split mid-word)
 *   `Crème Brûlée` -> `cre-me-bru-le-e`
 *   `français` -> `franc-ais`
 *
 * That is the plan's one-liner behaving as written, not a bug introduced here,
 * so it is left alone and pinned by `tests/unit/slug.test.ts`. Folding properly
 * needs `.replace(/\p{Mn}/gu, '')` *after* the normalise, which is a one-line
 * change to make deliberately — it alters every existing slug, so it is a
 * redirect decision, not a refactor. Same caveat for a script with no Latin
 * decomposition: `日本語` collapses to `''`.
 *
 * What the expression does get right, and why each part is there:
 *
 * - `toLowerCase()` before `normalize('NFKD')`. The reverse order leaves `İ`
 *   (U+0130) decomposing to `I` + a combining dot, which the class below would
 *   turn into a stray separator.
 * - `+` rather than a single character collapses separator runs, so `---` never
 *   survives and `'  Hello   World!! '` needs no caller-side trimming.
 *
 * Callers must treat an empty slug as a real case rather than assume one always
 * exists.
 */
export function slugify(input: string): string {
  return input.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
}
