import { defineConfig } from 'tsup'

export default defineConfig((options) => ({
  entryPoints: ['src/index.ts', 'src/FocusRingArea.ts', 'src/UserFocusRing.ts'],
  format: ['cjs', 'esm'],
  dts: true,
  // Shares one count of the user's focus rings between the files.
  splitting: true,
  sourcemap: true,
  external: ['vue'],
  ...options,
}))
