# 019 · Medir en la revisión cuánto contenido tiene cada pantalla
Estado: Propuesto
Categoría: revisión / calidad
Webs donde se aplicó: Centre Veterinari de Cornellà v2 (29-11-2026)

## Problema concreto
La revisión automática solo miraba errores y desbordes. Una pantalla casi vacía en las áreas (escritorio) pasó y tuvo que señalarla Joan.

## Qué hacer
En el script de revisión, al recorrer cada pantalla, calcular el porcentaje con contenido (píxeles distintos del color de fondo en la zona de texto) y avisar si baja de un umbral. Revisar también los paneles altos (`min-height` en vh) y los textos que entran desde opacidad 0.

## Cuándo repetirlo
En todas las webs, sobre todo las que tienen secciones fijadas (sticky o pin) o paneles altos.
