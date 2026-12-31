import { defineConfig } from 'tsup'

export default defineConfig((options) => [
  {
    entryPoints: [
      'src/index.ts',
      'src/FocusRingConfiguration.ts',
      'src/createOtherFocusRing.ts',
      'src/registerFocusRingArea.ts',
      'src/unregisterFocusRingArea.ts',
      'src/startUserFocusRing.ts',
      'src/stopUserFocusRing.ts',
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
