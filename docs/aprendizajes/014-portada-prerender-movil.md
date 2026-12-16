# 014 · Portada generada de antemano para que el móvil cargue rápido
Estado: Validado (funcionó: LCP 3,15 s → 2,18 s, 29-11-2026)
Categoría: rendimiento / móvil
Webs donde se aplicó: Centre Veterinari de Cornellà v2 (24-11-2026 revisión; aplicado el 29-11-2026)

## Problema concreto
La web en React tardaba 3,15 s en mostrar lo principal en móvil (v1 en HTML: 2,1 s). Google considera bueno por debajo de ~2,5 s.

## Qué hacer
Prerender de la portada en el build (HTML ya generado), 3D y efectos pesados cargados después; medir con Lighthouse móvil (mediana de 3).

## Cuándo repetirlo
En todas las webs React con 3D o animación pesada.

## Resultado (29-11-2026, Lighthouse 12.8 móvil, mediana de 3)
| | Antes | Solo prerender | Prerender + React después del LCP (015) |
|---|---|---|---|
| LCP | 3,15 s | 3,11 s | **2,18 s** |
| FCP | 2,1 s | 2,1 s | 1,5 s |
| Rendimiento | 92 | 92 | 98 |

**El prerender solo no basta**: ver 015.

## Cómo hacerlo (técnico)
- `src/entry-prerender.jsx` (`renderToString(<App />)`) + `vite build --ssr … --outDir dist-prerender` + `prerender.mjs`, que mete el HTML en `dist/index.html`, corrige las rutas `/assets/` a `./assets/` y sube al `<head>` la precarga que React genera para la imagen con `fetchPriority="high"`.
- `ssr: { noExternal: true }` en `vite.config.js` para que Node no dependa de cómo publica cada librería.
- Nada que dependa del navegador en el primer render (fecha de "hoy", ancho de pantalla, movimiento reducido): se calcula en `useEffect`, o el HTML generado lo dejaría fijo en el día del build.
- En móvil la portada no se esconde para animarla (ya llega visible). En escritorio, una clase `intro` puesta por un script en el `<head>` la oculta un instante para que la animación no parpadee, con un tope de 4 s.
