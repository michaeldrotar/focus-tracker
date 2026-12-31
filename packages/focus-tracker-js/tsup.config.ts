import { defineConfig } from 'tsup'

export default defineConfig((options) => [
  {
    entryPoints: [
      'src/index.ts',
      'src/FocusTrackerConfiguration.ts',
      'src/createOtherFocusTracker.ts',
      'src/registerFocusTrackerConfiguration.ts',
      'src/unregisterFocusTrackerConfiguration.ts',
      'src/startUserFocusTracker.ts',
      'src/stopUserFocusTracker.ts',
    ],
    format: ['cjs', 'esm'],
    dts: true,
    // Shares one copy of the state between the files, or they can't work together.
    splitting: true,
    sourcemap: true,
    external: [],
    ...options,
  },
  // For script tags, which can't load the formats above.
  {
    entryPoints: ['src/index.ts'],
    format: ['iife'],
    sourcemap: true,
    ...options,
  },
])
