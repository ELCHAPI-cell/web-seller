# 003 · Encargo pide aggregateRating en Schema → se mantiene la regla: no
Estado: Propuesto
Categoría: SEO local
Webs donde se aplicó: Centre Veterinari de Cornellà (24-11-2026)

## Problema concreto
El encargo pedía aggregateRating con los datos de Google; CLAUDE.md (regla 3) lo prohíbe.

## Qué se hizo
Schema VeterinaryCare sin aggregateRating, sin openingHours/geo/postalCode no verificados. La nota (4,5 · 420 · fecha) visible en hero y sección de reseñas.

## Por qué
Google no admite marcar en tu propia web reseñas que provienen de terceros (reseñas "autoservicio" en LocalBusiness); riesgo de acción manual y no aporta estrellas en resultados.

## Cuándo repetirlo
Siempre, salvo que Joan cambie la regla.

## Resultado
Explicado en el INFORME; pendiente confirmación de Joan.

## Cómo hacerlo (técnico)
Comentario HTML junto al JSON-LD explicando la omisión.
