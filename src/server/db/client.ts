import { createClient, type Client } from '@libsql/client'
import { drizzle } from 'drizzle-orm/libsql'
import * as schema from './schema'

/** Matches the plan's interface: later tasks import `db`, tests import `createDb`. */
const DEFAULT_URL = 'file:./dev.db'

/**
 * Client methods that can be the first statement a caller issues, and so must
 * not run before the pragma below has been applied.
 */
const SQL_ENTRYPOINTS = new Set([
  'execute',
  'batch',
  'executeMultiple',
  'transaction',
  'migrate',
])

/**
 * Turns foreign-key enforcement on for statements issued through the client.
 *
 * Two facts force this rather than a fire-and-forget pragma. SQLite defaults
 * `foreign_keys` to OFF and libSQL inherits that default, so all eight
 * `cascade`/`restrict` actions in the schema are inert declarations without it;
 * Turso documents the same default for remote databases. And the pragma is per
 * *connection*, not per database — libSQL's file driver hands out pooled
 * connections (`idle.pop() ?? new Database(...)`) and its docs note that each
 * `execute` runs in its own logical connection, so issuing the pragma once and
 * hoping later statements share that connection is not safe.
 *
 * The pragma is therefore memoised and awaited by the first statement of any
 * kind. `createDb` stays synchronous, which the plan's interface requires.
 */
function enforceForeignKeys(client: Client): Client {
  let ready: Promise<void> | undefined
  const ensure = (): Promise<void> =>
    (ready ??= client.executeMultiple('PRAGMA foreign_keys = ON;'))

  return new Proxy(client, {
    // Two-argument `Reflect.get` on purpose: passing the proxy as `receiver`
    // would read the driver's private fields (`#path`, `#closed`) off the
    // proxy and throw. Every function is therefore applied against the target
    // so `this` stays the real client.
    get(target, prop) {
      const value = Reflect.get(target, prop)
      if (typeof value !== 'function') return value

      const method = value as (...args: unknown[]) => unknown
      if (typeof prop !== 'string' || !SQL_ENTRYPOINTS.has(prop)) {
        return method.bind(target)
      }
      return (...args: unknown[]) => ensure().then(() => method.apply(target, args))
    },
  })
}

/**
 * One driver covers both environments: `@libsql/client` accepts both `file:`
 * and `libsql://` URLs, so local dev and Turso share this code path with no
 * environment branch.
 */
export function createDb(url: string) {
  // `concurrency: 1` pins the file driver to a single pooled connection, so
  // the pragma applied above survives for the life of the client. SQLite
  // serialises writers regardless, so this costs nothing locally. Remote
  // clients keep the driver default, where `concurrency` limits parallel HTTP
  // requests rather than pooled handles and serialising them would throttle
  // the site — their pragma coverage is verified in Milestone 6 against a real
  // Turso database rather than assumed here.
  const client = createClient(url.startsWith('file:') ? { url, concurrency: 1 } : { url })

  return drizzle(enforceForeignKeys(client), { schema })
}

export type Db = ReturnType<typeof createDb>

let _db: Db | undefined

export function getDb(): Db {
  _db ??= createDb(process.env.DATABASE_URL ?? DEFAULT_URL)
  return _db
}

export const db: Db = getDb()