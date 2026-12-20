import { defineConfig, devices } from '@playwright/test'

// Runs against a production build: `npm run build` first (`npm run verify` does both).
export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  workers: 4, // the 3D scenes are drawn by the processor here: more at once starve each other
  use: { baseURL: 'http://localhost:3100', channel: 'chrome' },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1440, height: 900 } } },
    { name: 'mobile', use: { ...devices['Pixel 7'], channel: 'chrome' } },
  ],
  webServer: { command: 'npx next start -p 3100', url: 'http://localhost:3100', reuseExistingServer: false },
})
