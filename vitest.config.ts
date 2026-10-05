import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'node',
    globals: true,
    // Worker processes, not threads. The sqlite3 driver holds a native file
    // handle past `close()` on Windows, and with the `threads` pool the
    // workers share the main process, so nothing can release those handles
    // before global `teardown` runs. Forks exit, which releases them.
    pool: 'forks',
    // Runs before any test module is imported. Needed because `client.ts`
    // initialises `db` at module scope and reads `DATABASE_URL` there.
    setupFiles: ['./tests/setup/env.ts'],
    // Runs in the main process before and after the workers. Its `teardown`
    // export is where temp databases are deleted: the sqlite3 driver keeps the
    // Windows file handle locked past `close()`, so a worker's own `afterAll`
    // cannot remove them. Vitest 5 dropped the `globalTeardown` option.
    globalSetup: ['./tests/setup/global.ts'],
    // Playwright specs live in tests/e2e and run under `npx playwright
    // test` — they must never be picked up by the Vitest runner.
    include: ['tests/unit/**/*.test.ts', 'tests/integration/**/*.test.ts'],
  },
})
