# 023 · Enseñar el protagonista Y sus alternativas en el mismo laboratorio
Estado: Propuesto
Categoría: 3D / laboratorio
Webs donde se aplicó: Clínica Dental Dr. Ruiz (WEB-001, 17-12-2026)

## Problema concreto
Joan elige protagonista en la puerta 1, pero las alternativas solo estaban descritas con palabras: es difícil decidir sin verlas.

## Qué hacer
Cada alternativa en `src/alternativa-<nombre>.js` (misma firma `construir` que `protagonista.js`) y `npm run laboratorio -- <nombre>`: mismas luces, cámara y fondo, capturas `lab-<nombre>-*`. Las capturas del protagonista cuentan su cambio en orden (1-despiece, 2-montándose, 3-montado, 4-arriba) + una hoja resumen en un solo JPG.

## Cuándo repetirlo
En todas las webs, al menos para la alternativa 1.
