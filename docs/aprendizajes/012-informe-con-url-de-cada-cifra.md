# 012 · En el INFORME, la URL exacta de cada cifra y nombre que se ve en la portada
Estado: Validado (corrección de Joan, 24-11-2026)
Categoría: proceso
Webs donde se aplicó: Centre Veterinari de Cornellà v2 (24-11-2026)

## Problema concreto
"Fuente: veterinario.es" no basta para revisar una cifra: Joan pidió la URL de «desde 1990», «49 h», los nombres y fotos del equipo, la financiación y la nota de Google, y que lo que no tenga fuente quede marcado.

## Qué se hizo
Tabla en el INFORME con cada dato visible → URL de la página (y la URL de la foto). Apartado "Sin fuente directa", donde se reconoce también lo que es una deducción mía (p. ej. "muchas pruebas el mismo día"). En `src/data.js`, cada dato lleva su fuente en un comentario.

## Cuándo repetirlo
En todas las webs. Las cifras grandes de la portada (años, horas, nota, número de personas) son las primeras que el cliente mira.
