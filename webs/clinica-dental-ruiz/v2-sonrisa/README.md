# kit/ — motor común de WEB SELLER (método LowCort §4)

Maquinaria, **no diseño**: no trae colores, tipografías ni secciones (decisión de Joan: nada de plantillas). Cada web copia
el kit a `webs/<negocio>/v1-<idea>/` y escribe encima lo suyo: `src/protagonista-config.js`, `src/protagonista.js`,
`src/escenas.json`, `src/App.jsx` y los estilos. La demo que trae (una pieza de revolución con un aro) es solo para probar.

## Uso
```bash
cp -R kit webs/<negocio>/v1-<idea> && cd webs/<negocio>/v1-<idea> && rm -rf node_modules && npm install
npm ls gsap lenis react three          # va al INFORME
npm run laboratorio                    # PUERTA 1: capturas (3 ángulos + móvil) y vídeo de 5 s del protagonista solo
npm run render                         # póster, 24 fotogramas, fijas por escena y galería (public/render/)
npm run puerta                         # PUERTA DE CALIDAD: build + todo lo de abajo → qa/PUERTA.md
```
Para mirar: `npm run dev` → `/` (web), `/laboratorio/` (objeto solo), `/?editor=1` (editor de escenas), `/?debug=1`
(panel de modo y rendimiento), `/?fotogramas` (modo lento), `/?ligera` (imágenes fijas).

## Piezas
| Archivo | Qué hace | Sale de LowCort |
|---|---|---|
| `src/motor/director.js` | Lienzo fijo, escenas de `escenas.json` por sección, GSAP scrub + Lenis, dock, modos 3d / fotogramas / estatico, calidad adaptable, `?debug=1`, pausa fuera de pantalla | `lc-director.js` |
| `src/motor/escena-base.js` | Render, luz suave, entorno, brillo, partículas, cámara por pose (`setViewOffset`), `progreso`, `proyecta(parte)`, `cargarGLB` | `lc-escena.js` |
| `src/motor/formas.js` | Bisel, torno, formas desde SVG (logos), materiales premium, texturas por código, anclas | funciones del despertador |
| `src/motor/visor.js` | Girar arrastrando (ratón y dedo, flechas del teclado) con puntos tocables; presta el mismo lienzo | `lc-visor360.js` |
| `src/motor/editor.js` | `?editor=1`: deslizadores por escena (pose, luz, curva, duración) y «Copiar escenas.json» | nuevo (Joan 10/12) |
| `src/motor/util.js` | Ayudas sin three.js (el director no arrastra el 3D: three solo baja cuando hace falta) | — |
| `scripts/render.py` | Todas las imágenes desde la misma escena | `render_frames.py` |
| `scripts/laboratorio.py` | Capturas y vídeo de la puerta 1 | — |
| `scripts/puerta.py` | 375/390/1440 con y sin movimiento reducido (errores, desbordes, % de cada pantalla con contenido, **contraste real del texto sobre el 3D/fotos**), vídeos, modos, axe + teclado, Lighthouse móvil ×3 (peor), noindex y sin aggregateRating | `shots.py`, `accesibilidad.py`, `lighthouse.sh` |
| `scripts/prerender.mjs` | Portada ya generada en el HTML y React pedido tras pintar la imagen principal | aprendizajes 014–015 |
| `blender/fondo-base.py` | Fondo de ambiente por script (estudio sin esquinas, luz de ventana y cálida, varios estados, mismo encuadre) | `tools/fondos/habitacion.py` |

## Reglas que el kit ya cumple solo
- Móvil con 3D al primer gesto y menos partículas; lento → fotogramas; movimiento reducido → imágenes fijas (017J).
- Un solo contexto WebGL (el visor presta el lienzo). three.js va en un archivo aparte que se pide solo para el 3D.
- La portada se ve sin esperar a React ni al 3D (póster con `fetchpriority=high` + prerender).
- Lo que una web mejore del motor, vuelve aquí (fase 9 del método).

## Comprobado (17/12/2026, demo)
Puerta en VERDE: 0 errores y 0 desbordes en 375/390/1440 con y sin movimiento reducido; modos 3d / fotogramas / estatico
correctos; axe 0 fallos; Lighthouse móvil 100 (LCP 0,9 s) en las 3 pasadas. Editor, laboratorio y fondo de Blender probados.
