import { readFileSync, rmSync } from 'node:fs'
import { TEMP_DB_MANIFEST } from '../helpers/temp-db'

/**
 * Removes every temp database registered with `createTempDbUrl`.
 *
 * Never throws. Teardown races worker shutdown, so a directory whose handle is
 * still held fails with EPERM — that is expected sometimes, not a defect, and
 * failing the suite over a file in the OS temp dir would be wrong. Anything
 * left behind keeps its manifest entry and is reclaimed by the next run's
 * `setup`, by which point the process that locked it is gone. Verified: with
 * the manifest dropped on failure instead, directories accumulated 2 → 4
 * across two runs and were never reclaimed.
 */
function cleanup(): void {
  let registered: string
  try {
    registered = readFileSync(TEMP_DB_MANIFEST, 'utf8')
  } catch {
    return
  }

  let incomplete = false
  for (const dir of registered.split('\n').filter(Boolean)) {
    try {
      rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 })
    } catch {
      // Still locked. The manifest entry has to survive so the next run's
      // `setup` can retry it — dropping the record here is what turns a
      // transient race into permanently leaked directories.
      incomplete = true
    }
  }

  // Only forget the paths once every one of them is actually gone.
  if (!incomplete) {
    rmSync(TEMP_DB_MANIFEST, { force: true })
  }
}

/**
 * Runs in Vitest's main process, before any worker starts.
 *
 * Clears anything a previous crashed run left registered. Those handles are
 * long released by now, so this is the one point they can actually be removed.
 *
 * Exported as a *named* `setup`, never as the default export: Vitest resolves
 * `globalSetup` as `if (m.default) { setup: m.default }` before it looks at
 * `m.setup`/`m.teardown`, so a default export silently discards `teardown`.
 */
export function setup(): void {
  cleanup()
}

/**
 * Runs in Vitest's main process, after every worker has exited.
 *
 * This is the only place temp databases can be deleted. The sqlite3 driver
 * keeps the native file handle locked on Windows past `close()` — verified
 * against a bare `createClient` with no drizzle and no proxy involved — and a
 * worker's own `afterAll` still runs while that handle is held.
 *
 * Vitest 5 removed the `globalTeardown` config option; a named `teardown`
 * export from a `globalSetup` module is the supported hook.
 */
export function teardown(): void {
  cleanup()
}