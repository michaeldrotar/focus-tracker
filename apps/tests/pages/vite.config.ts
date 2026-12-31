import { defineConfig } from 'vite'

// Files that other tools write in here while the tests run would reload the pages.
export default defineConfig({ server: { watch: null } })
