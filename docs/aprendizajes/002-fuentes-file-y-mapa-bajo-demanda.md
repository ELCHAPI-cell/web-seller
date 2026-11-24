# 002 · Muestra que se abre con doble clic: fuentes incrustadas y mapa bajo demanda
Estado: Propuesto
Categoría: rendimiento
Webs donde se aplicó: Centre Veterinari de Cornellà (24-11-2026)

## Problema concreto
Al abrir index.html con doble clic (file://), Chrome bloquea las fuentes .woff2 locales (error CORS en consola). Y el iframe de Google Maps pesa, pone cookies y no carga en artefactos.

## Qué se hizo
- Fuentes como data URI en assets/css/fonts.css, cargado sin bloquear: <link media="print" onload="this.media='all'">.
- Mapa: dibujo SVG + botón "Cargar mapa interactivo" que inserta el iframe al pulsarlo; además enlaces a "Cómo llegar" y a la ficha.

## Por qué
0 errores de consola en local, primer pintado sin esperar a fuentes ni a Google, y sin cookies de terceros hasta que el visitante lo pide.

## Cuándo repetirlo
Siempre en muestras que se entregan como carpeta. En la web publicada con servidor, se pueden servir los .woff2 normales con preload.

## Resultado
Consola limpia en 375/768/1440.

## Cómo hacerlo (técnico)
Ver muestra-centre-veterinari-cornella/assets/js/main.js (bloque "Mapa") y fonts.css.
