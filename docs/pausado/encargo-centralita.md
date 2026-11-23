# Encargo: la Centralita WEB SELLER (el sistema interno de Joan)

Léelo entero antes de empezar. Funcionalidad primero; colores y acabado después (Joan lo pidió así).

## Qué es
Una **aplicación web interna** (una sola página con pestañas) desde la que Joan controla todo el negocio sin abrir la hoja ni GitHub. Es la ventana; los datos viven detrás.

**Cambio 19/11/2026: ya no se usa Notion.** Todos los datos están en la hoja de leads (pestañas Cola, Clientes, Proyectos, Briefings, Patrones, Revisiones; columnas en la sección "Dónde viven los datos" de CLAUDE.md) y los archivos en carpetas de Drive. Quita de la app todas las llamadas a Notion y usa solo el conector de Google Sheets (`get_values`, `append_values`, `update_values`), como ya hace la pestaña Cola.

| Datos | Dónde viven | Cómo los lee/escribe la app |
|---|---|---|
| Cola, Clientes, Proyectos, Briefings, Patrones, Revisiones | Hoja `17cXrnyS0Q-9kB-fNfO8p3IS-y8gHVMoAFggHYUhcVmM` | `get_values` de cada pestaña (una lectura por pestaña, refresco cada 5 min como mucho); para guardar, busca la fila por ID y `update_values` de esa fila; filas nuevas con `append_values` |
| Fotos y archivos de cada proyecto | Carpeta de Drive (columna "Carpeta Drive" de Proyectos) | la app solo muestra el enlace "Abrir carpeta de fotos" |
| Motor y muestras | Este repositorio | no lo toca la app |

No se usa Supabase ni otra base de datos.

## Dónde se construye
- Archivo: `panel/index.html` (amplíalo; conserva lo que ya funciona).
- Se publica como artefacto de Claude `dc2673b0-4608-401a-adbe-ff37f3752df3`. Su declaración ya permite Google Sheets `get_values`, `append_values` y `update_values`. Si necesitas otra herramienta, avisa a Joan para que la declare Claude en el chat del proyecto.
- Fuera de claude.ai la app debe seguir abriéndose y explicar que sin conexión no hay datos.

## Pantallas (orden de prioridad)
1. **Hoy** (portada): lo que espera a Joan, en tarjetas grandes con un botón cada una.
   - Conceptos para aprobar (Proyectos web, estado "Concepto para aprobar").
   - Briefings sin rellenar (Briefings, estado "Nuevo").
   - Webs en "Revisión Joan".
   - Revisiones mensuales "Por preparar" este mes.
2. **Nueva web** (solo pegar URL + nivel + objetivo opcional; todo lo demás va en el formulario): pegar URL + sector + objetivo + nivel + referencia opcional → fila en la Cola (lo que ya existe, mejor presentado).
3. **Proyectos**: tablero por estado. Al abrir uno:
   - concepto visual, pendientes, patrones elegidos, enlaces (muestra, Drive, capturas);
   - botón **Aprobar concepto** (pone "SÍ" en Aprobación concepto, Estado "En construcción" y Actualizado) y botón **Pedir cambios** (texto libre → se guarda en Pendientes);
   - **briefing integrado**: los campos de la pestaña Briefings (lo que pidió el cliente, información nueva, observaciones, sensación, lo que NO quiere, webs de referencia, enlace a carpeta de imágenes, casilla de derechos de fotos). Guarda en la base Briefings.
   - Fotos: botón grande "Subir fotos a la carpeta del proyecto" que abre la carpeta de Drive (columna Carpeta Drive); explica en una línea que Claude las recoge de ahí.
   - botón **Aprobación final**.
### Pantalla prioritaria: **Formulario del proyecto** (dentro de Proyectos)
- Lee la pestaña **Formulario** filtrada por Proyecto ID y la agrupa por Sección (A–M), en acordeones.
- Arriba: contador "X campos sin leer (No encontrado) · Y por verificar · Z respondidos" y un filtro rápido **"Solo lo que falta"** (No encontrado + Por verificar sin respuesta), activado por defecto.
- Cada campo: etiqueta, ayuda, lo que encontró Claude (con su fuente como enlace), insignia de estado (amarillo = No encontrado, naranja = Por verificar, verde = Encontrado, gris = No aplica) y un campo "Tu respuesta" según el tipo (texto, texto largo, sí/no, elección, enlace, horario). Tipo **archivo**: botón "Subir a la carpeta" que abre la subcarpeta de Drive correspondiente (las subcarpetas están dentro de "Carpeta Drive" del proyecto).
- Guardar: escribe "Respuesta de Joan" y "Actualizado" en esa fila (busca la fila por Proyecto ID + Campo ID). Guardado por campo, sin perder lo escrito si falla.
- Botón final **"Formulario completado"** (columna S de Proyectos = SÍ) y, al lado, **"Aprobar concepto"**. Si ambos están en SÍ, mensaje: "Listo para construir en Claude Code" con el texto exacto que Joan debe pegar: «Construye la web de <Proyecto> (<ID>) siguiendo CLAUDE.md».
- El catálogo de campos está en `docs/formulario-campos.json` (cópialo dentro de la app para pintar ayudas y tipos).
4. **Patrones**: galería de la Biblioteca de patrones (tipo, sectores, medición) con filtro por sector.
5. **Clientes**: lista con estado comercial y prioridad; ficha con sus proyectos.
6. **Revisiones**: mes en curso, cobro pendiente/cobrado.
7. **Herramientas**: tabla con cada herramienta (Google Sheets/Drive, GitHub, Vercel, Higgsfield, Canva, TinyFish, Make, GSAP/Lenis/Three.js, Playwright), para qué sirve, si es automática o manual y su estado. El estado de Sheets se comprueba en vivo (una lectura de prueba: verde si responde, rojo con el motivo si no); el resto se muestra como "conectado en Claude" o "se añade solo en cada web". Botón "Qué hago si está en rojo" con el paso exacto.
8. **Cómo funciona**: el flujo en 6 pasos (ya existe; actualízalo al flujo de CLAUDE.md).

## Reglas
- Móvil primero (Joan también lo mirará desde el móvil): todo usable a 375 px, botones de 44 px mínimo.
- Español, sin jerga, mensajes de error que digan qué hacer.
- La app nunca publica webs, nunca envía nada a clientes y nunca borra datos.
- Cada escritura en la hoja muestra confirmación y refresca la vista.
- Accesible con teclado, contraste legible.

## Cómo se da por terminado
1. Capturas a 375 px y 1440 px de cada pestaña (`qa/panel-*.png`) sin desbordes ni errores de consola.
2. Lista a Joan de qué funciona ya, y qué queda pendiente.
3. Después, y solo cuando Joan lo apruebe: pase de diseño (colores, tipografía, movimiento sutil).

## Fase 2 (20/11/2026): centro de control de todos los negocios
La Centralita deja de ser solo de WEB SELLER: ahora tiene Vista general, panel por negocio y, dentro, Administrar / Espacio de trabajo. WEB SELLER (NEG-1) conserva todas las pantallas de arriba dentro de su espacio de trabajo y su administración. Estructura, datos y conexión con Claude: `docs/centro-de-control.md`.
