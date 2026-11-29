# 014 · Portada generada de antemano para que el móvil cargue rápido
Estado: Propuesto
Categoría: rendimiento / móvil
Webs donde se aplicó: Centre Veterinari de Cornellà v2 (24/11/2026) — revisión

## Problema concreto
La web en React tardaba 3,15 s en mostrar lo principal en móvil (v1 en HTML: 2,1 s). Google considera bueno por debajo de ~2,5 s.

## Qué hacer
Prerender de la portada en el build (HTML ya generado), 3D y efectos pesados cargados después; medir con Lighthouse móvil (mediana de 3).

## Cuándo repetirlo
En todas las webs React con 3D o animación pesada.
