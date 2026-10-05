import { createHash, randomBytes } from 'node:crypto'
import { and, eq, gt, lt } from 'drizzle-orm'
import { cookies } from 'next/headers'
import { db } from '../db/client'
import { createId } from '../db/ids'
import { sessions, users } from '../db/schema'

/** Name of the cookie carrying the raw session token. Task 19's matcher keys off this. */
export const SESSION_COOKIE = 'sid'

/** 30 days. A fresh login re-issues the row; there is no sliding expiry. */
export const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000

/**
 * The authenticated principal, projected from `sessions` ⋈ `users`.
 *
 * **`name` is deliberately absent.** The plan types this as
 * `{ id; email; name; role }` (plan:468), but Task 2's `users` table has no
 * `name` column — `schema.test.ts` pins its six columns exactly, and Task 2 is
 * frozen. Rather than derive a "name" from the local part of the email, the
 * field is dropped: a derived value would be typed as a person's identity
 * while being a guess derived from an address, so Task 19's admin shell would
 * render `owner` from `owner@…` as though it were a display name. Omitting it
 * makes the gap a compile error at the point someone needs a name to display,
 * which is where the real decision belongs — add the column, or render
 * `email`.
 *
 * `passwordHash` is excluded for the same reason it must never leave the
 * database: the projection below is the only data Task 19 receives.
 */
export type SessionUser = {
  id: string
  email: string
  role: 'owner' | 'editor'
}

/**
 * 32 CSPRNG bytes, base64url.
 *
 * `randomBytes` and never `Math.random`: `Math.random` is a seeded xorshift, so
 * its output is predictable from a handful of observed values and a session
 * token is a bearer credential. 32 bytes of base64url is 43 characters with no
 * padding, which is why the cookie is opaque rather than a fixed-width id.
 */
export function generateSessionToken(): string {
  return randomBytes(32).toString('base64url')
}

/**
 * The only form of the token that is ever written down.
 *
 * sha256 rather than argon2: the lookup is by index, not by scan, so there is no
 * brute-force channel to slow down, and a fast digest keeps the admin hot path
 * cheap. It is only safe because the token carries 256 bits of entropy — a
 * password must never come through this function.
 *
 * Deterministic on purpose: that is what lets `getSessionUser` resolve a
 * cookie it has never seen against a row it never stored the token for.
 */
export function hashToken(token: string): string {
  return createHash('sha256').update(token).digest('hex')
}

/**
 * Issues a session and returns the **raw** token.
 *
 * The caller — Task 8's `loginAction` — is responsible for setting it as the
 * `sid` cookie. It is deliberately not done here: `createSession` is also
 * callable from a Server Component, where `cookies()` is read-only and a write
 * throws.
 *
 * Only `hashToken(token)` is persisted, so a database leak does not hand over
 * live sessions. The raw token exists in exactly two places: this return value,
 * and the caller's cookie write. It is never logged, never interpolated into an
 * error, and `tests/integration/session.test.ts` asserts all three.
 */
export async function createSession(
  userId: string,
  meta: { userAgent?: string; ip?: string },
): Promise<string> {
  const token = generateSessionToken()

  await db.insert(sessions).values({
    id: createId('session'),
    userId,
    tokenHash: hashToken(token),
    expiresAt: new Date(Date.now() + SESSION_TTL_MS),
    userAgent: meta.userAgent ?? null,
    ip: meta.ip ?? null,
  })

  return token
}

/**
 * The user behind the request's `sid` cookie, or `null`.
 *
 * **No `'use cache'`, unlike every other module in `src/server/`.** The
 * directive is wrong here, not merely unnecessary: `cookies()` reads
 * request-scoped state, and a cached function's key is derived from its
 * arguments, so Next cannot tell two requests apart and forbids the call
 * outright. Adding the directive to match its neighbours would make this module
 * uncallable from a Server Component.
 *
 * The expiry predicate is in SQL rather than JS, for the same reason Task 5's
 * readers filter in SQL: what the query returns is what the caller believes, so
 * an expired row is never fetched and cannot leak through a forgotten check.
 *
 * Returns `null` for every miss — no cookie, unknown token, expired row, or a
 * session whose user has been deleted — because to the caller they are one
 * outcome: not signed in.
 */
export async function getSessionUser(): Promise<SessionUser | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value
  if (!token) return null

  const rows = await db
    .select({ id: users.id, email: users.email, role: users.role })
    .from(sessions)
    .innerJoin(users, eq(sessions.userId, users.id))
    .where(and(eq(sessions.tokenHash, hashToken(token)), gt(sessions.expiresAt, new Date())))
    .limit(1)

  return rows[0] ?? null
}

/**
 * Revokes the request's current session.
 *
 * Deletes by `tokenHash`, so a forged cookie matches nothing and cannot delete
 * a row it does not own. **No `'use cache'`**, for the reason `getSessionUser`
 * documents.
 *
 * The `sid` cookie is deliberately left in place. Clearing it is Task 8's
 * `logoutAction`'s job, because cookie mutation is only legal in a Server
 * Action or Route Handler and this function is also callable from a Server
 * Component, where `cookies().delete()` throws. A stale cookie pointing at a
 * deleted row is inert: the next `getSessionUser` resolves `null`.
 *
 * A missing cookie is a no-op, not an error — logout has to be idempotent.
 */
export async function destroySession(): Promise<void> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value
  if (!token) return

  await db.delete(sessions).where(eq(sessions.tokenHash, hashToken(token)))
}

/**
 * Deletes every session that has already expired.
 *
 * `expiresAt < now`, strictly: a row expiring this instant is still a live
 * session and must survive to be resolved once more. Rows are left in place
 * after expiry rather than deleted inline so that `getSessionUser` never has to
 * decide between "expired" and "absent" — both are `null` to it, but only one
 * of them is a row that needs sweeping. Suitable for a cron or route handler;
 * nothing schedules it yet.
 */
export async function pruneExpiredSessions(): Promise<void> {
  await db.delete(sessions).where(lt(sessions.expiresAt, new Date()))
}
