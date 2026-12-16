# 018 · «Elige un área»: interactividad útil con el objeto 3D y su versión táctil
Estado: Propuesto
Categoría: interactividad
Webs donde se aplicó: Centre Veterinari de Cornellà v2 (29-11-2026)

## Problema concreto
La única interacción además del scroll era que la cruz seguía un poco al ratón: decorativo, nada en móvil y nada que el usuario pudiera elegir.

## Qué se hizo
- Escritorio: 4 botones sobre la cruz (Perros, Gatos, Bulldogs, Exóticos). Al pulsar uno, la página va a ese punto del scroll y la cruz gira hacia el área. También se puede pulsar un brazo de la cruz 3D (va a esa área) o arrastrarla para girarla (vuelve sola al soltar).
- Móvil: los mismos 4 botones encima del carrusel. Al tocar uno, una cruz plana gira hacia el área y el carrusel pasa a su tarjeta; al deslizar con el dedo, se marca el botón de la tarjeta visible.
- Accesibilidad: son `<button>` con `aria-pressed`, dentro de un grupo «Elige un área». El clic en la cruz y el arrastre son extras para el ratón.

## Por qué
Convierte el 3D en una forma de navegar por los datos reales (las 4 áreas) en vez de un adorno, y funciona igual con teclado y con el dedo.

## Cuándo repetirlo
Cuando el contenido tenga pocas opciones paralelas (áreas, servicios, sedes) y haya un objeto protagonista que las represente.
