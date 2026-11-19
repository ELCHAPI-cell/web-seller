# 04 · Proceso del producto en secuencia (de la materia al resultado)
Tipo: secuencia de imágenes ligada al scroll + tipografía grande
Encaja en sectores: restauración (cafetería, panadería), peluquería (antes → proceso → resultado), taller mecánico, carpintería, fontanería (el oficio paso a paso)
Medición: **Estimado a partir de vídeo** (30 fps, 9,9 s). Sin URL en vivo. Sin vista móvil.

## Composición (escritorio)
- Cada pantalla es un paso del proceso con un primer plano fotográfico a sangre: molinillo → granos cayendo → vertido → gota → taza.
- Titular corto y enorme en mayúsculas pesadas, a veces partido por el objeto (la palabra queda a ambos lados del producto, o el objeto pasa por delante).
- Datos técnicos pequeños junto al titular (temperatura, tiempo, gramos) — en nuestras webs, solo datos reales del negocio.
- Final: el resultado (la taza) y debajo un selector de productos/servicios en fichas pequeñas con foto.

## Composición (móvil) — propuesta, no visto
Imagen arriba a sangre (60 % del alto), titular debajo a 2 líneas, datos en una fila; selector final como carrusel horizontal.

## Tipografía
Sans muy pesada y ancha en mayúsculas para titulares de 2 palabras; detalle técnico en sans pequeña; acento manuscrito/cursiva fina puntual.

## Color y fondos
Fondos cálidos (crema, luz natural con sombras de ventana) alternando con negro para el momento dramático (la gota). El cambio claro ↔ oscuro marca los capítulos.

## Imágenes que necesita
Fotos o vídeo propio del proceso (lo ideal: un vídeo corto grabado con móvil, del que se sacan los fotogramas). Sin material propio → avisar antes de generar con IA.

## Movimiento (estimado)
| Elemento | Disparador | Duración | Curva | Móvil |
|---|---|---|---|---|
| Secuencia de fotogramas | scroll (scrub) | cada paso ≈ 0,5–1,6 s de movimiento visible | arranque fuerte y frenada (pico al 6–20 % del tramo) → ease-out marcado | igual |
| Titular que se abre alrededor del objeto | scroll | ≈ 0,8 s | ease-out | sin partir la palabra |
| Cambio claro ↔ oscuro | entre capítulos | ≈ 0,5 s | lineal | igual |
| Fichas finales | entrada en pantalla | ≈ 0,5 s, escalonadas | ease-out | carrusel |

## Alternativa sin movimiento
Una foto por paso con su titular, en vertical.

## Cómo se construye
Secuencia WebP en `<canvas>` con GSAP ScrollTrigger (scrub + pin por capítulo); titulares con transform/clip-path.

## Riesgos
Peso de imágenes: comprimir y precargar solo el capítulo siguiente.
