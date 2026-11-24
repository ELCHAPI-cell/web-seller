# 004 · Web React: dos salidas, dist/ (3D aparte) y un solo archivo para doble clic
Estado: Validado (lo pidió Joan al aprobar el concepto)
Categoría: rendimiento
Webs donde se aplicó: Centre Veterinari de Cornellà v2 (24-11-2026)

## Problema concreto
Una web de Vite/React compilada no se abre con doble clic: Chrome bloquea en `file://` los scripts `type="module"` externos. Pero si se mete todo en un archivo, el móvil descargaría también el 3D (240 KB comprimido) que no usa.
Señales: web con React + 3D que Joan quiere enseñar como carpeta o adjunto.

## Qué se hizo
- `npm run build` → `dist/`: el 3D va en su propio archivo (import dinámico con `React.lazy`) y solo se pide en escritorio, sin versión ligera y con WebGL, después del primer pintado (`requestIdleCallback`).
- `npm run build:single` → `dist-un-archivo/index.html` con `vite-plugin-singlefile` (`assetsInlineLimit` enorme): JS, CSS, fuentes y fotos dentro de un HTML de 2,4 MB. Los scripts en línea `type="module"` sí funcionan en `file://`.
- `base: './'` para que `dist/` funcione en cualquier carpeta del servidor.

## Por qué
El móvil recibe 459 KB en vez de unos 700 KB, y Joan puede enseñar la muestra con doble clic. Las dos se comprueban: `qa/revisar.py` (descarga del 3D sí/no) y la prueba en `file://` (0 errores).

## Cuándo repetirlo
Siempre en webs React con piezas pesadas solo para escritorio. Si no hay 3D, basta con la salida de un archivo para la muestra y `dist/` para publicar.

## Resultado
v2 del veterinario: 0 errores en las dos salidas; el 3D no se descarga a 375 px ni con movimiento reducido.

## Cómo hacerlo (técnico)
`vite.config.js` con `mode === 'single'` → `viteSingleFile({ removeViteModuleLoader: true })`, `outDir: 'dist-un-archivo'`, `assetsInlineLimit: 100_000_000`, `cssCodeSplit: false`. Script `build:all` = las dos. Fuentes: copiar solo el woff2 latino a `src/assets/fonts` (los paquetes @fontsource incluirían todos los alfabetos dentro del archivo único).
