import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// Dos salidas (ver docs/aprendizajes/004):
//  - npm run build         → dist/        web normal, con la página ya generada en el HTML (prerender, aprendizaje 014);
//                                         el 3D va en un archivo aparte que el móvil nunca descarga.
//  - npm run build:single  → dist-un-archivo/index.html  todo en un solo HTML, solo para abrir con doble clic.
export default defineConfig(({ mode }) => {
  const single = mode === 'single'
  return {
    base: './',
    // Al generar la portada (prerender) se empaqueta todo para Node, sin depender de cómo publica cada librería.
    ssr: { noExternal: true },
    plugins: [react(), tailwindcss(), ...(single ? [viteSingleFile({ removeViteModuleLoader: true })] : [])],
    build: single
      ? { outDir: 'dist-un-archivo', assetsInlineLimit: 100_000_000, cssCodeSplit: false }
      : { outDir: 'dist', assetsInlineLimit: 0 },
  }
})
