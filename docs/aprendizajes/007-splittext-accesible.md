# 007 · Titular animado letra a letra que el lector de pantalla lee entero
Estado: Validado (lo pidió Joan)
Categoría: movimiento
Webs donde se aplicó: Centre Veterinari de Cornellà v2 (24-11-2026)

## Problema concreto
Al partir un titular en palabras o letras (SplitText), el lector de pantalla puede leerlo a trozos o deletreado.

## Qué se hizo
Dentro del `<h1>`: un `<span>` con el texto completo, visible solo para el lector (clip), y el bloque animado con `aria-hidden="true"`. En GSAP SplitText, la opción `aria: 'none'` (para que no añada sus propios aria-label). Lo mismo en los contadores: el número final para el lector y el animado oculto.

## Por qué
El árbol de accesibilidad de Chrome muestra `heading "Como en casa de unos amigos de toda la vida" [level=1]` una sola vez. axe-core: 0 fallos.

## Cuándo repetirlo
Siempre que un texto se divida o cambie durante la animación (SplitText, contadores, texto que se teclea solo, etc.).

## Resultado
Comprobado con Playwright: `page.locator('h1').aria_snapshot()`.

## Cómo hacerlo (técnico)
Ver `src/components/SplitText.jsx` y `CountUp.jsx` de v2.
