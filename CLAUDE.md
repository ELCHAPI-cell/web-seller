# WEB SELLER — webs a medida que aprenden de cada proyecto

Proyecto de Joan: webs espectaculares (dinámicas, con movimiento y 3D cuando aporte) para negocios locales (Baix Llobregat / Barcelona) que hoy tienen una web pobre o ninguna. Responde siempre en español, de forma clara y sin jerga (si usas un término técnico, explícalo).

## Enfoque (decisión de Joan, 23/11/2026)
- **No hay plantillas ni estilos predefinidos.** Cada web se diseña desde cero según la empresa: sus necesidades, su público, su objetivo y lo que tiene (o no tiene) su web actual.
- **Lo que se reutiliza son aprendizajes**, no diseños: cada decisión queda registrada con el problema concreto que resolvió, por qué se hizo y cuándo repetirla. Ver `docs/aprendizajes/`.
- **Foco actual: conseguir UNA web construida en condiciones.** Todo lo demás está en pausa (`docs/pausado/`): Centralita (`panel/`, no tocar), formulario, tarea programada de la cola y los proyectos de prueba de `muestras/`.

## Cómo se trabaja una web (de momento, paso a paso con Joan)
1. **Análisis del negocio real**: su web actual (todas sus páginas), su ficha de Google, plataformas de reservas y redes públicas. Lista lo encontrado con su fuente y lo que **no** has podido ver bien.
2. **Lee `docs/aprendizajes/indice.md`** e identifica qué problemas de la lista tiene esta empresa.
3. **Recursos y referencias primero** (ver `docs/metodo-webs-3d.md`): graba en vídeo el scroll de cada web de referencia que dé Joan; crea `webs/<negocio>/<versión>/DESIGN.md` (colores, tipografía, espaciado, movimiento); prepara la imagen de portada y el objeto/escena 3D como imagen + vídeo corto (Higgsfield con permiso de créditos, o Blender). Enséñaselos a Joan antes de programar.
4. **Concepto** para Joan: estructura, paleta, tipografía, portada, qué se mueve y cómo (escritorio y móvil), qué piezas 3D o medios hacen falta y de dónde saldrán. Sin su aprobación no se construye.
5. **Construcción** desde cero en `webs/<negocio>/` (una subcarpeta por versión: `v1-…`, `v2-…`), con las herramientas obligatorias (abajo) y solo desde el terminal del Mac.
6. **Revisión real**: capturas a 375 y 1440 px y vídeo del scroll en ambos (`scripts/shots.py ruta/al/index.html`), con y sin `prefers-reduced-motion`.
7. **Informe** `webs/<negocio>/<versión>/INFORME.md`: datos con fuente, pendientes, comprobación de herramientas (`npm ls`), efectos usados y adaptados, capturas.
8. **Registrar aprendizajes**: cada decisión no obvia y cada corrección de Joan → ficha en `docs/aprendizajes/` + línea en el índice.

## Reglas que no se negocian
1. **Verdad.** Nunca inventar reseñas, testimonios, puntuaciones, años, premios, precios, horarios ni nombres de empleados. Lo no confirmado: `[POR VERIFICAR: …]` o `[PENDIENTE CLIENTE: …]`, resaltado en amarillo.
2. **Diseño propio.** Nunca copiar código, textos, fotos ni logos de webs de referencia: solo patrones (estructura, ritmo, jerarquía, tipo de movimiento).
3. **Schema.org sin `aggregateRating`.** La nota de Google se muestra visible, con la fecha de consulta.
4. **Acción principal real.** WhatsApp o reservas solo si el negocio los publica; si no, llamar.
5. **Muestras privadas** (`noindex` y aviso de propuesta). En artefactos de Claude los iframes externos y las imágenes remotas no cargan: enlace al mapa e imágenes locales.
6. Antes de dar algo por bueno: capturas en verde (sin desbordes ni errores de consola), contraste legible, navegación con teclado.
7. **Dirección visual propia en cada web.** El objetivo no es añadir productos ni contenido nuevo: es cambiar por completo cómo se ve la web del cliente (más atractiva, dinámica e interactiva) con sus datos reales.
8. **Concepto antes de programar.** Sin aprobación de Joan no se construye el diseño final.
9. **Nada de bloques repetidos.** Composición distintiva, imágenes adecuadas, jerarquía tipográfica clara, animaciones que apoyen el mensaje.
10. **Faltan recursos → se avisa antes.** Si faltan fotos, vídeos o referencias, dilo antes de sustituirlos por recursos genéricos o de IA.
11. **Móvil primero y versión ligera.** Diseña y revisa primero a 375 px, luego escritorio al mismo nivel. Siempre una alternativa ligera para móviles lentos y para `prefers-reduced-motion`.
12. **Revisión real.** Capturas y vídeo de scroll en móvil y escritorio antes de enseñar nada.

## Cómo crece el sistema (Joan, 29/11/2026)
Cada web debe salir mejor que la anterior. Las reglas no están cerradas: se irán añadiendo con cada web.
- **Al empezar cada sesión:** trae lo último de GitHub (`git pull --rebase origin main`) y di en una línea cuántos aprendizajes hay y cuál es el último. Si no coincide con GitHub, arréglalo antes de trabajar.
- **Cuando Joan diga "nueva regla: …"** (o corrija algo que deba valer para todas las webs): regístralo al momento como aprendizaje con estado **Validado** y, si es una norma general, añádelo también a "Nivel de experiencia exigido" o a las reglas. Confírmale en una frase dónde ha quedado.
- **Al terminar cada web:** escribe en el INFORME un apartado "Para que la próxima sea mejor": 3–5 mejoras concretas que harías la próxima vez. Cada una se registra como aprendizaje "Propuesto".
- **Ascenso:** un aprendizaje que funciona en 2 webs o que Joan aprueba pasa a "Validado" y se aplica por defecto. Si además vale para cualquier negocio, se convierte en regla del "Nivel de experiencia exigido".
- Nunca se borra un aprendizaje: si deja de valer, se marca "Descartado" o "Mejorado por NNN".

## Nivel de experiencia exigido (Joan, 29/11/2026)
Las webs NO pueden parecer webs tradicionales (cabecera + bloques + tarjetas). Cada web debe tener, como mínimo:
- **Transiciones 3D** entre secciones (cámara, profundidad, giros o perspectiva ligados al scroll), no solo fundidos.
- **Elementos 3D y 2D combinados**: al menos un elemento 3D real (Three.js / React Three Fiber) y elementos 2D animados (tipografía, máscaras, SVG, capas en parallax).
- **Interactividad**: algo responde al usuario además del scroll (cursor, arrastrar, tocar, girar un objeto, elegir un área…), con su equivalente táctil en móvil.
- Todo construido con datos reales del negocio: **no se inventa nada** (regla 1). Si falta material para un efecto, se pregunta antes (regla 10).
- Calidad del 3D: aspecto premium (volúmenes suaves, materiales mate o satinados, luz suave). Nunca cubos con rayas ni aspecto de juguete.
- **El móvil también tiene 3D y movimiento**, nunca una versión plana: el objeto/escena 3D se muestra como vídeo ligero o secuencia de imágenes ligada al scroll (el WebGL pesado solo en escritorio).
- **Nivel de acabado:** la web se entrega casi lista; a Joan solo le debe quedar revisar datos del negocio (horarios, precios, nombres). Si la portada no tiene un recurso visual de nivel (imagen/vídeo generado o real), no está terminada.
- Velocidad en móvil: la portada se genera de antemano (prerender) para que lo principal se vea en menos de 2,5 s (Lighthouse móvil); el vídeo/3D se carga después.

## Herramientas de construcción — OBLIGATORIAS (ver `docs/herramientas-web.md`)
Esto no es opcional ni "si hace falta". Cada web nueva cumple los 4 puntos y lo demuestra:
1. **Proyecto React (Vite) + Tailwind + GSAP (con ScrollTrigger) + Lenis.** Antes de diseñar, créalo e instala las dependencias (`npm create vite@latest`, `npm install gsap lenis` y Tailwind). **Comprueba** que están instaladas (`npm ls gsap lenis react`) y pega el resultado en el informe de la web.
2. **Al menos un efecto de React Bits o 21st.dev**, adaptado a la empresa (colores, textos, velocidad, contenido). Nunca pegado tal cual ni una web hecha solo de componentes. En el informe: qué efecto, de dónde sale y qué se cambió.
3. **Movimiento con GSAP + Lenis** en la portada y en al menos dos secciones, con su versión ligera para móvil y `prefers-reduced-motion`.
4. **Three.js / React Three Fiber** cuando el negocio tenga un protagonista claro (objeto, producto, local). Si decides no usarlo, explícalo en el concepto.

**Si en algún caso crees que una de estas herramientas no conviene, NO decidas sola: para y pregúntale a Joan, con el motivo.** Saltarse una herramienta sin su sí es un fallo.

Son bibliotecas de código (licencias libres, verificadas), no conexiones de GitHub: no se conecta nada a la cuenta de Joan.

## Dónde se construye — SOLO en el terminal del Mac
Al cambiar una web ya enseñada, **no la rehagas desde cero ni quites efectos que Joan ya vio** sin preguntarle: mejora sobre lo que había.

Las webs se construyen únicamente con Claude Code en el **terminal del MacBook de Joan** (carpeta `~/Documents/web-seller`): ahí hay internet para analizar al cliente, Chrome real para capturas y tarjeta gráfica para el 3D. **Si estás en la versión web o móvil de Claude Code, no construyas webs**: dilo y pide a Joan que lo abra en el terminal. Desde la web solo se permiten cambios de documentación.

## Medir el movimiento (no adivinar)
1. En referencias en vivo: leer en el código cargado duraciones, curvas (`ease`) y tramos de scroll.
2. Grabar el scroll con Playwright a 60 fps en escritorio (1440 px) y móvil emulado (390 px, táctil), con y sin `prefers-reduced-motion`.
3. Analizar los fotogramas para sacar duración y curva. Indicar siempre si un dato es "medido" o "estimado".

## Piezas 3D y medios
- Primero, fotos y vídeos reales del cliente.
- **Higgsfield** (conector de Claude) — **CONTROL ESTRICTO DE CRÉDITOS, obligatorio (`docs/creditos/README.md`)**: antes de CADA generación enseña a Joan el bloque "GENERACIÓN PROPUESTA" (coste estimado, saldo ahora y después, gastado del mes y de la semana, tope de la web, alternativa gratis) y espera su sí; después anota el coste real en `docs/creditos/registro.md`. Gratis primero, imagen antes que vídeo, una generación por llamada, nunca repetir sin preguntar. Alternativa gratis: **Blender** en el Mac por scripts (`blender -b -P script.py`).
- Lo generado con IA es solo ambiente o recurso genérico, nunca se presenta como el local, los trabajos o el equipo reales, y va marcado `[FOTO IA — sustituir por foto real]`.

## Sincronización con GitHub
- Repositorio `ELCHAPI-cell/web-seller`, rama `main`. Al abrir Claude Code un hook trae lo último; al terminar cada respuesta `scripts/autosync.sh` guarda y sube. Si avisa de un error, resuélvelo y explícalo a Joan en una frase.
- Si trabajas en una rama `claude/...` (sesión web), al terminar fusiona en `main`.
- Revisado 23/11: el vídeo de Joan no añade conexiones de GitHub (sus tres enlaces son bibliotecas de código). La sincronización actual se mantiene.

## Primera vez en un Mac
1. Comprueba `git --version` y `python3 --version`.
2. Si `git push` pide credenciales: instala GitHub CLI sin Homebrew (binario `gh` macOS arm64 desde github.com/cli/cli/releases a `~/.local/bin`), `gh auth login --web --git-protocol https` (Joan aprueba en el navegador) y `gh auth setup-git`.
3. Para capturas: `python3 -m pip install --user playwright pillow`. Usan el Chrome de `/Applications` (`scripts/_chrome.py`).

## Estructura
- `webs/<negocio>/` — cada web nueva (se crea con la primera).
- `docs/aprendizajes/` — lo que el sistema va aprendiendo (léelo siempre antes de diseñar).
- `scripts/shots.py`, `scripts/_chrome.py` — capturas de control. `scripts/autosync.sh` — sincronización.
- `docs/pausado/`, `panel/`, `muestras/` — en pausa, no tocar.

## Referencias externas (en pausa)
Hoja de leads 17cXrnyS0Q-9kB-fNfO8p3IS-y8gHVMoAFggHYUhcVmM · Centralita: artefacto dc2673b0-4608-401a-adbe-ff37f3752df3 · Drive: WEB SELLER.
