import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'node',
    globals: true,
    // Playwright specs live in tests/e2e and run under `npx playwright
    // test` — they must never be picked up by the Vitest runner.
    include: ['tests/unit/**/*.test.ts', 'tests/integration/**/*.test.ts'],
  },
})
