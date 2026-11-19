# 03 · Recorrido de cámara por estancias (walkthrough)
Tipo: escena 3D / secuencia de imágenes (cámara que avanza por un espacio)
Encaja en sectores: reformas, carpintería, aluminio, peluquería, barbería, clínica, restauración (enseñar el local o el trabajo terminado)
Medición: **Estimado a partir de vídeo** (30 fps, 10,9 s). Sin URL en vivo. Sin vista móvil.

## Composición (escritorio)
- Pantalla completa: la web ES el espacio. Menú mínimo arriba (logo a la izquierda, 3–4 enlaces), casi invisible.
- El scroll mueve la cámara hacia delante por un interior: tienda → salón → baño… cada estancia es un "capítulo".
- Puntos interactivos (círculo blanco pequeño) sobre objetos de la escena para abrir información.
- Indicador discreto abajo (progreso / nombre de la estancia).

## Composición (móvil) — propuesta, no visto
Encuadre vertical de la misma escena (cámara más atrás); nombre de la estancia en grande abajo; puntos interactivos más grandes (mín. 44 px).

## Tipografía
Casi no hay texto en pantalla: menú y etiquetas pequeñas en sans fina. El protagonismo es la imagen.

## Color y fondos
Tonos cálidos y neutros (madera, beige, piedra), iluminación de interiorismo con focos puntuales.

## Imágenes que necesita
Lo ideal: fotos reales del local/obra por estancia, o un vídeo recorrido grabado por el cliente. Con IA solo como ambiente genérico y marcado `[FOTO IA — sustituir]`; nunca simular que es el local real.

## Movimiento (estimado)
| Elemento | Disparador | Duración | Curva | Móvil |
|---|---|---|---|---|
| Avance de cámara | scroll (scrub) | cada estancia ≈ 0,6–1,8 s de movimiento visible | continuo con frenada al llegar a cada estancia | igual; tramos más cortos |
| Cambio de estancia | fin de tramo | ≈ 0,6 s | ease-in-out | fundido simple |
| Puntos interactivos | aparecen al parar | ≈ 0,3 s | ease-out | más grandes |

## Alternativa sin movimiento
Una foto fija por estancia en lista vertical con su título.

## Cómo se construye
Opción ligera (recomendada): vídeo del recorrido convertido en secuencia de imágenes (WebP) pintada en `<canvas>` según el scroll (GSAP ScrollTrigger scrub). Opción pesada: escena Three.js/Gaussian splat solo si hay escaneo real.

## Riesgos
Peso de la secuencia: máx. ~120 fotogramas por estancia en móvil, carga progresiva.
