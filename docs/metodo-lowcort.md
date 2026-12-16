# Método LowCort: webs 3D sin IA de pago, listas a la primera (09/12/2026)

Fuente: repositorio `ELCHAPI-cell/lowcort-web` (en el Mac: `~/Documents/lowcort-web`), versiones v1→v4.2 (26/11–09/12/2026).
Resultado de ese proyecto: 3D en escritorio **y en móvil**, transiciones 3D entre secciones, partículas, habitación que pasa de noche a día, visor de 360° interactivo, Lighthouse móvil **99** (LCP 2,11 s), 24/24 capturas en verde. **Sin Higgsfield ni créditos.**

Este documento es **el algoritmo de producción** de WEB SELLER. Sustituye a la parte de `docs/metodo-webs-3d.md` que decía "objeto 3D como imagen + vídeo generado con Higgsfield": desde hoy, **el 3D se construye en código y la IA de pago es el último recurso**.

---

## 1. Qué hizo LowCort de verdad (lo que lo hace funcionar)

| # | Pieza | Cómo lo hizo | Dónde mirarlo en LowCort |
|---|---|---|---|
| 1 | **Protagonista 3D hecho con código** | El despertador no es un archivo descargado ni generado con IA: se construye con three.js a partir de **un solo archivo de medidas y colores** (`lc-producto-config.js`). Formas extruidas con bisel, tela con textura dibujada por código (trama de lino), luz emisiva por shader, pantalla de puntos. Se prototipó antes, solo, en un "laboratorio" aparte, y Joan dijo "coincide" antes de construir la web. | `theme/assets/lc-producto-config.js`, `lc-escena.js`; aprendizaje 014 |
| 2 | **Una sola escena lo genera TODO** | La misma escena da: el 3D en vivo, el póster de la portada (carga instantánea), 24 fotogramas WebP para móviles lentos, imágenes fijas para movimiento reducido y los renders de la galería. Un script (`render_frames.py`, Chrome sin ventana con Playwright) las renderiza. Si cambia el modelo, se vuelve a ejecutar y todo queda coherente. | `scripts/render_frames.py`, `tools/render/`; 014, 015 |
| 3 | **Ambiente en Blender por script (gratis)** | La habitación de fondo (noche, amanecer, día, mismo encuadre) es geometría propia renderizada con Blender Cycles desde un script de Python, exportada a WebP de 5–9 KB. Marcada `[FOTO PROVISIONAL]` hasta tener fotos reales. | `tools/fondos/habitacion.py`, `exportar.py`; 033 |
| 4 | **Un lienzo para toda la página con "poses"** (= las transiciones 3D) | Un único lienzo 3D fijo detrás de todo. Cada sección declara una pose (`data-lc-pose`: dónde está el objeto, tamaño, giro, altura de cámara). GSAP ScrollTrigger con *scrub* interpola entre poses al hacer scroll: el objeto gira, se acerca a cada parte, cambia de lado. Al final se encoge a una tarjeta de cristal en la esquina ("dock"). | `lc-director.js`; 021, 030 |
| 5 | **Una historia que se cuenta con luz** | Un parámetro `progreso` (0→1) ligado al scroll cambia a la vez: luz del objeto, color del fondo, hora del reloj, partículas que se levantan. Todo el scroll cuenta UNA idea (noche → amanecer). | `lc-escena.js` `setProgreso`; CONCEPTO v2 |
| 6 | **Interactividad real** | El objeto sigue el cursor (máx. 12°) y se balancea quieto; visor 360° (girar arrastrando, puntos tocables, probar el amanecer) que **presta el mismo lienzo** (un solo contexto WebGL). En móvil: "Girar en 3D" con el dedo. | `lc-visor360.js`; 035 |
| 7 | **Móvil con 3D de verdad sin perder velocidad** | Móvil: póster ligero + hora real dibujada encima; el 3D se descarga **al primer gesto** con 8.000 partículas (escritorio 40.000). Dispositivo lento: 24 fotogramas WebP. Movimiento reducido: imágenes fijas. | 015, 024 |
| 8 | **Calidad que se adapta sola** | Si va lento baja por pasos (densidad de píxeles → partículas → quita el brillo) antes de caer a fotogramas; siempre escribe en consola el modo y el motivo, y con `?lc-debug=1` muestra un panel. | 028 |
| 9 | **Solo lo necesario de three.js** | three.js empaquetado con esbuild solo con las piezas usadas; GSAP, Lenis y fuentes como archivos locales, sin CDN. | `tools/three-entry.js`, `tools/package.json` |
| 10 | **Revisión automática completa** | `shots.py` (375/1440, con y sin movimiento reducido, vídeo del scroll), `interacciones.py`, `accesibilidad.py` (axe), `lighthouse.sh`, pruebas de modo lento a propósito (`pruebas_v3.py`). | `scripts/`, `qa/` |
| 11 | **Hueco preparado para lo real** | Si llega un modelo real (GLB) o fotos reales, se cambian en un sitio y la web los usa con las mismas poses. Lo provisional siempre marcado. | 031, `CUANDO-LLEGUE-EL-PRODUCTO.md` |

**La clave en una frase:** primero se perfecciona el protagonista 3D solo (laboratorio) y se aprueba; después, una escena única y un director de poses producen todas las versiones (escritorio, móvil, lento, reducido) sin dibujar nada dos veces.

---

## 2. Qué cambia al pasar de una tienda (LowCort) a negocios locales (WEB SELLER)

LowCort tenía **un producto** que modelar. Un veterinario, una peluquería o un taller no venden un objeto. Por eso el paso nuevo y más importante es **elegir el protagonista**:

| Tipo de negocio | Protagonista 3D (hecho en código) | Ejemplo |
|---|---|---|
| Vende un producto concreto | El producto, paramétrico desde un archivo de medidas | pastelería → su tarta/pieza estrella; óptica → unas gafas |
| Oficio con herramienta reconocible | El **objeto emblemático del oficio**, como símbolo (no como "su" herramienta) | peluquería → tijeras; taller → llave/rueda; dentista → muela estilizada |
| Servicio sin objeto (asesoría, clínica…) | El **logo o el símbolo de marca extruido** (aprendizaje 005), o una forma abstracta derivada de él | veterinario → la cruz satinada del v2 |
| Local que es el protagonista (restaurante, hotel) | Una **maqueta estilizada** del espacio o un objeto de la mesa; fotos reales para el resto | restaurante → plato o copa; terraza en volumen simple |

Reglas del protagonista:
- Aspecto premium (aprendizaje 013): volúmenes suaves con bisel, material mate o satinado, luz suave. Nunca cubos ni rayas.
- Es un **símbolo**, no se presenta como el local, el equipo ni los trabajos reales (regla 1).
- Debe poder **contar algo al cambiar** (como la luz del amanecer): abrirse, girar para mostrar partes, encenderse, cambiar de color con el día, montarse por piezas… Si no cuenta nada, se elige otro.
- Si el negocio no tiene marca ni objeto claro: proponer 2 opciones a Joan en capturas del laboratorio (no decidir sola).

La **idea que ordena la web** (LowCort: "el sol sale al bajar") se elige para cada negocio a partir de lo real: el horario (mañana → noche), el proceso del servicio (llegas → te atienden → sales), la temporada, el producto que se monta… Sin inventar datos.

---

## 3. El algoritmo: 9 fases, 4 puertas

Las **puertas** (🔒) son los únicos momentos en que se para a esperar a Joan. Todo lo demás se hace seguido.

### Fase 0 — Preparar (una vez por web)
- `git pull`, leer `docs/aprendizajes/indice.md` y este documento.
- Crear `webs/<negocio>/v1-<idea>/` con el **motor común** (`kit/`, ver §4): Vite + React + Tailwind + GSAP + Lenis + three.js, y los scripts de render y revisión. Comprobar con `npm ls`.

### Fase 1 — Ficha del negocio (datos con fuente)
- Web actual (todas las páginas), ficha de Google, reservas, redes públicas → `FICHA.md`: cada dato con URL y estado VERIFICADO / POR VERIFICAR / DESCONOCIDO. Lista de fotos reales utilizables y de lo que falta.

### Fase 2 — Idea + protagonista (propuesta)
- Una frase de idea ("el sol sale al bajar"), el protagonista según §2, la acción principal real (llamar / WhatsApp / reservar) y 2 webs de referencia (las de Joan o elegidas), grabando su scroll.

### Fase 3 — Laboratorio del protagonista 🔒 PUERTA 1
- `laboratorio/`: solo el objeto 3D, construido desde `protagonista-config.js` (un único archivo de medidas, colores y materiales), con su luz y su "cambio" (el parámetro `progreso`).
- Capturas en 3 ángulos + vídeo de 5 s del cambio. Si hay duda, 2 variantes.
- **Joan aprueba el objeto** ("sí, así"). Es la puerta más importante: si el protagonista es bueno, la web sale a la primera.

### Fase 4 — Concepto con poses 🔒 PUERTA 2
- `CONCEPTO.md` + `DESIGN.md`: paleta (con códigos y contrastes), tipografías libres, y **tabla de secciones**: sección → texto real → **pose del protagonista** (posición, tamaño, giro, cámara) → qué parte del objeto se enseña → valor de `progreso` → efecto 2D (texto partido, máscara, SVG) → interacción.
- Mínimos (Nivel de experiencia exigido): ≥ 4 poses distintas (transiciones 3D), ≥ 1 interacción además del scroll (seguir cursor, girar, puntos tocables, elegir), ≥ 1 efecto de React Bits/21st.dev adaptado, ≥ 3 secciones con GSAP.
- Ambiente: fotos reales del cliente si son buenas; si no, **fondo en Blender por script** (3 estados con el mismo encuadre). Higgsfield solo si Joan lo pide (con el bloque de créditos).
- Joan aprueba el concepto (en una sola respuesta, como en LowCort v1).

### Fase 5 — Construcción (sin pararse)
- **Director único**: un lienzo fijo detrás de la página, poses por sección con `data-pose`, GSAP ScrollTrigger *scrub*, Lenis; el objeto acompaña toda la página y acaba en "dock" o en el bloque de contacto.
- Secciones con fondo propio tapan el lienzo por orden (aprendizaje LowCort 021/030).
- Interacción, efectos 2D y textos reales; pendientes en amarillo.

### Fase 6 — Render de todas las versiones
- `npm run render` (script del kit): póster de portada escritorio/móvil, 24 fotogramas WebP escritorio/móvil, imagen fija por sección (movimiento reducido), 4 renders para la galería (marcados `[RENDER 3D]`), y las anclas de cada parte.
- Versiones: escritorio 3D tras la carga · móvil 3D al primer gesto con menos partículas · lento → fotogramas · movimiento reducido → imágenes fijas. Calidad adaptable + `?debug=1`.

### Fase 7 — Revisión automática (hasta que todo esté en verde) 🔒 PUERTA 3 = "Puerta de calidad"
Claude Code no enseña nada hasta que pase **todo**:
- [ ] 375/390/1440 px, con y sin movimiento reducido: 0 errores de consola, 0 desbordes (capturas + vídeo).
- [ ] Lighthouse móvil ≥ 85 y LCP < 2,5 s (3 pasadas, peor resultado).
- [ ] Modo lento forzado (`?fotogramas`) y movimiento reducido revisados a ojo en capturas.
- [ ] Accesibilidad (axe sin errores graves), teclado, contraste ≥ 4,5:1 sobre todos los fondos.
- [ ] Cada dato visible está en `FICHA.md` con fuente; los no confirmados en amarillo; Schema sin `aggregateRating`.
- [ ] Mínimos del Nivel de experiencia cumplidos (lista de la fase 4 con dónde está cada uno).
- [ ] Ningún efecto que Joan ya vio se ha quitado.
Si falla algo: arreglar y repetir. Nunca se enseña "casi".

### Fase 8 — Entrega a Joan 🔒 PUERTA 4
- `INFORME.md` (datos con fuente, pendientes, `npm ls`, efectos y de dónde salen, resultados de la puerta) + `RESUMEN-PARA-JOAN.md` (una página: qué ver, cómo abrirlo en Mac e iPhone, qué tiene que rellenar).
- Joan solo revisa los datos en amarillo. Su veredicto se anota en el **marcador** (`docs/produccion/marcador.md`).

### Fase 9 — Aprender
- "Para que la próxima sea mejor" (3–5 mejoras) → aprendizajes Propuestos. Correcciones de Joan → Validados.
- Si una mejora es del motor (no del diseño), se pasa al `kit/` para que la siguiente web la tenga gratis.

---

## 4. Motor común (`kit/`) — herramientas, no diseño

Joan decidió que no hay plantillas ni estilos predefinidos. El `kit/` **no tiene colores, tipografías ni secciones**: solo la maquinaria que LowCort tuvo que inventar y que cualquier web necesita igual. Se extrae de LowCort (código propio de Joan) y se adapta de Shopify/Liquid a Vite + React:

| Pieza del kit | Sale de (LowCort) | Qué hace |
|---|---|---|
| `director.js` | `lc-director.js` | Lienzo fijo, poses por sección, scrub, dock, modos 3d/fotogramas/estático, calidad adaptable, panel de depuración, montaje/desmontaje |
| `escena-base.js` | `lc-escena.js` (sin el despertador) | Render, luces suaves, entorno, bloom, partículas que reaccionan a `progreso`, fondo por capas fundido, `proyecta(parte)` para líneas, `cargarGLB` |
| `formas.js` | funciones del despertador | Ayudas para hacer objetos premium: extrusión con bisel, texturas por código (tela, madera, metal satinado), material emisivo |
| `visor.js` | `lc-visor360.js` | Visor 360° que presta el mismo lienzo, girar con ratón/dedo, puntos tocables |
| `render.mjs` | `render_frames.py` + `tools/render/` | Póster, fotogramas, fijas, galería, anclas desde la escena |
| `blender/fondo-base.py` | `tools/fondos/habitacion.py` | Base para fondos de ambiente por script (Cycles, 3 estados, WebP) |
| `escenas.json` + `editor.js` | nuevo (Joan 10/12) | Todas las tomas en un archivo (pose, cámara, luz, transición y duración por escena) y un panel `?editor=1` con deslizadores para que Joan pula escenas y copie el resultado |
| `qa/` | `shots.py`, `interacciones.py`, `accesibilidad.py`, `lighthouse.sh`, `pruebas_v3.py` | La puerta de calidad completa con un comando: `npm run puerta` |

Cada web copia el `kit/` a su carpeta y escribe lo suyo encima (protagonista, poses, secciones, estilos). Las mejoras del motor vuelven al `kit/`.

**Estado (17/12/2026): el `kit/` existe y está probado** (ver `kit/README.md`). Se usa así: `npm run laboratorio` (puerta 1), `npm run render` (fase 6), `npm run puerta` (fase 7). Además de lo de LowCort, la puerta mide **el contraste real del texto sobre lo que tiene detrás** (3D, fotos, degradados), que axe no puede medir sobre un lienzo.

### Lo que se toma de `sleep-clock-hero` (Escritorio/3D WEBSITES, estudiado 17/12/2026)
Es una portada de una sola página con three.js (reloj sobre arena, tela por código, pantalla de puntos), muy parecida a la base de LowCort. Patrones útiles (no se copia código ni textos):
- **Velo de degradado** entre el lienzo 3D y el texto (oscuro del lado del texto, transparente del lado del objeto): legibilidad sin tapar el protagonista. Usarlo siempre que haya texto sobre el 3D; la puerta lo comprueba.
- **Etiqueta de cristal pegada al objeto**: una tarjeta HTML que sigue la posición proyectada de una parte (`proyecta`). Sirve para precios, nombres de tratamientos o el botón de acción junto al protagonista.
- **Bucle pausado cuando la portada no se ve** (IntersectionObserver) y con la pestaña oculta: ya está en el director del kit.
- **Diseño «apilado» en móviles y ventanas cuadradas**: el objeto arriba y el texto debajo, decidido por proporción de pantalla y no solo por ancho.

---

## 5. Qué hacemos con Higgsfield a partir de ahora
- **No es necesario** para el 3D ni para el ambiente (código + Blender).
- Uso opcional y con el bloque "GENERACIÓN PROPUESTA" de `docs/creditos/README.md`: solo para una foto de ambiente fotográfica que el cliente no tiene y que Blender no resuelve bien (personas, comida realista…), siempre marcada `[FOTO IA — sustituir por foto real]`.
- La decisión de suscribirse o no queda en manos de Joan; el sistema funciona sin él.

## 6. Cómo medimos "a la primera"
`docs/produccion/marcador.md`: una fila por web → intento en que Joan la dio por buena, qué corrigió y qué aprendizaje salió. Objetivo: **5 webs seguidas aprobadas al primer intento** (como mucho, una al segundo). Cuando se consiga, el algoritmo se integra en la Centralita (dashboard) para lanzarlo y seguirlo desde allí.
