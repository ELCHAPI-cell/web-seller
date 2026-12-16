# 017 · Transición 3D entre secciones usando el objeto protagonista
Estado: Propuesto
Categoría: movimiento / 3D
Webs donde se aplicó: Centre Veterinari de Cornellà v2 (29-11-2026)

## Problema concreto
La web solo tenía fundidos y desplazamientos entre secciones: no cumplía "transiciones 3D" del Nivel de experiencia exigido.

## Qué se hizo
- Escritorio: al acabar las áreas, el panel verde de la cruz crece hasta llenar la pantalla (izquierda, arriba y abajo, y radio a 0) mientras la cámara se acerca a la cruz. La cruz se desvanece a mitad de camino y la franja de cifras (del mismo verde) sigue sin corte. Es un tramo de scroll de 75 vh.
- Fotos de la clínica: "pasillo" 3D. Cada foto gira en perspectiva según su distancia al centro (32° en escritorio, 18° en móvil al deslizar).
- Móvil: la franja de cifras entra inclinada (rotateX 16°) y se endereza con el scroll. Sin 3D real.
- Movimiento reducido: nada.

## Error que se corrigió
Con la cámara muy cerca, la cruz se salía del recuadro del lienzo 3D y se veía cortada en recto. Solución: acercar menos (z 8,4 → 3,8) y desvanecer el lienzo entre el 45 % y el 80 % del tramo.

## Cuándo repetirlo
Cuando haya un objeto 3D fijo en pantalla y la sección siguiente comparta su color de fondo.

## Cómo hacerlo (técnico)
`PortadaAreas.jsx` (timeline con `.panel-fondo`, `.panel-lienzo` y `cruz.zoom`), `Cross3D.jsx` (cámara) y `Clinica.jsx` (`pasillo`).
