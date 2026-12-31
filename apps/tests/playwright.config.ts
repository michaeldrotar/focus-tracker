import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: 'list',
  use: {
    ...devices['Desktop Chrome'],
    // The ring appears straight away, so the tests don't wait for it to slide.
    contextOptions: { reducedMotion: 'reduce' },
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'vite pages',
    // Vite picks another port if this one is taken, such as by another worktree.
    wait: { stdout: /localhost:(?<PAGES_PORT>\d+)/ },
  },
})
