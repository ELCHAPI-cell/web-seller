# 05 · Espacios temáticos con cambio de luz (galería nocturna)
Tipo: escena 3D por salas con transición de iluminación
Encaja en sectores: barbería, restauración (bar de noche), taller mecánico (exposición de coches), reformas de alto nivel, aluminio (fachadas)
Medición: **Estimado a partir de vídeo** (30 fps, 11,3 s). Sin URL en vivo. Sin vista móvil.

## Composición (escritorio)
- Cada sección es una sala distinta con nombre propio ("La galería", "La biblioteca"…), mostrada a pantalla completa.
- Título de la sala abajo a la izquierda, con 1–2 líneas de texto y un enlace; menú mínimo arriba.
- Un objeto o elemento estrella por sala (un coche, una pared de pantallas, una estantería iluminada).
- El final sale al exterior del edificio (vista de fachada al atardecer).

## Composición (móvil) — propuesta, no visto
Encuadre vertical de cada sala; título y texto en un panel inferior; navegación entre salas con deslizar.

## Tipografía
Serif elegante o sans fina para el nombre de la sala; texto pequeño y claro sobre la imagen (con degradado oscuro debajo para contraste).

## Color y fondos
El mismo espacio cambia de luz: de día cálido y claro → de noche oscuro con focos y neón. Cada sala tiene su temperatura de color.

## Imágenes que necesita
Fotos reales del local de día y de noche (mismo encuadre) o render 3D. Sin material → avisar antes.

## Movimiento (estimado)
| Elemento | Disparador | Duración | Curva | Móvil |
|---|---|---|---|---|
| Paso de sala | scroll | ≈ 0,9–1,2 s | ease-in-out | deslizar horizontal |
| Cambio de luz día → noche | scroll dentro de la sala | ≈ 0,6 s (fundido) | lineal | igual |
| Título de sala | al llegar | ≈ 0,4 s | ease-out | igual |

## Alternativa sin movimiento
Una imagen por sala con su título; sin fundidos.

## Cómo se construye
Fundido entre dos imágenes del mismo encuadre (día/noche) o dos iluminaciones en Three.js; GSAP ScrollTrigger con pin por sala.

## Riesgos
Contraste del texto sobre escenas oscuras: siempre degradado o panel detrás.
