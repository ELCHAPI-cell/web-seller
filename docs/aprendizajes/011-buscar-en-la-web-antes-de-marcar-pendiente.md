# 011 · Antes de marcar algo como pendiente, buscarlo en el texto de TODAS las páginas descargadas
Estado: Validado
Categoría: proceso
Webs donde se aplicó: Centre Veterinari de Cornellà v2 (24-11-2026)

## Problema concreto
Dos veces se dio por inexistente algo que sí estaba publicado: el responsable del área de Perros (Joan pidió marcarlo como POR VERIFICAR "si su web no lo nombra"; la página /area-perros-razas-caninas/ sí lo nombra: Enric Ferrer) y el Pack Cachorro (lo di por desaparecido en la comparación; está en un artículo del blog).

## Qué se hizo
Descargar todas las páginas (crawler propio, 160 páginas), guardar su texto y, antes de escribir "no aparece" o `[POR VERIFICAR]`, hacer `grep -i` con dos o tres palabras clave en todos los .txt.

## Por qué
Un pendiente falso hace que la muestra parezca menos trabajada, y afirmar "no existe" sin buscar es inventar al revés.

## Cuándo repetirlo
Siempre, en el paso 1 y otra vez al escribir el informe y la comparación.
