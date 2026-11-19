# 01 · Producto fijo central que se transforma por capítulos
Tipo: producto fijo central
Encaja en sectores: peluquería, barbería, clínica, aluminio, carpintería, taller mecánico (cuando hay un objeto o resultado protagonista)
Medición: **Estimado a partir de capturas** (vídeo de referencia de un reloj, 88 fotogramas cada 0,25 s). Falta la URL en vivo para medir velocidad y curva reales.

## Composición (escritorio)
- Un objeto protagonista anclado en el centro mientras la página avanza; cada capítulo cambia su ángulo, escala o el detalle que se enseña.
- Palabra gigante detrás del objeto (capa de fondo).
- Anotaciones con línea fina que apuntan a partes del objeto.
- Contadores numéricos que suben al entrar en pantalla (solo con cifras reales del negocio).
- Selector de colores/variantes que cambia el objeto; tabla comparativa al final.

## Composición (móvil 375–390 px) — propuesta, pendiente de medir
- Objeto arriba ocupando ~50 % del alto; texto debajo.
- Anotaciones laterales → lista numerada bajo el objeto.
- Palabra gigante reducida o eliminada si tapa el objeto.

## Tipografía
Sans grotesca pesada para titulares muy grandes; cuerpo pequeño y neutro; mucho contraste de tamaños.

## Color y fondos
Fondo casi negro; cada capítulo tiñe el ambiente con un color propio (transición suave entre capítulos).

## Imágenes que necesita
Fotos del objeto/resultado con fondo limpio, idealmente varias vistas, o un modelo 3D. Si el cliente no las tiene: avisar a Joan antes de generar con IA.

## Movimiento (estimado)
| Elemento | Disparador | Duración / tramo | Curva | Móvil |
|---|---|---|---|---|
| Objeto central | ligado al scroll (scrub) | un capítulo ≈ 1 pantalla | lineal respecto al scroll | sin anclaje largo; cambio por capítulo |
| Titulares | entrada en pantalla | ~0,6–0,8 s | salida suave (por medir) | igual, más corto |
| Texto | desenfocado → nítido | por medir | por medir | igual |
| Contadores | entrada en pantalla | por medir | por medir | igual |

## Alternativa sin movimiento
Imagen fija por capítulo, sin anclaje, sin desenfoques ni contadores animados (`prefers-reduced-motion`).

## Cómo se construye
GSAP + ScrollTrigger (`pin` + `scrub`) para el objeto; Lenis para scroll suave; imagen/secuencia o `<model-viewer>` si hay modelo 3D.

## Riesgos
Anclajes largos en móvil cansan y saltan con la barra del navegador: usar tramos cortos y `100svh`.
