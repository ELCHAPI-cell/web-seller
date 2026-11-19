# WEB SELLER — biblioteca de plantillas y centralita

Proyecto de Joan: webs de muestra para negocios locales (Baix Llobregat / Barcelona), generadas a partir de plantillas PROPIAS por sector. Responde siempre en español, de forma clara y sin jerga (si usas un término técnico, explícalo).

## Cómo funciona la sincronización (Joan no tiene que hacer nada)
- **Al abrir Claude Code** en esta carpeta, un hook (`.claude/settings.json`, SessionStart) trae lo último de GitHub.
- **Al terminar cada respuesta**, el hook Stop ejecuta `scripts/autosync.sh`: guarda los cambios, trae lo último y sube a GitHub (rama `main`). Joan nunca tiene que hacer commit ni push.
- **En GitHub**, una Action (`.github/workflows/build.yml`) se dispara cuando cambian `plantillas/` o `scripts/`: regenera datos de ejemplo, vistas previas, `panel/plantillas` y `panel/miniaturas`, revisa móvil y escritorio, y guarda el resultado en el repositorio.
- **La tarea programada de Claude** ("WEB SELLER — procesar cola de webs", cada hora de 8 a 22 h) clona este repositorio en cada pasada (siempre la última versión), vuelve a publicar el panel si `panel/` cambió y construye las webs pendientes de la Cola.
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

## Referencias de diseño
Antes de mejorar una plantilla, lee su fila en `docs/referencias.md` (referencia principal, patrón a aplicar y plan B). Solo patrones: nunca código, textos ni imágenes de esas webs. Si añades o cambias una referencia, actualiza también la hoja "Referencias" de Drive con el conector de Google Sheets.

## Cómo añadir un sector
Copia una entrada de `SECTORES` en `sectores.py`, cambia paleta/tipos/claves, añade su ilustración en `ART` si hace falta, añade su ejemplo en `gen_ejemplos.py`, añádelo a la lista `prioridad` de `detectar_sector()` y a `TPL` en `panel/index.html`. Prueba en local; al terminar se sube solo y la Action regenera el panel.

## Referencias externas
Hoja de leads (pestañas Leads, Cola, Config): 17cXrnyS0Q-9kB-fNfO8p3IS-y8gHVMoAFggHYUhcVmM · Panel publicado: artefacto dc2673b0-4608-401a-adbe-ff37f3752df3 · Drive: WEB SELLER/Muestras.
