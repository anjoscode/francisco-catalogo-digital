import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    __VISUAL_CATALOG_PREVIEW__: JSON.stringify(
      process.env.VERCEL_ENV === 'preview' && process.env.VERCEL_GIT_COMMIT_REF === 'preview/vitrine-francisco',
    ),
  },
  server: { proxy: { '/api': { target: 'http://127.0.0.1:5000', changeOrigin: true, headers: { origin: 'http://localhost:5173' } } } },
  preview: { proxy: { '/api': { target: 'http://127.0.0.1:5000', changeOrigin: true, headers: { origin: 'http://localhost:5173' } } } },
})
