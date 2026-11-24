# 005 · Sin producto que enseñar → el logo como pieza 3D que además ordena la web
Estado: Propuesto
Categoría: 3D/medios
Webs donde se aplicó: Centre Veterinari de Cornellà v2 (24-11-2026)

## Problema concreto
Un negocio de servicios (clínica) no tiene un "objeto protagonista" para Three.js, y hacer el local en 3D con fotos viejas daría un resultado falso. Señales: logo con forma reconocible (cruz, casa, herramienta) y servicios que se dividen en pocas áreas.

## Qué se hizo
La cruz verde del logo, en 3D, sencilla (5 piezas: centro y 4 brazos), con los verdes medidos en el logo. Sus 4 brazos son las 4 áreas de la clínica: en escritorio la cruz queda fija (sticky) a la derecha, se "abre" al dejar la portada y gira 90° por área con ScrollTrigger (scrub), encendiendo el brazo activo en lima. En móvil, la misma cruz en SVG plano (menos de 1 KB).

## Por qué
El 3D tiene un papel (es la navegación entre áreas), no es decoración, y refuerza su marca. Al ser geometría simple, no hace falta modelo externo ni Higgsfield ni Blender.

## Cuándo repetirlo
Cuando el logo tenga una forma que se pueda extruir y el negocio se organice en pocas partes. NO cuando el logo sea solo texto o muy detallado. Siempre anotar "interpretación del logo, pendiente del vector".

## Resultado
Pendiente de la opinión de Joan. Capturas: `webs/centre-veterinari-cornella/v2-react-gsap/qa/recorrido-1440-movimiento.webp`.

## Cómo hacerlo (técnico)
`ExtrudeGeometry` de un cuadrado redondeado (bevel 0,06–0,08), textura de rayas con `CanvasTexture`, materiales [tapa, lateral], estado compartido `cruz = {abierto, giro, activa}` que escribe ScrollTrigger y lee `useFrame` con `THREE.MathUtils.damp`. Ver `src/components/Cross3D.jsx`.
