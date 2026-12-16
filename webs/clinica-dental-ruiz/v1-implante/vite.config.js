import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { resolve } from 'node:path'

// Kit WEB SELLER. Salidas:
//   npm run build  → dist/ con la portada ya generada en el HTML (prerender, aprendizajes 014 y 015).
//   laboratorio/   → el protagonista solo (puerta 1) — también se construye, para verlo sin servidor de desarrollo.
// render.html no se construye: solo lo usa scripts/render.py con el servidor de desarrollo.
export default defineConfig({
  base: './',
  ssr: { noExternal: true },
  plugins: [react(), tailwindcss()],
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
    rollupOptions: { input: { main: resolve('index.html'), laboratorio: resolve('laboratorio/index.html') } },
  },
})
