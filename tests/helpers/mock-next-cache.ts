import { vi } from 'vitest'

/**
 * `next/cache` is a Next runtime, not a library: `cacheTag()` throws
 * ``cacheTag() can only be called inside a "use cache" function.`` and
 * `cacheLife()` throws the same way whenever `workUnitAsyncStorage` holds no
 * store. Measured on this tree (next 16.3.8) — a plain `node -e` calling them
 * with `__NEXT_USE_CACHE=1` reproduces both throws, and Vitest runs no
 * work unit, so the real functions are unrunnable here.
 *
 * The mock therefore records what each function *asks for* instead of
 * performing it, which turns "declares tag `projects` and lives `hours`" from
 * an untestable assumption into an assertion. The `'use cache'` directive
 * itself stays a no-op string literal under Vitest; `npm run build` is what
 * actually compiles it, since `next.config.ts` sets `cacheComponents: true`.
 *
 * Extracted from `tests/integration/content-visibility.test.ts` so a second
 * spec that needs a `'use cache'` reader can assert its directives the same
 * way instead of re-inlining the recorder. Import it **before** the modules
 * under test: `vi.mock` registers against the importing test file, so a
 * `'use cache'` reader imported first would capture the real `next/cache`.
 */
/**
 * Accumulates what each `'use cache'` reader declared, so a spec can reset both
 * arrays and assert one reader at a time.
 *
 * A plain module const rather than `vi.hoisted`: hoisting rewrites the export
 * into a position the ESM output cannot express ("Cannot export hoisted
 * variable"), and it is unnecessary — `vi.mock`'s factory runs lazily, when
 * `next/cache` is first imported, which is long after this binding is set.
 */
export const cacheDirectives = { tags: [] as string[], lives: [] as string[] }

vi.mock('next/cache', () => ({
  cacheTag: (...tags: string[]) => {
    cacheDirectives.tags.push(...tags)
  },
  cacheLife: (profile: string) => {
    cacheDirectives.lives.push(profile)
  },
}))
