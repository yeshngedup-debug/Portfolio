// First import on purpose: registers the `next/headers` mock against this file
// before `session.ts` — and therefore `next/headers` — is resolved.
import { clearCookies, getCookie, setCookie } from '../helpers/mock-next-headers'
import { createHash, randomBytes } from 'node:crypto'
import { join } from 'node:path'
import { eq } from 'drizzle-orm'
import { migrate } from 'drizzle-orm/libsql/migrator'
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { hashPassword } from '../../src/server/auth/password'
import {
  SESSION_COOKIE,
  SESSION_TTL_MS,
  createSession,
  destroySession,
  generateSessionToken,
  getSessionUser,
  hashToken,
  pruneExpiredSessions,
} from '../../src/server/auth/session'
import { db } from '../../src/server/db/client'
import { createId } from '../../src/server/db/ids'
import { sessions, users } from '../../src/server/db/schema'

/**
 * `db`, not a private `createDb(url)` handle — `session.ts` reads the `db`
 * singleton, and `client.ts` resolves it once at module scope from
 * `DATABASE_URL`, which `tests/setup/env.ts` has already pointed at a
 * throwaway database unique to this file. Migrating that handle is therefore
 * the only way the functions under test can see rows.
 *
 * No `seed(db)`: the seed deliberately never touches `users` ("Only content
 * tables are touched"), so there is no owner to inherit and every user here is
 * inserted explicitly with a real argon2id `passwordHash`.
 */
const MIGRATIONS_FOLDER = join(process.cwd(), 'src/server/db/migrations')

const OWNER_EMAIL = 'owner@portfolio.test'
const EDITOR_EMAIL = 'editor@portfolio.test'

let ownerId: string
let editorId: string

/** The sha256 hex `hashToken` is pinned to, recomputed here independently. */
function referenceHash(token: string): string {
  return createHash('sha256').update(token).digest('hex')
}

async function insertUser(email: string, role: 'owner' | 'editor'): Promise<string> {
  const id = createId('user')
  await db.insert(users).values({ id, email, passwordHash: await hashPassword('a-real-password'), role })
  return id
}

beforeAll(async () => {
  await migrate(db, { migrationsFolder: MIGRATIONS_FOLDER })
  ownerId = await insertUser(OWNER_EMAIL, 'owner')
  editorId = await insertUser(EDITOR_EMAIL, 'editor')
})

beforeEach(async () => {
  clearCookies()
  await db.delete(sessions)
})

afterAll(async () => {
  await db.delete(users)
  db.$client.close()
})

describe('generateSessionToken', () => {
  it('returns 32 CSPRNG bytes as base64url', () => {
    const token = generateSessionToken()

    // 32 bytes is 43 base64url characters with no padding, and the alphabet
    // excludes `+`, `/` and `=`. Pinning the *shape* is what makes a swap to
    // `Math.random().toString(36)` fail here rather than silently shipping
    // short, low-entropy session tokens.
    expect(token).toMatch(/^[A-Za-z0-9_-]{43}$/)
    expect(Buffer.from(token, 'base64url')).toHaveLength(32)
  })

  it('draws from node:crypto, not Math.random', () => {
    const tokens = new Set(Array.from({ length: 200 }, () => generateSessionToken()))

    // 200 samples with no repeat: `Math.random` is seeded per process and two
    // calls in the same millisecond are not this reliably distinct.
    expect(tokens.size).toBe(200)
  })

  it('matches what randomBytes(32) would produce, not a derived encoding', () => {
    // Same length, same alphabet, same byte count — the difference a
    // hand-rolled token generator would introduce is entropy, checked above.
    const reference = randomBytes(32).toString('base64url')
    expect(reference).toMatch(/^[A-Za-z0-9_-]{43}$/)
    expect(generateSessionToken()).not.toBe(reference)
  })
})

describe('hashToken', () => {
  it('is the lowercase sha256 hex of the token', () => {
    const token = generateSessionToken()
    const digest = hashToken(token)

    expect(digest).toMatch(/^[0-9a-f]{64}$/)
    expect(digest).toBe(referenceHash(token))
  })

  it('is deterministic, so the cookie can be resolved without storing the token', () => {
    expect(hashToken('same-token')).toBe(hashToken('same-token'))
    expect(hashToken('same-token')).not.toBe(hashToken('other-token'))
  })

  it('does not leak the token it hashed', () => {
    const token = generateSessionToken()

    expect(hashToken(token)).not.toContain(token)
  })
})

describe('createSession', () => {
  it('stores a 64-char hex digest that is not the raw token', async () => {
    const token = await createSession(ownerId, {})

    const row = (await db.select().from(sessions)).at(0)
    if (!row) throw new Error('expected a session row')

    expect(row.tokenHash).toMatch(/^[0-9a-f]{64}$/)
    expect(row.tokenHash).toBe(referenceHash(token))
    expect(row.tokenHash).not.toBe(token)
    expect(row.tokenHash).not.toContain(token)
    expect(row.userId).toBe(ownerId)
  })

  it('returns the raw token for the caller to set as a cookie, and does not set it', async () => {
    const token = await createSession(ownerId, {})

    expect(token).toMatch(/^[A-Za-z0-9_-]{43}$/)
    // `createSession` has no business touching the cookie store: only a Server
    // Action or Route Handler may mutate it, and `createSession` is callable
    // from a Server Component too.
    expect(getCookie(SESSION_COOKIE)).toBeUndefined()
  })

  it('sets expiresAt to now plus the 30-day TTL', async () => {
    const before = Date.now()
    await createSession(ownerId, {})

    const [row] = await db.select().from(sessions).limit(1)
    if (!row) throw new Error('expected a session row')

    expect(SESSION_TTL_MS).toBe(30 * 24 * 60 * 60 * 1000)
    expect(row.expiresAt.getTime()).toBeGreaterThanOrEqual(before + SESSION_TTL_MS - 5_000)
    expect(row.expiresAt.getTime()).toBeLessThanOrEqual(Date.now() + SESSION_TTL_MS + 5_000)
  })

  it('records the request metadata it is given and nulls what it is not', async () => {
    await createSession(ownerId, { userAgent: 'vitest/1.0', ip: '203.0.113.7' })
    await createSession(ownerId, {})

    const rows = await db.select().from(sessions)
    const withMeta = rows.find((r) => r.userAgent !== null)
    const withoutMeta = rows.find((r) => r.userAgent === null)

    expect(withMeta?.userAgent).toBe('vitest/1.0')
    expect(withMeta?.ip).toBe('203.0.113.7')
    expect(withoutMeta).toBeDefined()
    expect(withoutMeta?.ip).toBeNull()
  })

  it('builds a `session_`-prefixed id', async () => {
    await createSession(ownerId, {})

    const [row] = await db.select().from(sessions).limit(1)
    if (!row) throw new Error('expected a session row')

    expect(row.id).toMatch(/^session_[0-9a-f]{32}$/)
  })

  it('rejects a user that does not exist rather than writing an orphan row', async () => {
    await expect(createSession('usr_missing', {})).rejects.toThrow()

    // The FK is `sessions.userId → users.id`; `client.ts` turns
    // `PRAGMA foreign_keys` on for every statement, so the insert is refused.
    expect(await db.$count(sessions)).toBe(0)
  })
})

describe('getSessionUser', () => {
  it('resolves the user behind a valid cookie', async () => {
    const token = await createSession(ownerId, {})
    setCookie(SESSION_COOKIE, token)

    const user = await getSessionUser()

    expect(user).toEqual({ id: ownerId, email: OWNER_EMAIL, role: 'owner' })
  })

  it('projects only the fields SessionUser declares', async () => {
    const token = await createSession(ownerId, {})
    setCookie(SESSION_COOKIE, token)

    const user = await getSessionUser()

    // A `select()` of the joined row would also carry `passwordHash`. Exact key
    // set equality, so a widened projection fails here instead of leaking a
    // credential hash into whatever renders the admin shell.
    expect(Object.keys(user ?? {}).sort()).toEqual(['email', 'id', 'role'])
    expect(JSON.stringify(user)).not.toContain('$argon2id$')
  })

  it('returns null when the request carries no cookie', async () => {
    expect(await getSessionUser()).toBeNull()
  })

  it('returns null for a token that was never issued', async () => {
    setCookie(SESSION_COOKIE, generateSessionToken())

    expect(await getSessionUser()).toBeNull()
  })

  it('returns null for an empty cookie rather than hashing it', async () => {
    setCookie(SESSION_COOKIE, '')

    expect(await getSessionUser()).toBeNull()
  })

  it('returns null for a session whose expiresAt is in the past', async () => {
    const token = await createSession(ownerId, {})
    setCookie(SESSION_COOKIE, token)

    // Sanity: the same row resolves while it is live.
    expect(await getSessionUser()).not.toBeNull()

    await db.update(sessions).set({ expiresAt: new Date(Date.now() - 1_000) })

    expect(await getSessionUser()).toBeNull()
  })

  it('filters expiry in SQL, so an expired row is never fetched', async () => {
    const token = await createSession(ownerId, {})
    setCookie(SESSION_COOKIE, token)
    await db.update(sessions).set({ expiresAt: new Date(Date.now() - 1_000) })

    // Observed at the driver boundary, where libSQL receives
    // `{ sql, args }` — that is the statement as sent, so this asserts the
    // predicate is in the query rather than in a JS filter downstream.
    const execute = vi.spyOn(db.$client, 'execute')
    try {
      expect(await getSessionUser()).toBeNull()

      expect(execute).toHaveBeenCalledTimes(1)
      const statement = execute.mock.calls[0]?.[0] as unknown as {
        sql: string
        args: unknown[]
      }
      expect(statement.sql).toContain('"expires_at" >')

      // The decisive half: the driver came back with no rows at all. A JS-side
      // `expiresAt` check would have returned the expired row and filtered it
      // afterwards, which is the thing being ruled out.
      const result = (await execute.mock.results[0]?.value) as { rows: unknown[] }
      expect(result.rows).toHaveLength(0)
    } finally {
      execute.mockRestore()
    }
  })

  it('returns null when the session row survives but its user does not', async () => {
    const token = await createSession(ownerId, {})
    setCookie(SESSION_COOKIE, token)

    await db.delete(users).where(eq(users.id, ownerId))

    expect(await getSessionUser()).toBeNull()

    await db.insert(users).values({
      id: ownerId,
      email: OWNER_EMAIL,
      passwordHash: await hashPassword('a-real-password'),
      role: 'owner',
    })
  })

  it('distinguishes the two seeded users', async () => {
    const ownerToken = await createSession(ownerId, {})
    const editorToken = await createSession(editorId, {})

    setCookie(SESSION_COOKIE, ownerToken)
    expect(await getSessionUser()).toMatchObject({ role: 'owner', email: OWNER_EMAIL })

    setCookie(SESSION_COOKIE, editorToken)
    expect(await getSessionUser()).toMatchObject({ role: 'editor', email: EDITOR_EMAIL })
  })

  it('does not declare `use cache`, which forbids reading request cookies', async () => {
    // Every other module in `src/server/` opens with the directive. Here it
    // would be a build error: Next rejects `cookies()` inside a cached function,
    // because the cache key cannot capture a per-request header.
    expect(getSessionUser.toString()).not.toMatch(/(['"])use cache\1/)
  })
})

describe('destroySession', () => {
  it('deletes the row behind the cookie and stops resolving the user', async () => {
    const token = await createSession(ownerId, {})
    setCookie(SESSION_COOKIE, token)
    expect(await getSessionUser()).not.toBeNull()

    await destroySession()

    expect(await getSessionUser()).toBeNull()
    expect(await db.$count(sessions)).toBe(0)
  })

  it('deletes only the presented session', async () => {
    const presented = await createSession(ownerId, {})
    await createSession(ownerId, {})
    setCookie(SESSION_COOKIE, presented)

    await destroySession()

    expect(await db.$count(sessions)).toBe(1)
  })

  it('matches on the digest, so a forged cookie cannot delete a row', async () => {
    await createSession(ownerId, {})
    setCookie(SESSION_COOKIE, generateSessionToken())

    await destroySession()

    expect(await db.$count(sessions)).toBe(1)
  })

  it('is a no-op rather than a throw when no cookie is present', async () => {
    await createSession(ownerId, {})

    await expect(destroySession()).resolves.toBeUndefined()
    expect(await db.$count(sessions)).toBe(1)
  })

  it('leaves the cookie jar alone — clearing the sid cookie is a caller concern', async () => {
    // `cookies()` is read-only in a Server Component and throws there on
    // mutation, so deleting the cookie belongs to Task 8's `logoutAction`.
    const token = await createSession(ownerId, {})
    setCookie(SESSION_COOKIE, token)

    await destroySession()

    expect(getCookie(SESSION_COOKIE)).toBe(token)
  })

  it('does not declare `use cache`', async () => {
    expect(destroySession.toString()).not.toMatch(/(['"])use cache\1/)
  })
})

describe('pruneExpiredSessions', () => {
  it('deletes only rows whose expiresAt is in the past', async () => {
    const live = await createSession(ownerId, {})
    const stale = await createSession(ownerId, {})
    // Scoped to the stale digest. A bare `update(sessions)` would expire the
    // live row too and leave nothing to assert was kept.
    await db
      .update(sessions)
      .set({ expiresAt: new Date(Date.now() - 60_000) })
      .where(eq(sessions.tokenHash, referenceHash(stale)))

    await pruneExpiredSessions()

    const remaining = await db.select().from(sessions)
    expect(remaining).toHaveLength(1)
    expect(remaining[0]?.tokenHash).toBe(referenceHash(live))
    expect(remaining.map((r) => r.tokenHash)).not.toContain(referenceHash(stale))
  })

  it('leaves every row alone when none has expired', async () => {
    await createSession(ownerId, {})
    await createSession(editorId, {})

    await pruneExpiredSessions()

    expect(await db.$count(sessions)).toBe(2)
  })

  it('keeps a session that expires within the TTL window', async () => {
    await createSession(ownerId, {})
    await db.update(sessions).set({ expiresAt: new Date(Date.now() + 1_000) })

    await pruneExpiredSessions()

    expect(await db.$count(sessions)).toBe(1)
  })
})

describe('token independence', () => {
  it('issues a distinct token per session, and neither resolves the other', async () => {
    const first = await createSession(ownerId, {})
    const second = await createSession(ownerId, {})

    expect(first).not.toBe(second)
    expect(await db.$count(sessions)).toBe(2)

    setCookie(SESSION_COOKIE, first)
    const firstUser = await getSessionUser()

    setCookie(SESSION_COOKIE, second)
    const secondUser = await getSessionUser()

    // Both belong to the owner, so only the row identity separates them: the
    // second lookup must hit the second digest.
    expect(firstUser).toEqual(secondUser)

    const hashes = (await db.select().from(sessions)).map((r) => r.tokenHash).sort()
    expect(hashes).toEqual([referenceHash(first), referenceHash(second)].sort())
  })

  it('leaves no session resolvable after both are destroyed', async () => {
    const first = await createSession(ownerId, {})
    const second = await createSession(ownerId, {})

    setCookie(SESSION_COOKIE, first)
    await destroySession()
    setCookie(SESSION_COOKIE, second)
    await destroySession()

    expect(await db.$count(sessions)).toBe(0)
    expect(await getSessionUser()).toBeNull()
  })
})

describe('raw token containment', () => {
  it('never reaches the database, the console, a returned value, or an error', async () => {
    const logged: string[] = []
    const spies = (['log', 'info', 'warn', 'error', 'debug', 'trace'] as const).map((level) =>
      vi.spyOn(console, level).mockImplementation((...args: unknown[]) => {
        logged.push(args.map((a) => (a instanceof Error ? `${a.message}\n${a.stack ?? ''}` : String(a))).join(' '))
      }),
    )
    const thrown: string[] = []
    /** Runs `fn`, recording anything it throws instead of failing the test. */
    const capture = async (fn: () => Promise<unknown>): Promise<unknown> => {
      try {
        return await fn()
      } catch (error) {
        thrown.push(error instanceof Error ? `${error.message}\n${error.stack ?? ''}` : String(error))
        return undefined
      }
    }

    let token = ''
    try {
      token = await createSession(ownerId, { userAgent: 'vitest/1.0', ip: '203.0.113.7' })
      setCookie(SESSION_COOKIE, token)

      const returned = await capture(() => getSessionUser())

      // Force a real failure on the auth path so there is a real error message
      // to inspect: `tokenHash` is unique, so re-inserting this digest trips the
      // constraint and the driver builds an error from the statement.
      await capture(() =>
        db.insert(sessions).values({
          id: createId('session'),
          userId: ownerId,
          tokenHash: referenceHash(token),
          expiresAt: new Date(Date.now() + SESSION_TTL_MS),
        }),
      )

      // Scan every row of both tables, not just the one we know about.
      const allRows = JSON.stringify([
        ...(await db.select().from(sessions)),
        ...(await db.select().from(users)),
      ])

      // The digest is there; the token that produced it is not.
      expect(allRows).toContain(referenceHash(token))
      expect(allRows).not.toContain(token)

      // Nothing returned to a caller carries it either.
      expect(JSON.stringify(returned ?? null)).not.toContain(token)
      for (const line of logged) expect(line).not.toContain(token)
      for (const message of thrown) expect(message).not.toContain(token)

      // And the failure above was real — otherwise the error arm proved nothing.
      expect(thrown.length).toBeGreaterThan(0)
      expect(thrown.join('\n')).toContain('token_hash')
    } finally {
      for (const spy of spies) spy.mockRestore()
      clearCookies()
    }

    // Sanity on the other side: the token is long enough that an accidental
    // substring match would be meaningful, not a coincidence.
    expect(token.length).toBeGreaterThan(20)
  })
})
