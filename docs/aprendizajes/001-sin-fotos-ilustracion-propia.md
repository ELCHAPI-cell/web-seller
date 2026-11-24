# 001 · Sin fotos del cliente → ilustración vectorial propia, no fotos genéricas
Estado: Propuesto — en esta web se sustituyó por fotos reales en la v2 (ver 004)
Categoría: 3D/medios
Webs donde se aplicó: Centre Veterinari de Cornellà (24-11-2026)

## Problema concreto
No se pudo acceder a la web del cliente ni a bancos de fotos (red bloqueada). Señales: no hay fotos propias de calidad o no se pueden descargar.

## Qué se hizo
Ilustraciones SVG propias (perro y gato dentro de un arco de puerta = "como en casa"), iconos propios y un mapa ilustrado. Ninguna foto genérica que pudiera parecer el local o los pacientes. Pendiente marcado: fotos reales.

## Por qué
Regla de verdad: una foto genérica de una consulta se lee como "su consulta". La ilustración es honesta, pesa < 5 KB y da personalidad.

## Cuándo repetirlo
Cuando no hay fotos reales. NO sustituye a las fotos reales cuando existen: entonces las fotos mandan y la ilustración acompaña.

## Resultado
muestra-centre-veterinari-cornella/qa/. Pendiente opinión de Joan.

## Cómo hacerlo (técnico)
SVG en línea con colores en variables CSS (var(--terra)…), animaciones pequeñas (parpadeo con scaleY, orejas con rotate) desactivadas con prefers-reduced-motion.
