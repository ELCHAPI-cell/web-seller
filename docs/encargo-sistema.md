# Encargo: la Centralita WEB SELLER (el sistema interno de Joan)

Léelo entero antes de empezar. Funcionalidad primero; colores y acabado después (Joan lo pidió así).

## Qué es
Una **aplicación web interna** (una sola página con pestañas) desde la que Joan controla todo el negocio sin abrir Notion, la hoja ni GitHub. Es la ventana; los datos viven detrás:

| Datos | Dónde viven | Cómo los lee/escribe la app |
|---|---|---|
| Cola de webs nuevas | Hoja de leads, pestaña Cola | conector Google Sheets (ya funciona en `panel/index.html`) |
| Clientes, proyectos, briefings, revisiones, patrones | Notion (ids en CLAUDE.md) | conector de Notion, igual que Sheets: `mcp.callTool("<servidor Notion>", …)` |
| Motor y muestras | Este repositorio | no lo toca la app |

No se usa Supabase ni otra base de datos: Notion ya es la base de datos.

## Dónde se construye
- Archivo: `panel/index.html` (amplíalo; conserva lo que ya funciona: pestaña Cola, añadir a la Cola, copiar pedido).
- Se publica como artefacto de Claude `dc2673b0-4608-401a-adbe-ff37f3752df3`. La tarea programada lo republica sola cuando cambia `panel/`. **Importante:** la primera vez que la app use Notion, el artefacto debe declarar también el conector de Notion en sus capacidades (`mcp`). Avisa a Joan en una frase para que lo haga Claude en el chat del proyecto ("republica el panel declarando Notion").
- Comprueba en `panel/index.html` cómo se obtiene `mcp` (`window.claude.use("mcp")`) y el nombre exacto del servidor; si dudas del nombre del servidor de Notion, haz que la app lo detecte o muestre un aviso claro, nunca que falle en silencio.
- Fuera de claude.ai la app debe seguir abriéndose y explicar que sin conexión no hay datos (como ya hace).

## Pantallas (orden de prioridad)
1. **Hoy** (portada): lo que espera a Joan, en tarjetas grandes con un botón cada una.
   - Conceptos para aprobar (Proyectos web, estado "Concepto para aprobar").
   - Briefings sin rellenar (Briefings, estado "Nuevo").
   - Webs en "Revisión Joan".
   - Revisiones mensuales "Por preparar" este mes.
2. **Nueva web**: pegar URL + sector + objetivo + nivel + referencia opcional → fila en la Cola (lo que ya existe, mejor presentado).
3. **Proyectos**: tablero por estado. Al abrir uno:
   - concepto visual, pendientes, patrones elegidos, enlaces (muestra, Drive, capturas);
   - botón **Aprobar concepto** (marca la casilla en Notion y pasa a "En construcción") y botón **Pedir cambios** (texto libre → se guarda en Pendientes);
   - **briefing integrado**: los mismos campos del formulario de Notion (lo que pidió el cliente, información nueva, observaciones, sensación, lo que NO quiere, webs de referencia, enlace a carpeta de imágenes, casilla de derechos de fotos). Guarda en la base Briefings.
   - Subir archivos: si la plataforma de artefactos permite subidas, úsalo; si no, botón que abre el formulario de Notion del briefing (allí se adjuntan) y lo explica en una línea.
   - botón **Aprobación final**.
4. **Patrones**: galería de la Biblioteca de patrones (tipo, sectores, medición) con filtro por sector.
5. **Clientes**: lista con estado comercial y prioridad; ficha con sus proyectos.
6. **Revisiones**: mes en curso, cobro pendiente/cobrado.
7. **Herramientas**: tabla con cada herramienta (Notion, Google Sheets/Drive, GitHub, Vercel, Higgsfield, Canva, TinyFish, Make, GSAP/Lenis/Three.js, Playwright), para qué sirve, si es automática o manual y su estado. El estado de Notion y Sheets se comprueba en vivo (una lectura de prueba: verde si responde, rojo con el motivo si no); el resto se muestra como "conectado en Claude" o "se añade solo en cada web". Botón "Qué hago si está en rojo" con el paso exacto.
8. **Cómo funciona**: el flujo en 6 pasos (ya existe; actualízalo al flujo de CLAUDE.md).

## Reglas
- Móvil primero (Joan también lo mirará desde el móvil): todo usable a 375 px, botones de 44 px mínimo.
- Español, sin jerga, mensajes de error que digan qué hacer.
- La app nunca publica webs, nunca envía nada a clientes y nunca borra datos.
- Cada escritura en Notion/Sheets muestra confirmación y refresca la vista.
- Accesible con teclado, contraste legible.

## Cómo se da por terminado
1. Capturas a 375 px y 1440 px de cada pestaña (`qa/panel-*.png`) sin desbordes ni errores de consola.
2. Lista a Joan de qué funciona ya, qué depende de republicar con Notion declarado y qué queda pendiente.
3. Después, y solo cuando Joan lo apruebe: pase de diseño (colores, tipografía, movimiento sutil).
