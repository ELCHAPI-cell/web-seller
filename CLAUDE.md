# WEB SELLER — biblioteca de plantillas y centralita

Proyecto de Joan: webs de muestra para negocios locales (Baix Llobregat / Barcelona), con dirección visual propia en cada web, construidas con nuestro motor y una biblioteca de patrones (nunca copiando webs ajenas). Responde siempre en español, de forma clara y sin jerga (si usas un término técnico, explícalo).

## Cómo funciona la sincronización (Joan no tiene que hacer nada)
- **Al abrir Claude Code** en esta carpeta, un hook (`.claude/settings.json`, SessionStart) trae lo último de GitHub.
- **Al terminar cada respuesta**, el hook Stop ejecuta `scripts/autosync.sh`: guarda los cambios, trae lo último y sube a GitHub (rama `main`). Joan nunca tiene que hacer commit ni push.
- **En GitHub**, una Action (`.github/workflows/build.yml`) se dispara cuando cambian `plantillas/` o `scripts/`: regenera datos de ejemplo, vistas previas, `panel/plantillas` y `panel/miniaturas`, revisa móvil y escritorio, y guarda el resultado en el repositorio.
- **La tarea programada de Claude** ("WEB SELLER — procesar cola de webs", cada hora de 8 a 22 h) clona este repositorio en cada pasada (siempre la última versión), vuelve a publicar el panel si `panel/` cambió y, para cada fila nueva de la Cola, solo investiga, prepara `datos.json` y el concepto visual y crea el proyecto en Notion. **No construye el diseño final** (eso pasa por la aprobación de Joan).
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
- `panel/` — la centralita publicada en Claude. **No edites a mano** `panel/plantillas/` ni `panel/miniaturas/`: los genera la Action. `panel/index.html` sí se edita aquí.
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
8. **Concepto antes de programar.** Presenta a Joan el concepto visual, la estructura de la página, la paleta, la tipografía, la propuesta de portada y las animaciones previstas (qué se mueve, cómo y en qué momento del scroll). Sin su aprobación (casilla "Aprobación concepto" del proyecto en Notion) no se construye el diseño final.
9. **Nada de bloques repetidos.** Evita filas de tarjetas y bloques de texto iguales. Prioriza composición distintiva, imágenes adecuadas, jerarquía tipográfica clara y animaciones que apoyen el mensaje.
10. **Faltan recursos → se avisa antes.** Si faltan fotos, vídeos o referencias suficientes, dilo antes de sustituirlos por recursos genéricos o de IA.
11. **Móvil primero y versión ligera.** La mayoría de clientes compran desde el móvil: diseña y revisa primero a 375 px, luego escritorio al mismo nivel. Siempre una alternativa ligera para móviles lentos y para `prefers-reduced-motion` (sin anclajes, sin desenfoques, imágenes fijas).
12. **Revisión real.** Tras construir: capturas de escritorio y móvil, y vídeo del scroll en ambos (ver "Medir el movimiento"). Estado "Revisión Joan" en Notion; la aprobación final es de Joan.

## Motor actual vs. dirección visual (cómo encajan)
- `plantillas/base.html.j2` + `sectores.py` son ahora **solo el punto de partida de datos y estructura** (SEO, Schema, horarios, pendientes, acción principal). Sirven para muestras rápidas de nivel Esencial.
- Para niveles Pro y Cinematográfica 3D, la capa visual se construye **por proyecto** combinando patrones de `docs/patrones/` (GSAP + ScrollTrigger, Lenis, Three.js o `<model-viewer>` cuando aporte), conservando las reglas 1–6 y los datos de `datos.json`.
- Si una regla visual choca con la plantilla, gana la regla visual; la plantilla se adapta, no al revés.

## Flujo de una web (quién hace qué)
1. Joan pega la URL (panel de Claude → pestaña Cola de la hoja de leads).
2. **Tarea programada**: investiga el negocio, prepara `datos.json`, propone concepto visual y elige 1–3 patrones. Crea el Proyecto en Notion (base "Proyectos web", estado "Concepto para aprobar") y NO construye el diseño final.
3. Joan rellena el **Formulario de briefing** en Notion (observaciones, lo que pidió el cliente, información nueva, pack de imágenes) y marca "Aprobación concepto".
4. **Claude Code** lee el proyecto y su briefing en Notion (conector de Notion), integra todo y construye en `muestras/<negocio>/`.
5. Capturas + vídeo de scroll móvil y escritorio → estado "Revisión Joan".
6. Joan aprueba → artefacto privado + copia en Drive → estado "Entregada".

Panel de Notion: página "WEB SELLER — Sistema" (id 41d2fdc719cd81ba8d20d801f57334a0). Bases: Clientes `collection://41d2fdc7-19cd-8110-8000-000bac52dbe3`, Proyectos web `collection://41d2fdc7-19cd-8125-b94c-000bf4a3a0cb`, Briefings `collection://41d2fdc7-19cd-814c-95e7-000bb9d4d8e4`, Biblioteca de patrones `collection://41d2fdc7-19cd-8198-934e-000b35a1e4bc`, Revisiones mensuales `collection://41d2fdc7-19cd-81b8-a20c-000b73c81de9`.

## El sistema interno (Centralita)
Encargo completo en `docs/encargo-sistema.md`: app web interna en `panel/index.html` que lee y escribe Notion y la hoja de leads. Si Joan dice "construye el sistema" o "sigue con la centralita", empieza por ese archivo.

## Biblioteca de patrones
- Cada web de ejemplo que mande Joan se convierte en una ficha `docs/patrones/NN-nombre.md` + una fila en la base "Biblioteca de patrones" de Notion. Método en `docs/patrones/README.md`.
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
Hoja de leads (pestañas Leads, Cola, Config): 17cXrnyS0Q-9kB-fNfO8p3IS-y8gHVMoAFggHYUhcVmM · Panel publicado: artefacto dc2673b0-4608-401a-adbe-ff37f3752df3 · Drive: WEB SELLER/Muestras.
