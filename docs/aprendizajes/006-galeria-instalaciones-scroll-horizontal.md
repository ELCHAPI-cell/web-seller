# 006 · "Medios de clínica completa" → probarlo con sus fotos en una galería horizontal ligada al scroll
Estado: Propuesto
Categoría: movimiento
Webs donde se aplicó: Centre Veterinari de Cornellà (24-11-2026)

## Problema concreto
El posicionamiento promete medios completos, pero en la web actual las fotos de instalaciones están escondidas en una subpágina.

## Qué se hizo
Sección oscura "La clínica por dentro" con 6 fotos (recepción y tienda, consultas, laboratorio, RX y hospitalización, quirófano, peluquería). Escritorio: sección fija (sticky) y las fotos avanzan en horizontal con el scroll vertical. Móvil: deslizamiento nativo con scroll-snap. Movimiento reducido: cuadrícula estática.

## Por qué
Es la prueba visual del mensaje y es scroll storytelling ligero: no necesita GSAP, solo CSS sticky + una variable --tx.

## Cuándo repetirlo
Si hay entre 4 y 8 fotos reales de espacios o trabajos. NO con fotos genéricas.

## Cómo hacerlo (técnico)
Altura de la sección = 100vh + distancia horizontal; distancia = borde derecho de la última foto + margen − ancho de ventana (no usar scrollWidth: no cuenta el padding final).
