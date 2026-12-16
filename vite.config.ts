import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // The site is served from /Coursework/ on GitHub Pages.
  // The name must match the repository name exactly.
  base: '/Coursework/',
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
})