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
