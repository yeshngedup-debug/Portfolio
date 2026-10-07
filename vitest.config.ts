import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  resolve: {
    // Mirrors tsconfig's `@/*` path so src modules resolve under Vitest.
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  test: {
    environment: 'node',
    globals: true,
    // Worker processes, so each test file's in-memory PGlite database lives
    // and dies with its own process.
    pool: 'forks',
    setupFiles: ['./tests/setup/env.ts'],
    // Playwright specs live in tests/e2e and run under `npx playwright
    // test` — they must never be picked up by the Vitest runner.
    include: ['tests/unit/**/*.test.ts', 'tests/integration/**/*.test.ts'],
  },
})
