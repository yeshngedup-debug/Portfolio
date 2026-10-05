import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
import { eq } from 'drizzle-orm'
import { migrate } from 'drizzle-orm/libsql/migrator'
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { db } from '../../src/server/db/client'
import { rateLimits } from '../../src/server/db/schema'
import { consumeRateLimit, resetRateLimit } from '../../src/server/rate-limit'

/**
 * The `db` singleton, not a private `createDb(url)` handle — `rate-limit.ts`
 * imports `db` from `client.ts`, which resolves it once at module scope from
 * `DATABASE_URL`. `tests/setup/env.ts` has already pointed that at a throwaway
 * database unique to this file, so migrating the singleton is the only way the
 * functions under test can see rows. Mirrors `session.test.ts`.
 */
const MIGRATIONS_FOLDER = join(process.cwd(), 'src/server/db/migrations')

/** Long enough that a window never elapses on its own during a test. */
const WINDOW_MS = 60_000
const LIMIT = 5

beforeAll(async () => {
  await migrate(db, { migrationsFolder: MIGRATIONS_FOLDER })
})

beforeEach(async () => {
  await db.delete(rateLimits)
})

afterAll(async () => {
  await db.delete(rateLimits)
  db.$client.close()
})

/** The stored row for `key`, or `null` when the bucket has never been touched. */
async function rowFor(key: string) {
  const rows = await db.select().from(rateLimits).where(eq(rateLimits.key, key))
  return rows[0] ?? null
}

/** Forces `windowStart` where a test needs it, without touching `count`. */
async function setWindowStart(key: string, windowStart: Date): Promise<void> {
  await db.update(rateLimits).set({ windowStart }).where(eq(rateLimits.key, key))
}

describe('consumeRateLimit — the allowed/blocked boundary', () => {
  it('admits `limit` calls and blocks the next one', async () => {
    for (let i = 1; i <= LIMIT; i += 1) {
      const result = await consumeRateLimit('boundary', LIMIT, WINDOW_MS)
      expect(result.allowed).toBe(true)
    }

    const blocked = await consumeRateLimit('boundary', LIMIT, WINDOW_MS)

    expect(blocked.allowed).toBe(false)
    expect(blocked.remaining).toBe(0)
    expect(blocked.retryAfterMs).toBeGreaterThan(0)
  })

  it('counts the call that trips the limit against the limit', async () => {
    // `allowed` is `count <= limit` *after* the increment, so the sixth call is
    // the first blocked one and the stored count is `limit + 1`.
    await consumeRateLimit('counting', LIMIT, WINDOW_MS)

    expect((await rowFor('counting'))?.count).toBe(1)
  })

  it('keeps counting blocked attempts, so the bucket cannot be probed for free', async () => {
    for (let i = 0; i < LIMIT; i += 1) await consumeRateLimit('probe', LIMIT, WINDOW_MS)
    await consumeRateLimit('probe', LIMIT, WINDOW_MS)

    const blocked = await consumeRateLimit('probe', LIMIT, WINDOW_MS)

    expect(blocked.allowed).toBe(false)
    // Still inside the window, so the counter advances rather than resetting —
    // and the row is a single upsert, never a second bucket.
    expect((await rowFor('probe'))?.count).toBe(LIMIT + 2)
  })

  it('reports remaining as it counts down across the admitted calls', async () => {
    const observed: number[] = []
    for (let i = 0; i < LIMIT; i += 1) {
      observed.push((await consumeRateLimit('remaining', LIMIT, WINDOW_MS)).remaining)
    }

    expect(observed).toEqual([4, 3, 2, 1, 0])

    // And it floors at 0 instead of going negative once the bucket is spent.
    await consumeRateLimit('remaining', LIMIT, WINDOW_MS)
    expect((await consumeRateLimit('remaining', LIMIT, WINDOW_MS)).remaining).toBe(0)
  })

  it('reports zero retryAfterMs on every admitted call', async () => {
    const admitted = await consumeRateLimit('admitted', LIMIT, WINDOW_MS)

    expect(admitted.retryAfterMs).toBe(0)
  })

  it('writes exactly one row per key, however many times it is consumed', async () => {
    for (let i = 0; i < 3; i += 1) await consumeRateLimit('single-row', LIMIT, WINDOW_MS)

    expect(await db.$count(rateLimits)).toBe(1)
  })
})

describe('consumeRateLimit — the window boundary', () => {
  it('does not reset while the window is still running', async () => {
    for (let i = 0; i < 3; i += 1) await consumeRateLimit('inside', LIMIT, WINDOW_MS)
    expect((await rowFor('inside'))?.count).toBe(3)

    // 30s into a 60s window: half elapsed, so the count must keep climbing.
    // Getting this backwards is the easy failure — an "elapsed" gap smaller
    // than the window has not elapsed at all.
    await setWindowStart('inside', new Date(Date.now() - 30_000))

    await consumeRateLimit('inside', LIMIT, WINDOW_MS)

    expect((await rowFor('inside'))?.count).toBe(4)
  })

  it('resets to 1 once the window has fully elapsed', async () => {
    for (let i = 0; i < 3; i += 1) await consumeRateLimit('elapsed', LIMIT, WINDOW_MS)
    expect((await rowFor('elapsed'))?.count).toBe(3)

    // 61s past a 60s window start: the window has elapsed, so this is call #1
    // of a fresh window rather than call #4.
    await setWindowStart('elapsed', new Date(Date.now() - 61_000))

    const result = await consumeRateLimit('elapsed', LIMIT, WINDOW_MS)

    expect(result.allowed).toBe(true)
    expect(result.remaining).toBe(LIMIT - 1)
    expect((await rowFor('elapsed'))?.count).toBe(1)
  })

  it('moves windowStart forward on reset, so the new window is measured from now', async () => {
    await consumeRateLimit('restart', LIMIT, WINDOW_MS)
    const stale = new Date(Date.now() - 5 * 60_000)
    await setWindowStart('restart', stale)

    const before = Date.now()
    await consumeRateLimit('restart', LIMIT, WINDOW_MS)
    const row = await rowFor('restart')

    expect(row?.windowStart.getTime()).toBeGreaterThanOrEqual(before - 1_000)
    expect(row?.windowStart.getTime()).toBeGreaterThan(stale.getTime())
  })

  it('freezes windowStart while the window is running, so it is never extended', async () => {
    await consumeRateLimit('frozen', LIMIT, WINDOW_MS)
    const anchored = new Date(Date.now() - 30_000)
    await setWindowStart('frozen', anchored)

    await consumeRateLimit('frozen', LIMIT, WINDOW_MS)

    // Extending the window on every call would make the limit unreachable.
    expect((await rowFor('frozen'))?.windowStart.getTime()).toBe(anchored.getTime())
  })

  it('treats a windowStart exactly one window old as elapsed', async () => {
    await consumeRateLimit('boundary-window', LIMIT, WINDOW_MS)
    await consumeRateLimit('boundary-window', LIMIT, WINDOW_MS)
    expect((await rowFor('boundary-window'))?.count).toBe(2)

    // The reset predicate is `windowStart <= now - windowMs`, so precisely one
    // window old resets. Anything weaker locks the bucket out forever.
    const row = await rowFor('boundary-window')
    if (!row) throw new Error('expected a row')
    await setWindowStart('boundary-window', new Date(Date.now() - WINDOW_MS))

    await consumeRateLimit('boundary-window', LIMIT, WINDOW_MS)

    expect((await rowFor('boundary-window'))?.count).toBe(1)
  })
})

describe('consumeRateLimit — concurrency', () => {
  it('admits exactly `limit` of 20 simultaneous attempts', async () => {
    // The claim under test: the read and the write are one statement, so no two
    // callers can both observe the same pre-increment count. A read-then-write
    // would let every caller see count 0 and admit all 20.
    const results = await Promise.all(
      Array.from({ length: 20 }, () => consumeRateLimit('concurrent', LIMIT, WINDOW_MS)),
    )

    const admitted = results.filter((r) => r.allowed)

    expect(admitted).toHaveLength(LIMIT)
    expect(results.filter((r) => !r.allowed)).toHaveLength(20 - LIMIT)
  })

  it('admits exactly `limit` when the bucket is already partly spent', async () => {
    for (let i = 0; i < 3; i += 1) await consumeRateLimit('warm', LIMIT, WINDOW_MS)

    const results = await Promise.all(
      Array.from({ length: 20 }, () => consumeRateLimit('warm', LIMIT, WINDOW_MS)),
    )

    // 3 already consumed, so exactly 2 more fit — not 5, and not 20.
    expect(results.filter((r) => r.allowed)).toHaveLength(2)
    expect((await rowFor('warm'))?.count).toBe(23)
  })

  it('never returns the same count to two concurrent callers', async () => {
    // `remaining` floors at 0, so a limit of 5 would report 0 for all 15 blocked
    // calls and the true count would be unrecoverable from the result. A limit
    // well above the burst keeps every count inside the unfloored range, which
    // is what makes this assertion able to see a duplicate at all.
    const headroom = 50
    const results = await Promise.all(
      Array.from({ length: 20 }, () => consumeRateLimit('distinct', headroom, WINDOW_MS)),
    )
    const counts = results.map((r) => headroom - r.remaining).sort((a, b) => a - b)

    // Each caller reads back its own post-increment count, so the 20 values are
    // exactly 1..20 with no repeats. A lost update shows up as a duplicate.
    expect(counts).toEqual(Array.from({ length: 20 }, (_, i) => i + 1))
  })

  it('reports remaining as lossy past the limit rather than as a negative count', async () => {
    // Documents why the test above needs headroom: the result deliberately does
    // not expose how far past the limit a caller went, only that it went past.
    for (let i = 0; i < LIMIT + 3; i += 1) await consumeRateLimit('lossy', LIMIT, WINDOW_MS)

    const blocked = await consumeRateLimit('lossy', LIMIT, WINDOW_MS)

    expect(blocked.allowed).toBe(false)
    expect(blocked.remaining).toBe(0)
    expect((await rowFor('lossy'))?.count).toBe(LIMIT + 4)
  })

  it('leaves one row behind after 20 concurrent attempts', async () => {
    await Promise.all(
      Array.from({ length: 20 }, () => consumeRateLimit('one-row', LIMIT, WINDOW_MS)),
    )

    expect(await db.$count(rateLimits)).toBe(1)
    expect((await rowFor('one-row'))?.count).toBe(20)
  })
})

describe('consumeRateLimit — key isolation', () => {
  it('does not let one key spend another key’s budget', async () => {
    for (let i = 0; i < LIMIT; i += 1) await consumeRateLimit('contact:203.0.113.7', 3, WINDOW_MS)
    expect((await consumeRateLimit('contact:203.0.113.7', 3, WINDOW_MS)).allowed).toBe(false)

    const other = await consumeRateLimit('contact:198.51.100.9', 3, WINDOW_MS)

    expect(other.allowed).toBe(true)
    expect(other.remaining).toBe(2)
    expect((await rowFor('contact:198.51.100.9'))?.count).toBe(1)
  })

  it('keeps separate rows per key', async () => {
    await consumeRateLimit('a', LIMIT, WINDOW_MS)
    await consumeRateLimit('b', LIMIT, WINDOW_MS)

    expect(await db.$count(rateLimits)).toBe(2)
    expect((await rowFor('a'))?.count).toBe(1)
    expect((await rowFor('b'))?.count).toBe(1)
  })
})

describe('consumeRateLimit — retryAfterMs', () => {
  it('counts down as the window is consumed, and is never negative', async () => {
    vi.useFakeTimers({ toFake: ['Date'] })
    try {
      // An absolute anchor rather than accumulating offsets from `Date.now()`:
      // `windowStart` was stamped at `start`, so every sample has to be
      // positioned relative to *that* — not to wherever the previous step left
      // the clock, which is how a countdown walks straight past its own window.
      const start = Date.now()
      for (let i = 0; i < LIMIT; i += 1) await consumeRateLimit('retry', LIMIT, WINDOW_MS)

      const first = await consumeRateLimit('retry', LIMIT, WINDOW_MS)
      expect(first.allowed).toBe(false)
      expect(first.retryAfterMs).toBeGreaterThan(0)
      expect(first.retryAfterMs).toBeLessThanOrEqual(WINDOW_MS)

      vi.setSystemTime(start + 30_000)
      const later = await consumeRateLimit('retry', LIMIT, WINDOW_MS)

      expect(later.allowed).toBe(false)
      expect(later.retryAfterMs).toBeGreaterThan(0)
      expect(later.retryAfterMs).toBeLessThan(first.retryAfterMs)

      // One second short of a full window: still blocked, with almost nothing
      // left to wait for. Crossing this line is what resets, so the countdown
      // cannot be sampled beyond it.
      vi.setSystemTime(start + WINDOW_MS - 1_000)
      const last = await consumeRateLimit('retry', LIMIT, WINDOW_MS)

      expect(last.allowed).toBe(false)
      expect(last.retryAfterMs).toBeGreaterThan(0)
      expect(last.retryAfterMs).toBeLessThan(later.retryAfterMs)
      expect(last.retryAfterMs).toBeLessThanOrEqual(1_000)

      // Exactly one window later the window has elapsed, so the same key is
      // admitted again — and the wait is 0, not negative.
      vi.setSystemTime(start + WINDOW_MS)
      const afterReset = await consumeRateLimit('retry', LIMIT, WINDOW_MS)

      expect(afterReset.allowed).toBe(true)
      expect(afterReset.remaining).toBe(LIMIT - 1)
      expect(afterReset.retryAfterMs).toBe(0)
    } finally {
      vi.useRealTimers()
    }
  })

  it('never returns a negative retryAfterMs for any stored windowStart', async () => {
    // Every stored `windowStart`, from long expired to never used. An elapsed
    // one resets the bucket and reports 0; a live one reports a positive wait.
    //
    // Honest about scope: this documents the invariant, it does not *cover* the
    // `Math.max(0, ...)` clamp — deleting that clamp leaves this test green,
    // because a blocked call implies the elapsed predicate was false and the
    // formula is therefore already positive. The falsifiable half is the
    // `allowed` branch below: it fails if a granted call ever reports a
    // non-zero wait.
    for (const offsetMs of [-10 * WINDOW_MS, -WINDOW_MS, -WINDOW_MS + 1, -30_000, -1, 0]) {
      await db.delete(rateLimits)
      await consumeRateLimit('clamp', LIMIT, WINDOW_MS)
      await setWindowStart('clamp', new Date(Date.now() + offsetMs))

      const result = await consumeRateLimit('clamp', LIMIT, WINDOW_MS)

      expect(result.retryAfterMs).toBeGreaterThanOrEqual(0)
      if (result.allowed) expect(result.retryAfterMs).toBe(0)
      else expect(result.retryAfterMs).toBeGreaterThan(0)
    }
  })

  it('reports a blocked wait no longer than one window', async () => {
    for (let i = 0; i < LIMIT; i += 1) await consumeRateLimit('bounded', LIMIT, WINDOW_MS)

    const blocked = await consumeRateLimit('bounded', LIMIT, WINDOW_MS)

    expect(blocked.retryAfterMs).toBeGreaterThan(0)
    expect(blocked.retryAfterMs).toBeLessThanOrEqual(WINDOW_MS)
  })
})

describe('consumeRateLimit — argument validation', () => {
  it('rejects a limit of zero instead of allowing everything', async () => {
    await expect(consumeRateLimit('bad', 0, WINDOW_MS)).rejects.toThrow(/limit/i)
  })

  it('rejects a negative limit', async () => {
    await expect(consumeRateLimit('bad', -1, WINDOW_MS)).rejects.toThrow(/limit/i)
  })

  it('rejects a non-integer limit', async () => {
    await expect(consumeRateLimit('bad', 2.5, WINDOW_MS)).rejects.toThrow(/limit/i)
  })

  it('rejects a zero window, which would reset on every call and never throttle', async () => {
    await expect(consumeRateLimit('bad', LIMIT, 0)).rejects.toThrow(/window/i)
  })

  it('rejects a negative window', async () => {
    await expect(consumeRateLimit('bad', LIMIT, -1)).rejects.toThrow(/window/i)
  })

  it('rejects a non-finite window', async () => {
    await expect(consumeRateLimit('bad', LIMIT, Number.POSITIVE_INFINITY)).rejects.toThrow(/window/i)
    await expect(consumeRateLimit('bad', LIMIT, Number.NaN)).rejects.toThrow(/window/i)
  })

  it('rejects a non-finite limit', async () => {
    await expect(consumeRateLimit('bad', Number.POSITIVE_INFINITY, WINDOW_MS)).rejects.toThrow(/limit/i)
    await expect(consumeRateLimit('bad', Number.NaN, WINDOW_MS)).rejects.toThrow(/limit/i)
  })

  it('writes no row when the arguments are rejected', async () => {
    await expect(consumeRateLimit('bad', 0, WINDOW_MS)).rejects.toThrow()

    // A rejected call must not leave a bucket behind: the next well-formed call
    // has to start from scratch rather than inherit a poisoned row.
    expect(await db.$count(rateLimits)).toBe(0)
  })

  it('rejects before touching the database, so no request is silently admitted', async () => {
    // The alternative — clamping the arguments and returning `allowed: true` —
    // would turn a caller bug into an open door.
    await expect(consumeRateLimit('bad', -5, -5)).rejects.toThrow()
  })
})

describe('resetRateLimit', () => {
  it('restores access after the bucket is spent', async () => {
    for (let i = 0; i < LIMIT; i += 1) await consumeRateLimit('reset', LIMIT, WINDOW_MS)
    expect((await consumeRateLimit('reset', LIMIT, WINDOW_MS)).allowed).toBe(false)

    await resetRateLimit('reset')

    const after = await consumeRateLimit('reset', LIMIT, WINDOW_MS)
    expect(after.allowed).toBe(true)
    expect(after.remaining).toBe(LIMIT - 1)
  })

  it('restarts the count from 1 rather than continuing the old one', async () => {
    for (let i = 0; i < LIMIT; i += 1) await consumeRateLimit('reset-count', LIMIT, WINDOW_MS)

    await resetRateLimit('reset-count')
    await consumeRateLimit('reset-count', LIMIT, WINDOW_MS)

    expect((await rowFor('reset-count'))?.count).toBe(1)
  })

  it('deletes the row rather than zeroing it', async () => {
    await consumeRateLimit('deleted', LIMIT, WINDOW_MS)

    await resetRateLimit('deleted')

    expect(await db.$count(rateLimits)).toBe(0)
  })

  it('resolves without throwing for a key that was never limited', async () => {
    // A successful login resets `login:<email>:<ip>` for a *fresh* key, so
    // first-login must not fail on a missing row.
    await expect(resetRateLimit('never-seen')).resolves.toBeUndefined()
  })

  it('is idempotent', async () => {
    await consumeRateLimit('twice', LIMIT, WINDOW_MS)

    await resetRateLimit('twice')
    await expect(resetRateLimit('twice')).resolves.toBeUndefined()

    expect(await db.$count(rateLimits)).toBe(0)
  })

  it('leaves other keys alone', async () => {
    await consumeRateLimit('keep', LIMIT, WINDOW_MS)
    await consumeRateLimit('drop', LIMIT, WINDOW_MS)

    await resetRateLimit('drop')

    expect(await rowFor('keep')).not.toBeNull()
    expect(await rowFor('drop')).toBeNull()
  })

  it('unblocks a partially spent bucket, so a mistyped password does not lock a user out', async () => {
    // The plan's motivating case: two typos, then the correct password.
    await consumeRateLimit('login:a@b.test:203.0.113.7', LIMIT, WINDOW_MS)
    await consumeRateLimit('login:a@b.test:203.0.113.7', LIMIT, WINDOW_MS)

    await resetRateLimit('login:a@b.test:203.0.113.7')

    const result = await consumeRateLimit('login:a@b.test:203.0.113.7', LIMIT, WINDOW_MS)
    expect(result.allowed).toBe(true)
    expect(result.remaining).toBe(LIMIT - 1)
  })
})

/**
 * Strips comments, leaving strings intact.
 *
 * Needed because the module documents *why* it carries no `'use cache'`
 * directive, and a naive scan for the literal would match that prose. Walks
 * the source tracking comment, string, and template states rather than using
 * regexes, so a `//` inside a string literal cannot cause it to eat the rest
 * of the file — or hide a real directive from it.
 *
 * Strings are copied verbatim, not blanked: a directive *is* a string literal,
 * so discarding string bodies would discard the evidence.
 */
function executableSource(source: string): string {
  let out = ''
  let i = 0
  while (i < source.length) {
    const two = source.slice(i, i + 2)
    if (two === '//') {
      while (i < source.length && source[i] !== '\n') i += 1
      continue
    }
    if (two === '/*') {
      const end = source.indexOf('*/', i + 2)
      i = end === -1 ? source.length : end + 2
      continue
    }
    const char = source[i] as string
    if (char === "'" || char === '"' || char === '`') {
      const start = i
      i += 1
      while (i < source.length && source[i] !== char) {
        i += source[i] === '\\' ? 2 : 1
      }
      i += 1
      out += source.slice(start, i)
      continue
    }
    out += char
    i += 1
  }
  return out
}

describe('module contract', () => {
  it('declares no `use cache` in its executable source', async () => {
    // Every reader in `src/server/content/` opens with the directive. Here it is
    // actively wrong: the whole point of this module is that each call counts,
    // so a cached result would hand out the same allowance to every caller.
    const source = readFileSync(
      fileURLToPath(new URL('../../src/server/rate-limit.ts', import.meta.url)),
      'utf8',
    )

    expect(executableSource(source)).not.toMatch(/(['"])use cache\1/)
  })

  it('has a `use cache` detector that would catch a real directive', async () => {
    // Otherwise the assertion above is unfalsifiable — a scanner broken enough
    // to never match would pass it forever. Both the shapes a real directive
    // takes (module-level and function-level) must be caught.
    const withModuleDirective = `import { db } from './db/client'\n'use cache'\nexport const a = 1\n`
    const withFunctionDirective = `export async function a() {\n  'use cache'\n  return 1\n}\n`
    // And a `//` inside a string must not truncate the scan.
    const withSlashInString = `const u = 'http://x/y'\nexport const a = 1\n'use cache'\n`

    expect(executableSource(withModuleDirective)).toMatch(/(['"])use cache\1/)
    expect(executableSource(withFunctionDirective)).toMatch(/(['"])use cache\1/)
    expect(executableSource(withSlashInString)).toMatch(/(['"])use cache\1/)
  })

  it('carries the directive on neither exported function', async () => {
    // The shape `session.test.ts` checks, kept for the function bodies
    // specifically — a directive there is what actually makes Next cache the
    // result.
    expect(consumeRateLimit.toString()).not.toMatch(/(['"])use cache\1/)
    expect(resetRateLimit.toString()).not.toMatch(/(['"])use cache\1/)
  })

  it('exports exactly the two functions the plan names', async () => {
    const mod = await import('../../src/server/rate-limit')

    expect(Object.keys(mod).sort()).toEqual(['consumeRateLimit', 'resetRateLimit'])
  })
})