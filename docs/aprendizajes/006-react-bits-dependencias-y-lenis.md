# 006 · Efectos de React Bits: mirar qué librería usan y si chocan con Lenis
Estado: Propuesto
Categoría: movimiento
Webs donde se aplicó: Centre Veterinari de Cornellà v2 (24-11-2026)

## Problema concreto
Varios componentes de React Bits dependen de la librería `motion` (CountUp, ScrollVelocity): son unos 35 KB más solo por un efecto. ScrollStack trae su propio scroll suave, que se pelea con Lenis. Y la licencia ya no es MIT a secas: es "MIT + Commons Clause".

## Qué se hizo
- SplitText (usa GSAP) y ScrollStack: se copiaron del repositorio y se adaptaron. ScrollStack con `useWindowScroll` y `smoothScroll=false`, para que el scroll suave lo haga solo Lenis.
- CountUp y ScrollVelocity: se reescribieron con GSAP manteniendo la idea (contador al entrar en pantalla; cinta que acelera con la velocidad de Lenis).
- Licencia copiada en `src/components/LICENSE-react-bits.md` y aviso de copyright en cada archivo.

## Por qué
Un solo motor de animación (GSAP) y un solo scroll suave (Lenis): menos peso y sin tirones. La licencia permite usarlo en webs, también de pago; prohíbe revender los componentes en sí.

## Cuándo repetirlo
Antes de elegir un efecto: `grep "^import" Componente.jsx`. Si usa `motion`, `ogl` u otra librería que no tengamos, valorar reescribirlo con GSAP. Si maneja la rueda del ratón o el scroll, desactivar eso y dejar que lo haga Lenis.

## Resultado
4 efectos sin librerías extra. JS principal: 137 KB comprimido.

## Cómo hacerlo (técnico)
Código fuente: `https://raw.githubusercontent.com/DavidHDev/react-bits/main/src/tailwind/<Categoría>/<Nombre>/<Nombre>.jsx`. Velocidad de Lenis: `lenis.on('scroll', e => v = e.velocity * 60)`.
