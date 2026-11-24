# 010 · Verde de marca claro: tono oscuro para textos; listas animadas sin transparencia
Estado: Propuesto
Categoría: diseño visual
Webs donde se aplicó: Centre Veterinari de Cornellà v2 (24-11-2026)

## Problema concreto
El verde del logo (#84b448) y el lima de los uniformes (#b5d334) no se leen como texto sobre fondo claro. Además, axe-core marcó como fallo de contraste una lista que empezaba al 30 % de opacidad para animarse con el scroll.

## Qué se hizo
- Tono derivado "verde hoja" #456a22 para textos pequeños sobre crema o piedra (5:1 o más). El lima solo sobre verde botella.
- En listas que se animan con scrub, se anima la posición (x) y el icono, nunca la opacidad del texto.
- Los carruseles con scroll propio llevan `tabIndex=0` y `aria-label` (o `role="region"`) para poder recorrerlos con el teclado.

## Por qué
axe-core pasó de 3 fallos a 0 en 375 y 1440.

## Cuándo repetirlo
Siempre que el color de marca sea claro o saturado. Pasar axe-core también con movimiento activado: los estados a mitad de animación cuentan.
