import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
  ],
  // Vitest reads its own config from `vitest.config` in Vite 7,
  // so we only expose `test` when running Vitest.
  ...(mode === 'test'
    ? {
        test: {
          environment: 'jsdom',
          globals: true,
          setupFiles: './src/test/setup-tests.ts',
        },
      }
    : {}),
}))
