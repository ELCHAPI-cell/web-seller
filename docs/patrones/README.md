# Biblioteca de patrones visuales

Base reutilizable del sistema. Cada ficha describe **un patrón** (cómo se compone, se mueve y se adapta al móvil) sacado de una web de ejemplo. Nunca se guarda código, textos ni imágenes del ejemplo: solo el patrón, reescrito con nuestras palabras.

Espejo visual para Joan: base "Biblioteca de patrones" en Notion (`collection://41d2fdc7-19cd-8198-934e-000b35a1e4bc`).

## Cómo se crea una ficha
1. Abrir la URL en vivo (navegador integrado). Si no hay URL, usar el vídeo original y marcar todo como estimado.
2. Leer el código cargado: duraciones, curvas (`ease`), `start/end` de ScrollTrigger, `transition`/`animation` de CSS, si usa canvas/WebGL/vídeo.
3. Grabar el scroll con Playwright a 60 fps: escritorio 1440 px y móvil emulado 390 px táctil; repetir con `prefers-reduced-motion: reduce`.
4. Medir en los fotogramas cuánto se mueve cada elemento → duración y curva.
5. Rellenar la plantilla de abajo y la fila de Notion.

## Plantilla de ficha
```
# NN · Nombre del patrón
Tipo: (producto fijo central / secuencia de imágenes / escena 3D / vídeo de fondo / tipografía cinética / parallax por capas / galería horizontal)
Encaja en sectores: …
Medición: Medido con código y vídeo | Estimado a partir de capturas

## Composición (escritorio)
## Composición (móvil 375–390 px)
## Tipografía
## Color y fondos
## Imágenes que necesita (y qué hacer si el cliente no las tiene)
## Movimiento
| Elemento | Disparador | Duración / tramo de scroll | Curva | Móvil |
## Alternativa sin movimiento
## Cómo se construye en nuestro sistema (GSAP/Lenis/Three.js…)
## Riesgos (rendimiento, accesibilidad)
```
