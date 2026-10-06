import type { PlaywrightTestConfig } from '@playwright/test'

/**
 * Visual fidelity gate (plan Task 20).
 *
 * The comparison must run against a production build —
 * dev-mode CSS and hydration differ enough to produce
 * false positives — so the webServer runs the full build
 * before starting. The database is seeded first: the
 * home route serves the "run npm run db:seed" stub
 * until siteSettings exists, and the baseline was
 * captured from the seeded content.
 *
 * reuseExistingServer is deliberately false: a stale dev
 * server on the port would invalidate the comparison.
 */
const config: PlaywrightTestConfig = {
  testDir: './tests/visual',
  testMatch: /fidelity\.spec\.ts/,
  timeout: 120_000,
  use: {
    baseURL: 'http://localhost:3000',
    actionTimeout: 10_000,
  },
  webServer: {
    command:
      'npm run db:seed && npm run build && npm run start -- --port 3000',
    url: 'http://localhost:3000',
    reuseExistingServer: false,
    timeout: 10 * 60 * 1000,
  },
}

export default config
