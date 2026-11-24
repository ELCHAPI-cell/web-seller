# 004 · La web del cliente "no carga" → es la red del entorno: pedir permiso del dominio al empezar
Estado: Propuesto
Categoría: proceso
Webs donde se aplicó: Centre Veterinari de Cornellà (24-11-2026)

## Problema concreto
En la sesión en la nube, curl/WebFetch fallaban con "403 Forbidden (agent proxy)" o "ENOTFOUND". No era la protección anti-robots del cliente: el entorno "web-seller" tenía la red limitada (solo instaladores y Canva). La v1 se hizo sin fotos, logo, horario ni WhatsApp, y quedaron 17 pendientes.

## Qué se hizo
Se añadieron con aprobación de Joan los dominios del cliente (con y sin www) a la red del entorno. En la v2 se resolvieron 10 pendientes y se obtuvieron 16 fotos reales, el logo y la paleta.

## Por qué
Un 403 del proxy (agent proxy) indica que el bloqueo es de la red del entorno, no de la web. Analizar la web real es el paso 1 del método y cambia el diseño (paleta, fotos, contenido del Club Salud).

## Cuándo repetirlo
Al empezar cada web en la nube: probar el dominio del cliente; si el error es del agent proxy, pedir el permiso antes de diseñar. Si la web devuelve 503 o un captcha real, no forzar.

## Resultado
La v2 cambió la paleta (de terracota inventada a los verdes del logo), el hero (foto real) y añadió la sección de instalaciones.

## Cómo hacerlo (técnico)
get_environment → update_environment con add_allowed_hosts [dominio, www.dominio]. Descargar con pausas (1,5 s) porque el servidor del cliente devolvía 503 con muchas peticiones seguidas.
