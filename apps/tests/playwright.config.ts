import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: 'list',
  use: {
    // The ring appears straight away, so the tests don't wait for it to slide.
    contextOptions: { reducedMotion: 'reduce' },
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      testIgnore: 'firefox.spec.ts',
      use: devices['Desktop Chrome'],
    },
    {
      name: 'firefox',
      testMatch: ['firefox.spec.ts', 'frameworks.spec.ts'],
      use: devices['Desktop Firefox'],
    },
  ],
  // Each server picks another port if its own is taken, such as by another worktree.
  webServer: [
    {
      command: 'vite pages',
      wait: { stdout: /localhost:(?<PAGES_PORT>\d+)/ },
    },
    {
      command: 'vite build pages/vue && vite preview pages/vue',
      wait: { stdout: /localhost:(?<VUE_PORT>\d+)/ },
    },
    {
      command: 'nuxt build pages/nuxt && nuxt preview pages/nuxt',
      wait: { stdout: /Listening on http:.+:(?<NUXT_PAGES_PORT>\d+)/ },
    },
  ],
})
