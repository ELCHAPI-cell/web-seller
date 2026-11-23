# Centralita · centro de control de los negocios de Joan

App interna en `panel/index.html` (una sola página, sin servidor), publicada como artefacto de Claude `dc2673b0-4608-401a-adbe-ff37f3752df3`. Lee y escribe la hoja de leads con el conector Google Sheets y usa Claude con la capacidad `sample` del artefacto.

## Tres niveles
1. **Vista general** (`#inicio`): avisos (tareas vencidas, entregas, revisiones, cobros y pagos próximos, conceptos para aprobar, webs en revisión, briefings vacíos), KPIs (cobrado, gastos, resultado, ingresos recurrentes), gráfico de 6 meses, tareas, próximas fechas y tarjetas de negocios. Filtros: negocio, proyecto/cliente y período. Vistas globales: `#tareas`, `#finanzas`, `#agenda`.
2. **Panel del negocio** (`#n1`, `#n2`…): cabecera con su color, dos puertas (**Administrar negocio** / **Abrir espacio de trabajo**), KPIs, avisos y fechas solo de ese negocio.
3. **Zonas del negocio**
   - Administrar: `#n1-admin-<módulo>` (resumen, clientes, webs, revisiones, tareas, finanzas, agenda, documentos, productos, proveedores, pedidos u otros).
   - Espacio de trabajo: `#n1-trabajo-<herramienta>`. WEB SELLER: bandeja, nueva, tablero, encargos, claude, patrones, plantillas, ayuda; ficha de web `#n1-p-<n>`, ficha de cliente `#n1-c-<n>`. Otros negocios: encargos y claude (las herramientas propias se añaden cuando haya un proceso definido).
   - Los enlaces antiguos (`#hoy`, `#proyectos`, `#p/WSPRY-1`…) siguen funcionando.

## Datos
Todo en la hoja (pestañas en CLAUDE.md → "Dónde viven los datos"). Las pestañas genéricas (Tareas, Movimientos, Agenda, Documentos, Registros, Encargos) llevan siempre `Negocio ID`: así cada negocio ve solo lo suyo y añadir un negocio es añadir una fila en Negocios. Los módulos propios de un negocio (p. ej. productos de LOWCORT) van a Registros con la columna Módulo; no hace falta crear pestañas nuevas.
- Crear: lee la pestaña, calcula el siguiente ID y añade la fila.
- Editar: relee, busca por ID y reescribe solo esa fila.
- Archivar: cambia el Estado (nunca borra).
- Sin conexión: avisa y ofrece "datos de demostración", marcados como tales y sin guardar nada.

## Claude dentro de la app
| Qué | Cómo funciona | Coste y configuración |
|---|---|---|
| Plan de hoy, preguntas sobre un negocio, "qué falta" de una web, mensaje al cliente, repartir notas en el briefing | Capacidad `sample` del artefacto: la página pregunta a Claude con la cuenta de quien la abre. Solo propone texto; no escribe en la hoja ni envía nada | Sin claves ni servidor. Gasta del uso de la cuenta de Claude de Joan. Pide permiso la primera vez. Solo funciona abierta en claude.ai |
| Construir o ajustar webs, rehacer conceptos, revisiones, investigar | Pestaña **Encargos** → la recoge la tarea programada o Claude Code al abrir el proyecto (regla en CLAUDE.md). También "Copiar para el chat" | La tarea programada debe estar activa e incluir "procesa también las filas Pendiente de la pestaña Encargos" en su instrucción |
| Alternativa futura (servidor propio) | Un backend (p. ej. función en Vercel) con la API de Anthropic y la clave en variables de entorno del servidor, nunca en el navegador | Pago por uso de la API (según modelo y tokens) + alojamiento. Solo si se necesita que la app actúe sin Joan delante |

## No conectado (decir siempre)
Banco, facturación, Shopify, correo. Los cobros y pagos se apuntan a mano en Ventas y gastos.

## Diseño
Cristal ahumado sobre una sala cálida desenfocada (referencia: vídeo "Glassy Dashboard" que mandó Joan; solo el tratamiento visual, sin su nombre ni logo). Barra lateral flotante, barra superior, tarjetas con borde iridiscente fino, acento naranja de la marca, contadores rojos. Entrada de vistas con subida + desenfoque breve; sin animaciones con `prefers-reduced-motion` y "Modo ligero" (Herramientas) sin transparencias ni desenfoques para móviles lentos.

## Revisar antes de publicar
Capturas a 375 y 1440 px de las vistas principales sin desbordes ni errores de consola (con "datos de demostración" si no hay conexión).
