# WEB SELLER — biblioteca de plantillas y centralita

Proyecto de Joan: webs de muestra para negocios locales (Baix Llobregat / Barcelona), con dirección visual propia en cada web, construidas con nuestro motor y una biblioteca de patrones (nunca copiando webs ajenas). Responde siempre en español, de forma clara y sin jerga (si usas un término técnico, explícalo).

## Cómo funciona la sincronización (Joan no tiene que hacer nada)
- **Al abrir Claude Code** en esta carpeta, un hook (`.claude/settings.json`, SessionStart) trae lo último de GitHub.
- **Al terminar cada respuesta**, el hook Stop ejecuta `scripts/autosync.sh`: guarda los cambios, trae lo último y sube a GitHub (rama `main`). Joan nunca tiene que hacer commit ni push.
- **En GitHub**, una Action (`.github/workflows/build.yml`) se dispara cuando cambian `plantillas/` o `scripts/`: regenera datos de ejemplo, vistas previas, `panel/plantillas` y `panel/miniaturas`, revisa móvil y escritorio, y guarda el resultado en el repositorio.
- **La tarea programada de Claude** ("WEB SELLER — procesar cola de webs", cada hora de 8 a 22 h) clona este repositorio en cada pasada (siempre la última versión), vuelve a publicar el panel si `panel/` cambió y, para cada fila nueva de la Cola, solo investiga, prepara `datos.json` y el concepto visual y crea el proyecto en la hoja (pestaña Proyectos). **No construye el diseño final** (eso pasa por la aprobación de Joan).
- Si `autosync.sh` avisa de un error (no puede subir o hay conflicto), resuélvelo tú: explica a Joan qué ha pasado en una frase y arréglalo.

## Primera vez en un Mac (hazlo tú si falta algo; Joan solo aprueba)
1. Comprueba `git --version` y `python3 --version` (las Command Line Tools ya están instaladas en su Mac).
2. Si `git push` pide credenciales: instala GitHub CLI sin Homebrew (descarga el binario `gh` para macOS arm64 desde github.com/cli/cli/releases a `~/.local/bin`), ejecuta `gh auth login --web --git-protocol https` (Joan aprueba en el navegador) y `gh auth setup-git`.
3. Para vistas previas locales: `python3 -m pip install --user jinja2 playwright pillow`. Las capturas usan el Chrome de `/Applications` (ver `scripts/_chrome.py`).

## Estructura
- `plantillas/base.html.j2` — plantilla única (Jinja2) que comparten todos los sectores.
- `plantillas/sectores.py` — los 10 sectores: paleta, tipografías, portada (`split` / `full` / `center`), orden de secciones, icono, ilustración SVG, tipo Schema.org, palabras clave de detección y acción principal por defecto. `detectar_sector()` elige la plantilla según la categoría de Google Maps.
- `scripts/render.py datos.json salida.html` — rellena la plantilla con los datos de un negocio.
- `scripts/gen_ejemplos.py` — genera `datos-ejemplo/*.json` (demostración, sin negocio real).
- `scripts/build_all.py` — regenera todo lo derivado (lo usa la Action; también a mano).
- `scripts/shots.py nombre…` — capturas 1440 px y 375 px en `qa/`; sale con error si algo se desborda o da errores de consola.
- `panel/` — la Centralita (centro de control de todos los negocios de Joan; ver `docs/centro-de-control.md`), publicada en Claude. **No edites a mano** `panel/plantillas/` ni `panel/miniaturas/`: los genera la Action. `panel/index.html` sí se edita aquí.
- `muestras/` — muestras reales de clientes (datos.json + index.html).

## Para ver un cambio al momento
`python3 scripts/render.py datos-ejemplo/peluqueria.json previews/peluqueria.html` y abre el archivo en Chrome (`open previews/peluqueria.html`).

## Reglas que no se negocian
1. **Verdad.** Nunca inventar reseñas, testimonios, puntuaciones, años, premios, precios, horarios ni nombres de empleados. Lo no confirmado: `[POR VERIFICAR: …]` o `[PENDIENTE CLIENTE: …]` (la plantilla lo resalta en amarillo).
2. **Diseño propio.** Nunca copiar código, textos, fotos ni logos de webs de referencia: solo patrones (estructura, ritmo, jerarquía).
3. **Schema.org sin `aggregateRating`.** La nota de Google se muestra visible, con la fecha de consulta.
4. **Acción principal real.** WhatsApp o reservas solo si el negocio los publica; si no, llamar.
5. **Muestras privadas** (`muestra_privada: true` → noindex y aviso de propuesta). En artefactos de Claude: `mapa_modo: "enlace"` (los iframes externos y las imágenes remotas no cargan).
6. Antes de dar algo por bueno: `shots.py` en verde, contraste legible, navegación con teclado.
7. **Dirección visual propia en cada web.** No uses una plantilla visual genérica como resultado final. Cada web tiene una dirección visual basada en el negocio, su público, su objetivo y las referencias aportadas. El objetivo NO es añadir productos ni contenido nuevo: es cambiar por completo cómo se ve la web del cliente (más atractiva, dinámica e interactiva) con sus datos reales.
8. **Concepto antes de programar.** Presenta a Joan el concepto visual, la estructura de la página, la paleta, la tipografía, la propuesta de portada y las animaciones previstas (qué se mueve, cómo y en qué momento del scroll). Sin su aprobación (columna "Aprobación concepto" = SÍ en la pestaña Proyectos) no se construye el diseño final.
9. **Nada de bloques repetidos.** Evita filas de tarjetas y bloques de texto iguales. Prioriza composición distintiva, imágenes adecuadas, jerarquía tipográfica clara y animaciones que apoyen el mensaje.
10. **Faltan recursos → se avisa antes.** Si faltan fotos, vídeos o referencias suficientes, dilo antes de sustituirlos por recursos genéricos o de IA.
11. **Móvil primero y versión ligera.** La mayoría de clientes compran desde el móvil: diseña y revisa primero a 375 px, luego escritorio al mismo nivel. Siempre una alternativa ligera para móviles lentos y para `prefers-reduced-motion` (sin anclajes, sin desenfoques, imágenes fijas).
12. **Revisión real.** Tras construir: capturas de escritorio y móvil, y vídeo del scroll en ambos (ver "Medir el movimiento"). Estado "Revisión Joan" en la pestaña Proyectos; la aprobación final es de Joan.

## Motor actual vs. dirección visual (cómo encajan)
- `plantillas/base.html.j2` + `sectores.py` son ahora **solo el punto de partida de datos y estructura** (SEO, Schema, horarios, pendientes, acción principal). Sirven para muestras rápidas de nivel Esencial.
- Para niveles Pro y Cinematográfica 3D, la capa visual se construye **por proyecto** combinando patrones de `docs/patrones/` (GSAP + ScrollTrigger, Lenis, Three.js o `<model-viewer>` cuando aporte), conservando las reglas 1–6 y los datos de `datos.json`.
- Si una regla visual choca con la plantilla, gana la regla visual; la plantilla se adapta, no al revés.

## Flujo de una web (quién hace qué)
Siempre partimos de un negocio real: su web antigua y pobre, o ninguna web. Nunca se inventa el negocio ni su contenido.
1. Joan pega la URL (Centralita → Nueva web → pestaña Cola).
2. **Tarea programada — análisis**: investiga el negocio, prepara `muestras/<negocio>/datos.json` y `concepto.md`, propone concepto visual y 1–3 patrones, crea Clientes/Proyectos/Briefings, la carpeta de Drive con subcarpetas (01-logo, 02-local, 03-trabajos, 04-equipo, 05-producto, 06-video) y **genera el formulario exigente del proyecto** (pestaña Formulario, catálogo `docs/formulario-campos.json`): una fila por campo que aplique al sector, prellenada con lo encontrado, su fuente y su estado (Encontrado / Por verificar / No encontrado / No aplica). NO construye el diseño final.
3. **Joan** abre el formulario en la Centralita, responde lo que falta (sobre todo lo "No encontrado"), sube fotos a las subcarpetas de Drive, revisa el concepto y marca "Formulario completado" y "Aprobación concepto".
4. **Claude Code** (terminal del Mac) construye solo si ambas están en SÍ: usa como datos la respuesta de Joan cuando existe y si no el valor encontrado (los "Por verificar" sin respuesta se marcan `[POR VERIFICAR: …]`; los "No encontrado" sin respuesta, `[PENDIENTE CLIENTE: …]`). Sigue la sección J (dirección visual y movimiento) y los patrones elegidos.
5. Capturas + vídeo de scroll móvil y escritorio → estado "Revisión Joan".
6. Joan aprueba → artefacto privado + copia en Drive → estado "Entregada".

## Dónde viven los datos (sin Notion)
**Todo está en la hoja de leads** `17cXrnyS0Q-9kB-fNfO8p3IS-y8gHVMoAFggHYUhcVmM` (conector Google Sheets) y los archivos en **Google Drive** (carpeta WEB SELLER/Muestras/<Negocio>). Notion ya no se usa (se dejó de usar el 19/11/2026 por los límites de consulta del plan gratis); no leas ni escribas en él.

| Pestaña | Una fila por | Clave | Columnas clave |
|---|---|---|---|
| Leads | negocio prospectado | Negocio | Prioridad, Sector, Municipio, Ficha Google Maps, Estado contacto |
| Cola | pedido de web nueva | fila | Enlace o negocio, Nivel, Objetivo, Estado, Enlace muestra (aquí: ID de proyecto) |
| Clientes | negocio con proyecto | ID `WSCLI-n` | Estado comercial, Prioridad |
| Proyectos | web | ID `WSPRY-n`, Cliente ID | Estado (Análisis / Concepto para aprobar / En construcción / Revisión Joan / Entregada / Publicada / Pausada), Concepto visual, Pendientes, Patrones (IDs), Aprobación concepto (SÍ/NO), Aprobación final (SÍ/NO), Muestra, Carpeta Drive, Carpeta en GitHub, Actualizado, Formulario completado (SÍ/NO, columna S) |
| Briefings | proyecto | Proyecto ID | Lo que pidió el cliente, Información nueva, Mis observaciones, Sensación, Lo que NO quiero, Webs de referencia, Carpeta de imágenes (Drive), fotos con permiso (SÍ/NO), Estado (Nuevo / Integrado en la web) |
| Formulario | campo de un proyecto | Proyecto ID + Campo ID | Sección, Campo, Tipo, Valor encontrado, Fuente, Estado (Encontrado / Por verificar / No encontrado / No aplica), Respuesta de Joan, Actualizado |
| Patrones | patrón visual | ID `01`… | espejo de `docs/patrones/` |
| Revisiones | cliente y mes | ID `WSREV-n`, Proyecto ID | Cobro del mes, Estado |
| Config | ajustes | — | B2 = commit del panel publicado |
| Negocios | negocio de Joan | ID `NEG-n` | Negocio, Tipo (Webs / General / Tienda / Servicios), Descripción, Módulos, Color, Estado (Activo / Archivado), Carpeta Drive. NEG-1 = WEB SELLER (sus datos propios siguen en Cola, Clientes, Proyectos, Briefings y Revisiones) |
| Tareas | tarea | ID `TAR-n`, Negocio ID | Título, Detalle, Relacionado (p. ej. WSPRY-1), Fecha límite, Prioridad, Estado (Pendiente / En curso / Hecha / Archivada) |
| Movimientos | venta, gasto o plan | ID `MOV-n`, Negocio ID | Tipo (Venta / Gasto / Ingreso recurrente / Gasto recurrente), Concepto, Importe (número), Fecha, Estado (Previsto / Pendiente / Cobrado / Pagado; Activo / Pausado en recurrentes), Frecuencia, Cliente o proveedor, Relacionado |
| Agenda | fecha importante | ID `AGE-n`, Negocio ID | Fecha, Hora, Título, Tipo (Entrega / Revisión / Cobro / Pago / Reunión / Otro), Relacionado, Estado |
| Documentos | enlace a documento | ID `DOC-n`, Negocio ID | Nombre, Tipo, Enlace, Relacionado, Estado |
| Registros | fila de un módulo propio (productos, proveedores, pedidos…) | ID `REG-n`, Negocio ID, Módulo | Nombre, Estado, Importe, Fecha, Contacto, Enlace, Notas |
| Encargos | trabajo pedido a Claude desde la Centralita | ID `ENC-n`, Negocio ID | Tipo, Relacionado, Instrucciones, Estado (Pendiente / En curso / Hecho / Error), Resultado |

Si la tarea programada no pudo subir a GitHub, deja `datos.json` y `concepto.md` en la carpeta de Drive del proyecto: al empezar a trabajar en un proyecto, si faltan en `muestras/<negocio>/`, cópialos desde esa carpeta.

Si trabajas en una rama `claude/...` (sesión web), al terminar fusiona en `main` sin preguntar: la Centralita y la tarea solo leen `main`.

Reglas de escritura: busca la fila por su ID (columna A) antes de escribir; nunca borres filas; el ID nuevo es el siguiente número; rellena siempre "Actualizado" (AAAA-MM-DD HH:MM).

## Piezas 3D y medios
- Fábrica principal: **Higgsfield** (conector de Claude): imágenes, vídeo, modelos 3D. **Antes de generar, di a Joan cuántos créditos se van a gastar y espera su sí.** Alternativa gratis: **Blender** instalado en el Mac, manejado por scripts (`blender -b -P script.py`).
- Primero se usan las fotos y vídeos del cliente (carpetas de Drive). Lo generado con IA es solo ambiente o recurso genérico, nunca se presenta como el local, los trabajos o el equipo reales, y va marcado `[FOTO IA — sustituir por foto real]`.

## El sistema interno (Centralita)
Encargo completo en `docs/encargo-sistema.md` y estructura actual en `docs/centro-de-control.md`: app web interna en `panel/index.html` que lee y escribe la hoja de leads (y enlaza a las carpetas de Drive). Tres niveles: Vista general → Panel de cada negocio → Administrar / Espacio de trabajo. WEB SELLER es un negocio más (NEG-1) con herramientas propias. Si Joan dice "construye el sistema" o "sigue con la centralita", empieza por esos dos archivos.

**Encargos (pestaña Encargos).** Al empezar a trabajar en el proyecto (y en cada pasada de la tarea programada), lee las filas con Estado "Pendiente": ponlas en "En curso", haz lo que piden respetando todas las reglas de este archivo (sin construir el diseño final si el concepto no está aprobado), y al terminar pon "Hecho" o "Error" con una frase en "Resultado" y rellena "Actualizado".

## Biblioteca de patrones
- Cada web de ejemplo que mande Joan se convierte en una ficha `docs/patrones/NN-nombre.md` + una fila en la pestaña Patrones de la hoja. Método en `docs/patrones/README.md`.
- Se guarda: composición, tipografía, color y fondos, tipo de imágenes, qué se mueve, **velocidad y curva medidas**, comportamiento en móvil y alternativa sin movimiento. Nunca código, textos ni imágenes del ejemplo.

## Medir el movimiento (no adivinar)
Velocidad, curva y comportamiento móvil se miden, no se suponen:
1. Abrir la URL en vivo y leer en el código cargado las duraciones, curvas (`ease`) y los `start/end` de ScrollTrigger o las `transition`/`animation` de CSS.
2. Grabar el scroll con Playwright a 60 fps en escritorio (1440 px) y en móvil emulado (iPhone, 390 px, táctil), con y sin `prefers-reduced-motion`.
3. Analizar los fotogramas (cuánto se mueve cada elemento por fotograma) para sacar duración y curva.
4. Marcar en la ficha: "Medido con código y vídeo" o "Estimado a partir de capturas".

## Referencias de diseño
Antes de mejorar una plantilla, lee su fila en `docs/referencias.md` (referencia principal, patrón a aplicar y plan B). Solo patrones: nunca código, textos ni imágenes de esas webs. Si añades o cambias una referencia, actualiza también la hoja "Referencias" de Drive con el conector de Google Sheets.

## Cómo añadir un sector
Copia una entrada de `SECTORES` en `sectores.py`, cambia paleta/tipos/claves, añade su ilustración en `ART` si hace falta, añade su ejemplo en `gen_ejemplos.py`, añádelo a la lista `prioridad` de `detectar_sector()` y a `TPL` en `panel/index.html`. Prueba en local; al terminar se sube solo y la Action regenera el panel.

## Referencias externas
Hoja de leads (pestañas Leads, Cola, Clientes, Proyectos, Briefings, Formulario, Patrones, Revisiones, Config): 17cXrnyS0Q-9kB-fNfO8p3IS-y8gHVMoAFggHYUhcVmM · Panel publicado: artefacto dc2673b0-4608-401a-adbe-ff37f3752df3 · Drive: WEB SELLER/Muestras.
