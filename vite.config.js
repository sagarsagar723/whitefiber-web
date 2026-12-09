import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path'

const rawBase = process.env.VITE_BASE_PATH || '/whitefiber-web/'
const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        'privacy-policy': resolve(__dirname, 'privacy-policy/index.html'),
        'terms-and-conditions': resolve(__dirname, 'terms-and-conditions/index.html'),
        sitemap: resolve(__dirname, 'sitemap/index.html'),
      },
    },
  },
})

