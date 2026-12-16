# 013 · El 3D debe parecer premium, no de juguete
Estado: Validado (Joan eligió entre las 2 propuestas, 29-11-2026)
Categoría: 3D/medios
Webs donde se aplicó: Centre Veterinari de Cornellà v2 (24-11-2026 revisión; aplicado el 29-11-2026)

## Problema concreto
La cruz 3D se construyó con bloques y textura de rayas: se ve "de juguete", baja la percepción de calidad justo en el elemento más visible.

## Qué se hizo / qué hacer
Un solo volumen con bordes redondeados (bevel), material mate o satinado con los colores de la marca, luz suave de estudio, sin texturas de rayas. Enseñar 2 propuestas en captura antes de elegir.

## Por qué
El elemento 3D es lo primero que se ve y define si la web parece cara.

## Cuándo repetirlo
Siempre que haya un objeto 3D protagonista.

## Resultado (29-11-2026)
- Dos propuestas en captura: A · Cerámica mate (verde exacto del logo, sin brillo) y B · Satinado (verde del logo más profundo con clearcoat). Joan eligió **B**. Comparación: `webs/centre-veterinari-cornella/v2-react-gsap/qa/propuestas-cruz-3d.webp`.
- La primera versión de las dos propuestas salía casi igual y con el verde lavado: había demasiada luz. Hay que bajar la luz ambiente y usar un tono neutro para que el color de marca se vea fiel, y diferenciar de verdad las dos propuestas (tono y brillo, no solo brillo).

## Cómo hacerlo (técnico)
- Silueta con TODAS las esquinas redondeadas (también las interiores) → `ExtrudeGeometry` con bisel de 12-14 segmentos → `mergeVertices` + `computeVertexNormals` para que no se vean facetas.
- `MeshPhysicalMaterial` (clearcoat 0,8 / clearcoatRoughness 0,28) o `MeshStandardMaterial` con roughness 0,9 para mate.
- Luz de estudio sin imágenes externas: `RoomEnvironment` + `PMREMGenerator`; `toneMapping: THREE.NeutralToneMapping`.
- Una versión SVG con la misma silueta y los mismos verdes para móvil, versión ligera y mientras carga el 3D.
- Código: `src/components/Cross3D.jsx` y `CruzSuave` en `src/components/Cruz.jsx` de v2.
