# 022 · Auditoría de la web actual con un rastreo completo por script
Estado: Propuesto
Categoría: análisis / fábrica
Webs donde se aplicó: Clínica Dental Dr. Ruiz (WEB-001, 17-12-2026)

## Problema concreto
Revisar «todas las páginas, servicios e imágenes» a mano es lento y se escapan cosas. Además, en webs Wix la espera `networkidle` nunca termina y el rastreo se quedaba colgado (0 capturas).

## Qué hacer
`python3 scripts/rastreo.py <url> webs/<negocio>/analisis`: sitemap + enlaces internos, texto, títulos, imágenes (tamaño real y alt), formularios, acciones (tel/mailto/WhatsApp), enlaces externos, schema, capturas 375/1440 de cada página y descarga de las imágenes originales de Wix. Espera `load` + 1,5 s, nunca `networkidle`.
Con el texto se cuentan menciones de cada tratamiento/servicio: esa tabla es la prueba para elegir protagonista.
Las imágenes originales (cientos de MB) se quedan en el Mac (`webs/*/analisis/imagenes/` está en .gitignore); se vuelven a bajar con el mismo script.

## Cuándo repetirlo
Camino A (negocio con web), siempre, en el paso de auditoría.
