import { createTempDbUrl } from '../helpers/temp-db'

/**
 * Runs before any test module is imported, which matters because
 * `src/server/db/client.ts` reads `DATABASE_URL` when `db` is initialised at
 * module scope.
 *
 * Pointing at a throwaway database keeps a test run from ever touching
 * `dev.db`. `??=` leaves an explicit `DATABASE_URL` alone so a single spec can
 * still choose its own. The directory is registered rather than deleted here,
 * because a worker still holds the SQLite file handle when its `afterAll`
 * runs — see `tests/setup/global.ts`.
 */
process.env.DATABASE_URL ??= createTempDbUrl('portfolio-env-').url

/**
 * Fixed so the Task 6+ auth tests hash deterministically. Not a real secret,
 * and never used outside tests — `tests/setup/env.ts` is test-only.
 */
process.env.AUTH_SECRET ??= 'test-only-auth-secret'