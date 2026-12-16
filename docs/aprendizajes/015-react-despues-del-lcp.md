# 015 · Con prerender, React se carga cuando ya se ha pintado lo principal
Estado: Propuesto
Categoría: rendimiento / móvil
Webs donde se aplicó: Centre Veterinari de Cornellà v2 (29-11-2026)

## Problema concreto
Con la portada ya generada en el HTML (014), el LCP solo bajó de 3,15 s a 3,11 s. React se descargaba y montaba la página antes del primer pintado (medido en Chrome: script pedido a los 35 ms, primer pintado a los 168 ms), sustituía la foto por otra igual y Lighthouse sumaba al LCP la descarga y ejecución de todo el JavaScript.

## Qué se hizo
Quitar del `<head>` el `<script type="module">` de Vite y cargarlo con un script pequeño al final del `<body>` que espera a que el navegador confirme que ha pintado la foto de la portada (entrada `largest-contentful-paint` cuyo `element` es esa imagen). En navegadores sin ese aviso (Safari, Firefox), al evento `load`. Por seguridad, a los 3 s arranca igual.

## Lo que NO funcionó (para no repetirlo)
- `requestAnimationFrame` + `setTimeout` en `main.jsx`: el módulo ya se había descargado; sin efecto.
- Esperar a `img.decode()` y uno o dos `requestAnimationFrame`: en Chrome sin pantalla el primer pintado llegó después; sin efecto.

## Por qué
Lighthouse simula el móvil lento con lo que pasó realmente en la carga: si el JavaScript llega antes de pintar la foto, lo cuenta como necesario para mostrarla.

## Cuándo repetirlo
Siempre que se haga prerender de una app React (o de cualquier framework que vuelva a montar la página).

## Resultado
LCP 3,11 s → 2,03 s (con la web ya terminada: 2,18 s); FCP 2,1 s → 1,5 s; rendimiento 92 → 98. Comprobado que la entrada LCP es la imagen del HTML generado y que el script se pide después.

## Cómo hacerlo (técnico)
Paso 3 de `prerender.mjs` en v2.
