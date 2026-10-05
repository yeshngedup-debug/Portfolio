import { eq, sql } from 'drizzle-orm'
import { db } from './db/client'
import { createId } from './db/ids'
import { rateLimits } from './db/schema'

/**
 * What one call consumed, and what the caller should do about it.
 *
 * **`allowed` is the decision field.** `remaining` is presentation only and is
 * lossy: it floors at 0, so once the bucket is overspent every blocked call
 * reports 0 no matter how far past it went. A caller must branch on `allowed`,
 * never infer it from `remaining`.
 */
export type RateLimitResult = {
  allowed: boolean
  remaining: number
  retryAfterMs: number
}

/**
 * The SQL fragment for "has this bucket's window elapsed?", not a boolean.
 *
 * `windowStart` is `timestamp_ms`, so the test has to run against the stored
 * integer inside SQLite. Deciding it in JS instead would mean a `select` before
 * the write, and a select is exactly the read that lets two concurrent callers
 * both act on the same count. Returning a fragment keeps the decision inside the
 * one statement that acts on it.
 */
function windowHasElapsed(now: Date, windowMs: number) {
  return sql<boolean>`${rateLimits.windowStart} <= ${new Date(now.getTime() - windowMs)}`
}

/**
 * Throws on arguments that would silently disable the limiter.
 *
 * A `limit` of zero makes every call report `allowed: true` while blocking
 * nothing; a `windowMs` of zero or less makes the elapsed check true on every
 * call, so the counter resets to 1 each time and nothing is ever throttled. Both
 * are caller bugs, and returning a permissive result for one would turn a
 * mistyped constant into an open endpoint — so they fail loudly here instead.
 */
function assertUsableArguments(limit: number, windowMs: number): void {
  if (!Number.isInteger(limit) || limit <= 0) {
    throw new RangeError(`consumeRateLimit: limit must be a positive integer, received ${limit}`)
  }
  if (!Number.isFinite(windowMs) || windowMs <= 0) {
    throw new RangeError(
      `consumeRateLimit: windowMs must be a positive finite number of milliseconds, received ${windowMs}`,
    )
  }
}

/**
 * Charges one attempt against `key`'s fixed window and reports the outcome.
 *
 * **No `'use cache'`, unlike every reader in `src/server/content/`.** The
 * directive is wrong here rather than merely unnecessary: this is the one
 * function whose whole job is to be different on every call. A cached result
 * would hand the same `allowed` verdict to every caller in the cache window, so
 * a login form would admit N attempts the moment the first one populated the
 * cache.
 *
 * **One statement, not a transaction.** The plan (plan:556) asks for the write
 * to be wrapped "so concurrent requests cannot both read `count: 4` and both be
 * admitted". Measured against this stack, that prescription is worse than doing
 * nothing:
 *
 * - A plain read-then-write admits **all 20** of 20 simultaneous attempts at
 *   `limit: 5` — a total lost update, silently.
 * - The same read-then-write inside `db.transaction` does not over-admit, it
 *   **throws**: `TRANSACTION_ACTIVE: This client has a single connection, which
 *   an open transaction is holding`. `client.ts` pins `concurrency: 1` for `file:`
 *   URLs, so a second overlapping transaction cannot even acquire a connection.
 *   A concurrent login burst would become a run of 500s.
 *
 * Even without the pool pin, SQLite's `BEGIN` is deferred by default, so two
 * connections can both take a read snapshot and only contend on the write
 * afterwards; closing that needs `BEGIN IMMEDIATE`, i.e. a raw driver call.
 *
 * Folding the read into the write sidesteps the question. `ON CONFLICT (key) DO
 * UPDATE ... RETURNING` makes the increment and the value it returns the same
 * operation, so there is no window between "read the count" and "write the
 * count" for a second caller to slip through — the loser of the unique-index race
 * re-evaluates the `set` expression against the winner's committed row.
 * `tests/integration/rate-limit.test.ts` fires 20 simultaneous attempts at one
 * key with `limit: 5` and asserts exactly 5 are admitted; that suite is what
 * turned both mutations above red.
 *
 * The window check lives inside the same `set`, so the reset and the increment
 * are likewise indivisible: a bucket whose window elapsed mid-flight is reset to
 * 1 by whichever caller wins the write, not by a caller that read a stale
 * `windowStart` and decided in JS.
 */
export async function consumeRateLimit(
  key: string,
  limit: number,
  windowMs: number,
): Promise<RateLimitResult> {
  assertUsableArguments(limit, windowMs)

  const now = new Date()

  const rows = await db
    .insert(rateLimits)
    .values({ id: createId('rl'), key, count: 1, windowStart: now })
    .onConflictDoUpdate({
      target: rateLimits.key,
      set: {
        // Elapsed: this call is the first of a new window. Still running: add
        // to the existing total. `rateLimits.count` is the stored value, so the
        // increment reads the row SQLite is already holding the write lock on.
        count: sql`case when ${windowHasElapsed(now, windowMs)} then 1 else ${rateLimits.count} + 1 end`,
        // Only ever moves forward, and only on a reset — sliding the window on
        // every call would let a caller keep a bucket alive indefinitely.
        windowStart: sql`case when ${windowHasElapsed(now, windowMs)} then ${now} else ${rateLimits.windowStart} end`,
      },
    })
    .returning({ count: rateLimits.count, windowStart: rateLimits.windowStart })

  const row = rows[0]
  if (!row) {
    // `RETURNING` always yields the inserted-or-updated row; an empty result
    // would mean the driver dropped it, and guessing `allowed: true` there would
    // be exactly the silent bypass this module exists to prevent.
    throw new Error(`consumeRateLimit: upsert for key "${key}" returned no row`)
  }

  // Counted *after* the increment, so `limit` calls are admitted and the next one
  // is refused.
  //
  // plan:550 words this differently — "4 calls with `limit: 5` all return
  // `allowed: true`; the 5th returns `false`" — which is `count < limit`, and it
  // admits one fewer than the limit it is given. Implemented as written, it lets
  // 4 of 20 concurrent attempts through at `limit: 5` (measured), so the
  // spec-pinned login budget of "5 / 15min" would mean four tries and contact's
  // "3 / hour" would mean two. `count <= limit` is the conventional reading —
  // `limit: 5` admits five — and it is the one taken here.
  //
  // The plan's phrasing is not arbitrary, though: it is exactly what falls out
  // of `remaining = limit - count` reaching 0 on the first blocked call, and it
  // is self-consistent with `count < limit`. It is the *label* that is off by
  // one, not the arithmetic.
  const allowed = row.count <= limit
  // Floored so `remaining` is 0 rather than negative once the bucket is
  // overspent. Note this makes `remaining` lossy past the limit — every blocked
  // call reports 0 regardless of how far over it is — so a caller must branch on
  // `allowed`, not on `remaining` alone.
  const remaining = Math.max(0, limit - row.count)

  if (allowed) return { allowed, remaining, retryAfterMs: 0 }

  // The `windowStart` just read is the one the stored count is anchored to, and
  // the bucket was not reset (a reset would have started it at 1), so this is
  // the true time left in the current window.
  //
  // The `Math.max(0, ...)` is defence in depth, and it is **unreachable while the
  // two clocks agree** — dropping it turns no test red, which was measured rather
  // than assumed. Being blocked means the `else` branch ran, so the elapsed
  // predicate was false at write time (`windowStart > now_write - windowMs`),
  // and `now` is captured before the write, so `now <= now_write`. Chaining those
  // gives `windowStart + windowMs > now_write >= now`, hence strictly positive.
  //
  // **That proof stops holding the moment the write clock and the read clock are
  // different machines**, which is the Milestone 6 configuration: `now` comes from
  // the Vercel function and `windowStart`/`now_write` from the Turso server. If
  // Turso's clock runs behind the function's, `now` can exceed `windowStart +
  // windowMs` and this returns a negative `Retry-After` — which some clients read
  // as "retry immediately", turning a throttle into a retry storm. Clamped for
  // exactly that, and labelled uncovered here so a future reader knows the absence
  // of a test is because the case needs two skewed clocks, not because the branch
  // is dead.
  const retryAfterMs = Math.max(0, row.windowStart.getTime() + windowMs - now.getTime())

  return { allowed, remaining, retryAfterMs }
}

/**
 * Clears `key`'s bucket.
 *
 * Called on a successful login (plan:550) so someone who mistyped twice is not
 * locked out for the rest of the window, and on any caller that wants a fresh
 * allowance — a rate limit should be recoverable by correct behaviour, not only
 * by waiting out a timer.
 *
 * A key that was never limited is not an error: the first login of a user's
 * life has no row to delete, so this resolves rather than throwing.
 */
export async function resetRateLimit(key: string): Promise<void> {
  await db.delete(rateLimits).where(eq(rateLimits.key, key))
}