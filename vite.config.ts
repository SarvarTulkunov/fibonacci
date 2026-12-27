import { attach } from './server/dev'
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
export default defineConfig({
  base: './',
  server: {
    fs: {
      deny: [
        '.env',
        '.env.*',
        '**/.local/**',
        '**/.dev.vars*',
        ...(process.env.VITEST ? [] : ['**/content/**', '**/db/**', '**/server/**']),
        '*.{crt,pem}',
        '**/.git/**',
      ],
    },
    watch: { ignored: ['**/.local/**'] },
  },
  plugins: [
    react(),
    { name: 'fibonacci-api', configureServer: attach, configurePreviewServer: attach },
  ],
  test: { include: ['src/**/*.test.{ts,tsx}'] },
})
