import { appendFileSync, mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

/**
 * Where temp databases register themselves so `tests/setup/teardown.ts` can
 * remove them once every worker has exited.
 */
export const TEMP_DB_MANIFEST = join(tmpdir(), 'portfolio-vitest-temp-dbs.txt')

/**
 * Creates a throwaway database URL on a unique temp path.
 *
 * The directory is recorded rather than deleted in `afterAll` because
 * `@libsql/client`'s sqlite3 driver keeps the native file handle locked on
 * Windows after `close()` — verified against a bare `createClient` with no
 * drizzle and no proxy in the way. A worker still holds that handle while its
 * own `afterAll` runs, so removal there fails with EPERM; the handle is only
 * released at process exit. Global teardown runs after the workers are gone.
 *
 * Reusable rather than test-local: every integration test that needs a real
 * database hits this, starting with Task 4's seed test.
 */
export function createTempDbUrl(prefix = 'portfolio-db-'): { url: string } {
  const dir = mkdtempSync(join(tmpdir(), prefix))
  appendFileSync(TEMP_DB_MANIFEST, `${dir}\n`)
  return { url: `file:${join(dir, 'test.db')}` }
}