# 02 · Objetos flotantes en lienzo claro (editorial)
Tipo: escena 3D (objetos en el aire) + tipografía editorial
Encaja en sectores: peluquería (productos), clínica (estética), ferretería (producto), cualquier negocio con producto físico propio
Medición: **Estimado a partir de vídeo** (TikTok grabado a una pantalla, 30 fps, 16,6 s, con mano y cámara moviéndose). Sin URL en vivo. Sin vista móvil.

## Composición (escritorio)
- Fondo blanco roto, casi vacío. Varios objetos (envases, sobres, latas) flotan en el aire con leve giro, sin sombra fuerte.
- Al hacer scroll los objetos se acercan a cámara y se agrupan; detrás aparece un titular gigante a dos líneas en mayúsculas (el texto se superpone a los objetos).
- Después: un objeto queda solo en el centro y a su lado entran fichas pequeñas numeradas (#01, #02, #03…) con 2–3 líneas de datos, estilo etiqueta técnica.
- Textos verticales en los bordes de la pantalla (rótulos girados 90°) y bloques de texto pequeño en columnas.
- Cierre con titular gigante partido por una imagen pequeña incrustada entre palabras.

## Composición (móvil) — propuesta, no visto
Un objeto cada vez; titular a 3–4 líneas; fichas numeradas debajo en lista; rótulos verticales eliminados.

## Tipografía
Grotesca condensada/neutra en mayúsculas para titulares muy grandes (ocupan el ancho); texto de apoyo diminuto (≈11–12 px) en mayúsculas, interlineado amplio. Contraste extremo de tamaños.

## Color y fondos
Blanco/gris muy claro, objetos blancos o del color de marca; un solo acento de color en el objeto protagonista (rosa en el ejemplo).

## Imágenes que necesita
Recortes limpios de producto (PNG sin fondo) o modelos 3D. Sin fotos de producto propias → avisar a Joan antes de generar con IA.

## Movimiento (estimado)
| Elemento | Disparador | Duración | Curva | Móvil |
|---|---|---|---|---|
| Objetos flotando | continuo, en bucle | ciclo lento (varios segundos) | suave ida y vuelta | reducir a 1–2 objetos |
| Objetos se agrupan/acercan | scroll (scrub) | tramo ≈ 1 pantalla; picos de movimiento de 0,8–1,0 s | rápido al inicio y frena (pico al 25–40 % del tramo) → ease-out | igual, tramo más corto |
| Titular gigante | aparece con el agrupado | ≈ 0,8 s | ease-out | igual |
| Fichas numeradas | entrada en pantalla | ≈ 0,4 s | ease-out | igual |

## Alternativa sin movimiento
Composición fija: objetos colocados, titular y fichas visibles.

## Cómo se construye
Three.js con modelos sencillos o planos con PNG + GSAP ScrollTrigger (scrub) para posición/rotación; flotación con seno en requestAnimationFrame. Alternativa ligera: PNG con transform CSS.

## Riesgos
Varios objetos 3D a la vez pesan en móviles baratos: limitar a 3 y usar texturas pequeñas.
