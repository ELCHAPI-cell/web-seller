# INFORME — Centre Veterinari de Cornellà · v2 «La cruz verde»

Fecha: 24-11-2026 · Construida en el terminal del Mac · Muestra **privada** (`noindex, nofollow` + aviso en el pie).
Concepto aprobado por Joan el 24-11-2026, con sus ajustes (ver §9).
**Revisión del 29-11-2026** sobre la misma v2 (cruz 3D premium, portada generada de antemano, áreas sin huecos, transiciones 3D e interactividad): ver §12 y §13.

## Cómo abrirla
| Para qué | Qué abrir |
|---|---|
| **Ver la web con doble clic** | `dist-un-archivo/index.html` (un solo archivo de 2,5 MB con todo dentro) |
| Web normal (la que se publicaría) | `dist/`: necesita servidor. En esta carpeta: `npm run preview` → http://localhost:4173/ |
| Trabajar en ella | `npm install` y luego `npm run dev`. Volver a generar las dos salidas: `npm run build:all` |

---

## 1. Herramientas obligatorias — comprobación

`npm ls gsap lenis react` (ejecutado el 24-11-2026 en `v2-react-gsap/`):
```
centre-veterinari-cornella-v2@0.0.0 /Users/jm/Documents/web-seller/webs/centre-veterinari-cornella/v2-react-gsap
├─┬ @gsap/react@2.1.2
│ ├── gsap@3.15.1 deduped
│ └── react@19.3.1 deduped
├─┬ @react-three/fiber@9.8.2
│ ├─┬ its-fine@2.1.1
│ │ └── react@19.3.1 deduped
│ ├─┬ react-use-measure@2.1.7
│ │ └── react@19.3.1 deduped
│ ├── react@19.3.1 deduped
│ ├─┬ suspend-react@0.1.3
│ │ └── react@19.3.1 deduped
│ ├─┬ use-sync-external-store@1.7.0
│ │ └── react@19.3.1 deduped
│ └─┬ zustand@5.1.0
│   └── react@19.3.1 deduped
├── gsap@3.15.1
├─┬ lenis@1.3.28
│ └── react@19.3.1 deduped
├─┬ react-dom@19.3.1
│ └── react@19.3.1 deduped
└── react@19.3.1
```

| Punto | Cumplido | Dónde |
|---|---|---|
| 1. Vite + React + Tailwind + GSAP (ScrollTrigger) + Lenis | Sí: Vite 8.3.8, React 19.3.1, Tailwind 4.3.5, GSAP 3.15.1, Lenis 1.3.28 | `package.json`, `src/motion.js` |
| 2. Efecto de React Bits adaptado | Sí: **SplitText** y **ScrollStack** (adaptados), y **CountUp** y **ScrollVelocity** (reescritos con GSAP). Detalle en §5 | `src/components/` |
| 3. GSAP + Lenis en la portada y en 2 o más secciones, con versión ligera | Sí: portada, áreas, cifras, instalaciones, servicios y cirugía | §6 |
| 4. Three.js / React Three Fiber | Sí: la cruz 3D (three 0.187, @react-three/fiber 9.8.2), solo en escritorio | §7 |

## 2. Datos con su fuente (consultados el 24-11-2026)

### Los que pidió Joan expresamente

| Dato en la web | Fuente (URL) |
|---|---|
| **«Desde 1990»** | https://www.veterinario.es/valores/ («año tras año desde 1990») · https://www.veterinario.es/area-perros-razas-caninas/ («desde 1990 venimos practicando…») · https://www.veterinario.es/area-exoticos-consulta-para-mascotas-exoticas/ («abierta en 1990») · LinkedIn https://es.linkedin.com/company/centre-veterinari-de-cornella («Fundación: 1990») |
| **«49 h a la semana»** | https://www.veterinario.es/club-salud-gatos/ («abierta 49 horas por semana») y el horario de https://www.veterinario.es/contacto-y-horarios/ (5 × 9 h + 4 h = 49). ⚠ LinkedIn dice «50 horas»: se usa el dato de la web |
| **Enric Ferrer**: veterinario, responsable de Perros y de Bulldogs | https://www.veterinario.es/enric-ferrer/ · https://www.veterinario.es/area-perros-razas-caninas/ («Responsable de área: Enric Ferrer») · https://www.veterinario.es/area-bulldogs/ |
| **Manel Risco**: veterinario, responsable del Área Felina | https://www.veterinario.es/manel-risco/ · https://www.veterinario.es/area-gatos-felinos/ |
| **Raquel Pérez**: veterinaria, responsable del Área Exóticos | https://www.veterinario.es/raquel-perez/ · https://www.veterinario.es/area-exoticos-consulta-para-mascotas-exoticas/ |
| **«3 veterinarios»** | Tres fichas en https://www.veterinario.es/veterinarios/ y LinkedIn («3 veterinarios pasando consulta»). Es coherente: Enric (Perros y Bulldogs), Manel (Gatos) y Raquel (Exóticos). Lo explica una frase bajo las áreas |
| **Foto del equipo** (portada) | https://www.veterinario.es/wp-content/uploads/2022/12/cropped-Equip-Veterinari-Cornella-2-scaled-1.jpg (cabecera actual de veterinario.es) |
| **Retratos** | https://www.veterinario.es/wp-content/uploads/2015/04/ENRIC_2.jpg · …/2015/04/MANEL_1.jpg · …/2015/04/RAQUEL_3.jpg · …/2015/04/enric2014.jpg (Enric con un bulldog francés) |
| **Financiación «3, 5, 10 o 12 meses, de 60 € a 1.500 €»** | https://www.veterinario.es/financiacion-para-clientes/ («A tres, cinco, diez o doce meses», «Desde 60€ hasta 1.500 €», requisitos DNI/NIE, tarjeta y móvil, «interés fijo») |
| **Google «4,5 · 420 reseñas»** | Ficha de Google Maps (https://www.google.com/maps/search/?api=1&query=Centre+Veterinari+de+Cornell%C3%A0+Marcelino+Men%C3%A9ndez+Pelayo+37). Se muestra en la web con la fecha de consulta: 24/11/2026 |

### Resto de datos visibles

| Dato | Fuente |
|---|---|
| Teléfono 93 474 04 04, WhatsApp 625 140 582, dirección, CP 08940, parking, horario y horario de agosto | https://www.veterinario.es/contacto-y-horarios/ (también en https://www.veterinariocornella.com/contacto-y-horarios/) |
| Email veterinari.cornella@gmail.com | Aviso de privacidad del formulario de https://www.veterinario.es/contacto-y-horarios/ |
| Titular «Como en casa de unos amigos de toda la vida» (frase suya) | https://www.veterinario.es/valores/ |
| Cat Friendly Clinic desde 2013, sala de espera para gatos y visita a domicilio | https://www.veterinario.es/area-gatos-felinos/ |
| Exóticos desde 2007 y especies | https://www.veterinario.es/area-exoticos-consulta-para-mascotas-exoticas/ |
| Área Bulldogs (braquicéfalos, paladar, estenosis nasal…) | https://www.veterinario.es/area-bulldogs/ |
| Lista de servicios y cinta de especialidades | https://www.veterinario.es/servicios-medicos-especializados/ · https://www.veterinario.es/laser-terapeutico/ |
| Lista «Cirugía con todas las garantías» | https://www.veterinario.es/financiacion-para-clientes/ («¿Qué incluye una cirugía hecha con las máximas garantías?») |
| Planes Club Salud | https://www.veterinario.es/salud-para-tu-perro/ · https://www.veterinario.es/salud-para-tu-bulldog/ · https://www.veterinario.es/club-salud-gatos/ |
| Pack Cachorro (hasta los 7 meses) | https://www.veterinario.es/la-llegada-de-un-nuevo-cachorro-de-perro-a-casa/ |
| Club Salud y VIP Virtual no se combinan; VIP Virtual 5 % | https://www.veterinario.es/tarjeta-vip/ |
| Peluquería desde 1990 y qué hace | https://www.veterinario.es/peluqueria/ |
| Tienda y vetselection.es | https://www.veterinario.es/tienda-on-line/ |
| Nombres de las 8 estancias y sus fotos (2015) | https://www.veterinario.es/la-clinica/instalaciones/ (ver la lista de fotos en §3) |
| Catalán y castellano, pago con tarjeta, «siempre con cita previa» | LinkedIn de la empresa · «siempre con cita previa» también en /area-gatos-felinos/ |
| Redes sociales | Pie de veterinario.es y cada perfil |

### Sin fuente directa (marcado o explicado)
- «Muchas pruebas se hacen el mismo día» (servicios): **es una deducción mía**. Se apoya en «bioquímica y hematología en 20 minutos» (/servicios-medicos-especializados/) y «en el mismo día os damos los resultados» (/servicio-profesional-a-veterinarios/). Si Joan prefiere, se cambia por la cifra literal.
- Precios del Club Salud → `[POR VERIFICAR: cuotas vigentes (la única publicada es de 2022)]`.
- Sábados de agosto → `[POR VERIFICAR]`.
- Logo en vector → `[PENDIENTE CLIENTE: logo en vector (la cruz es una interpretación)]`.
- Aviso legal, privacidad y cookies → `[PENDIENTE CLIENTE]`.
- Estado actual del local → `[PENDIENTE CLIENTE: confirmar que el local sigue igual]` (una sola nota, al pie de la galería, como pidió Joan).
- **No se citan reseñas**: Google solo muestra una vista limitada, sin autor ni fecha. Hay un botón «Leer las reseñas en Google».

## 3. Marca, paleta, tipografía y fotos
- **Paleta** sacada de su marca (logo, mostrador y uniformes): crema `#f6f4ec`, piedra `#e8e6dc`, verde botella `#1f3a2e`, verde del logo `#84b448`, verde lima de los uniformes `#b5d334` (solo sobre fondo oscuro) y verde hoja `#456a22` (el verde del logo oscurecido para que los textos pequeños se lean sobre fondo claro, con contraste de 5:1 o más).
- **Tipografía**: Bricolage Grotesque (titulares) y Figtree (texto), las dos con licencia libre OFL. Van incluidas (`src/assets/fonts/`, solo los caracteres latinos, que incluyen à, é, ñ y ç).
- **Fotos**: 14 fotos reales suyas, convertidas a WebP en 640 y 1280 px. Galería: recepción (`…/2015/04/clinica-veterinaria-cornella-sala-espera-recepcio.jpg`), consulta 2 (`…/2015/04/centre-veterinari-cornella-2965.jpg`), quirófano (`-2989`), RX y hospitalización (`-2978`), laboratorio (`-2970`), consulta 1 (`…/veterinario-cornella-consulta-2-134.jpg`), peluquería (`-2937`) y tienda (`-2932`). Peluquería: `…/2015/03/peluquería-bulldogs.jpg`. Ninguna foto de banco ni de IA (no hay marcas `[FOTO IA]`).

## 4. Estructura
1. Cabecera fija: marca, menú (en escritorio) y «Pedir cita» (WhatsApp).
2. **Portada**: titular animado, botones de WhatsApp y teléfono, nota de Google con fecha y foto del equipo. A la derecha (en escritorio), la cruz 3D.
3. **Cuatro áreas**: Perros, Gatos, Bulldogs y Exóticos, con su responsable y su foto. En escritorio la cruz se queda fija y gira hacia cada área; en móvil, tarjetas que se deslizan con el dedo.
4. **Cifras**: 1990 · 3 · 49 h · 4,5.
5. **La clínica por dentro**: 8 estancias.
6. **Servicios**: cinta de especialidades y lista por grupos.
7. **Cirugía con garantías + financiación**.
8. **Club Salud**: tarjetas que se apilan + Pack Cachorro.
9. **Peluquería, tienda y VIP Virtual**.
10. **Opiniones**: 4,5 y 420 reseñas, con enlace a Google.
11. **Contacto**: horario con «hoy» resaltado, agosto, sala de gatos, dirección, parking, email, mapa que carga al pulsar y «Cómo llegar».
12. Pie con redes, pendientes y aviso de muestra privada. En móvil, barra fija con «WhatsApp / Llamar».

## 5. Efectos de React Bits: de dónde salen y qué se cambió
Fuente: https://github.com/DavidHDev/react-bits (versión Tailwind), descargados el 24-11-2026.
⚠ **Licencia**: React Bits es ahora **«MIT + Commons Clause»**, no MIT a secas como dice `docs/herramientas-web.md`. Permite usarlo en webs, también comerciales y de pago; lo que prohíbe es vender o redistribuir los componentes en sí. Usarlo en la web de un cliente está permitido. La licencia va copiada en `src/components/LICENSE-react-bits.md` y el aviso de copyright está en cada archivo.

| Efecto | Origen | Qué se cambió |
|---|---|---|
| **SplitText** (titular) | `TextAnimations/SplitText` (usa GSAP SplitText) | Corte por palabras con máscara; entrada de 1,1 s con curva power4.out y 70 ms entre palabras. **Accesible**: el texto completo va en un `span` solo para lector de pantalla y las piezas animadas llevan `aria-hidden` (GSAP con `aria: 'none'`). Se comprobó que el lector lee «Como en casa de unos amigos de toda la vida» una sola vez. Se quitan los modos hover, clic, bucle y el efecto muelle con el ratón. En la versión ligera no se divide el texto |
| **ScrollStack** (Club Salud) | `Components/ScrollStack` | Usa el scroll de la ventana y **se desactiva su propio scroll suave**, porque Lenis ya lo hace y los dos a la vez se pelean. Tarjetas en blanco y verde botella alternas, altura mínima en vez de fija, apilado más corto en móvil (separación de 14 px y no 26 px). En la versión ligera es una lista normal |
| **CountUp** (cifras) | Idea de `TextAnimations/CountUp` | El original necesita la librería `motion` (unos 35 KB más). **Reescrito con GSAP**: cuenta una vez al entrar en pantalla, con formato español («4,5») y el número final siempre disponible para el lector |
| **ScrollVelocity** (cinta de especialidades) | Idea de `TextAnimations/ScrollVelocity` | También dependía de `motion`. **Reescrito con GSAP** y la velocidad de Lenis: avanza despacio (28 px/s), acelera con el scroll con un tope y cambia de sentido si subes. En la versión ligera, texto quieto en varias líneas |

## 6. Qué se mueve y cómo (GSAP + Lenis)
| Sección | Escritorio (1440) | Móvil (375) | Versión ligera |
|---|---|---|---|
| Portada | SplitText; textos y botones entran escalonados; parallax suave de la foto; la cruz se inclina al bajar | **Sin animación de entrada**: llega ya generada y visible (prerender, §12) | Todo quieto |
| Áreas | Columna de la cruz fija (sticky); ScrollTrigger con scrub gira la cruz 90° por área y una luz lima ilumina el brazo activo; **«Elige un área»**: 4 botones sobre la cruz, clic en un brazo de la cruz o arrastrarla para girarla | Carrusel nativo con el dedo; **«Elige un área»**: 4 botones con una cruz que gira hacia el área tocada y el carrusel pasa a su tarjeta | Botones que saltan al área sin animación |
| Áreas → Cifras | **Transición 3D**: el panel verde crece hasta llenar la pantalla mientras la cámara se acerca a la cruz, que se desvanece; la franja de cifras sigue sin corte | La franja entra inclinada en perspectiva (rotateX 16°) y se endereza con el scroll | Sin transición |
| Cifras | CountUp al entrar | Igual | Números finales |
| Instalaciones | Sección fijada (pin) y desplazamiento horizontal ligado al scroll; **«pasillo» 3D**: cada foto gira en perspectiva (hasta 32°) según su distancia al centro | Carrusel nativo; mismo «pasillo» más suave (18°) al deslizar | Carrusel nativo, fotos de frente |
| Servicios | Cinta que reacciona al scroll y grupos en cascada | Igual | Cinta quieta |
| Cirugía | Las marcas de comprobación aparecen una a una con el scroll (scrub) | Igual | Todas visibles |
| Club Salud | Tarjetas que se apilan (ScrollStack) | Apilado más corto | Lista |
| Lenis | Suaviza la rueda y los saltos del menú (duración 1,1 s) | El dedo mueve la página de forma nativa (sin `syncTouch`) | Desactivado |

**Versión ligera** (`src/motion.js`): se activa con movimiento reducido, ahorro de datos o conexión 2G. También se puede forzar con `?ligera` en la URL. Quita el 3D, las secciones fijas, Lenis y todas las animaciones.

## 7. Cruz 3D (Three.js / React Three Fiber)
- `src/components/Cross3D.jsx` (revisado el 29-11-2026, aprendizaje 013): **un solo volumen** en forma de cruz con todas las esquinas redondeadas (también las interiores) y bisel suave de 14 segmentos, normales suavizadas (sin facetas) y **sin rayas**.
- **Acabado elegido por Joan: B · Satinado** — verde `#5d8a2f` (el tono lateral del logo) con capa satinada (clearcoat) y un brillo lima muy suave; luz de estudio generada en el navegador (RoomEnvironment, sin imágenes externas) y tono neutro (NeutralToneMapping) para no lavar el verde. La propuesta A (cerámica mate, `#84b448`) queda en `qa/propuestas-cruz-3d.webp`.
- El brazo del área activa apunta al texto y lo ilumina una luz lima. Se puede pulsar un brazo (va a esa área) o arrastrar la cruz (vuelve sola al soltar).
- ⚠ **Es una interpretación del logo**, hecha a partir de un JPG de 500 × 80 px (https://www.veterinario.es/wp-content/uploads/2015/03/cabecera-mailing.jpg). El logo real tiene rayas claras: la cabecera las conserva; la cruz protagonista no, por indicación de Joan (aprendizaje 013). Las siluetas de perro y gato del logo **no** se han reproducido.
- **Carga aparte**: archivo separado (`dist/assets/Cross3D-*.js`, 236 KB comprimido) que solo se pide en escritorio, sin versión ligera y con WebGL, y después del primer pintado. **Comprobado**: a 375 px y con movimiento reducido no se descarga (`qa/resultado.json`, `descarga_3D: false`).
- En móvil, en la versión ligera y mientras llega el 3D se ve `CruzSuave` (SVG, `src/components/Cruz.jsx`): misma silueta y mismos verdes satinados, sin rayas.

## 8. Revisión real (qa/)
Script: `python3 qa/revisar.py` (con `npm run preview` en marcha). Chrome real del Mac con Playwright.

| Comprobación (29-11-2026) | 375 movimiento | 375 reducido | 1440 movimiento | 1440 reducido |
|---|---|---|---|---|
| Errores de consola | 0 | 0 | 0 | 0 |
| Desbordes horizontales (12 puntos del scroll) | 0 | 0 | 0 | 0 |
| ¿Descarga el 3D? | No ✔ | No ✔ | Sí ✔ | No ✔ |
| KB transferidos (sin caché) | 474 | 474 | 767 | 509 |

- **Copia de un solo archivo** (`dist-un-archivo/index.html`) abierta con doble clic (`file://`): 0 errores a 375 y 1440, titular correcto, y en escritorio carga el 3D. Capturas: `qa/un-archivo-375.webp` y `qa/un-archivo-1440.webp`.
- **Accesibilidad (axe-core 4, WCAG 2 A/AA + buenas prácticas)**: **0 fallos** a 375 (reducido), 1440 (reducido) y 1440 (con movimiento). En la primera pasada había 3 y se corrigieron: un verde pequeño sobre gris piedra (se oscureció el verde hoja), dos carruseles que no se podían recorrer con el teclado (ahora reciben el foco) y la lista de cirugía, que empezaba con el texto medio transparente (ahora solo se animan las marcas).
- **Teclado**: «Saltar al contenido» → marca → menú (5) → «Pedir cita» → botones de la portada. El foco se ve con un contorno verde.
- **Lighthouse móvil** (mediana de 3 pasadas, servidor local): ver la tabla antes/después en §12. Tras la revisión: rendimiento **98**, LCP **2,18 s**, accesibilidad 100, buenas prácticas 100, SEO 58 (**bajo a propósito** por el `noindex` de la muestra privada).
- **Capturas**: `qa/375-movimiento-completa.jpg`, `qa/375-reducido-completa.jpg`, `qa/1440-movimiento-completa.webp`, `qa/1440-reducido-completa.webp` y la secuencia del recorrido en 10 fotogramas, `qa/recorrido-*.webp`.
- **Vídeos del scroll**: `qa/video-375-movimiento.webm`, `qa/video-375-reducido.webm`, `qa/video-1440-movimiento.webm` y `qa/video-1440-reducido.webm`. Playwright graba a unos 25 fps, no a 60. Sirven para ver el recorrido, no para medir curvas.
- **Interactividad** (Playwright, 29-11): botón «Bulldogs» → la página va al área 3 y la cruz marca «3/4 · Bulldogs»; clic en el brazo de arriba de la cruz → «4/4 · Exóticos»; arrastre → la cruz gira y vuelve; en móvil, tocar «Exóticos» → el carrusel pasa a su tarjeta y el botón queda marcado (`aria-pressed`). 0 errores.
- Nota: el 3D se probó en el Chrome del Mac. No se ha probado en un móvil físico.

## 9. Ajustes de Joan al aprobar el concepto: cómo se aplicaron
| Ajuste | Resultado |
|---|---|
| Área de Perros sin responsable → `[POR VERIFICAR]` | **La web sí lo nombra**: /area-perros-razas-caninas/ dice «Responsable de área: Enric Ferrer». Se pone su nombre con esa fuente. La cifra de veterinarios (3) es coherente y se explica bajo las áreas |
| Fuentes (URL) de 1990, 49 h, equipo, financiación y Google | §2 |
| Dos salidas | `dist/` (3D aparte) y `dist-un-archivo/index.html`. Aprendizaje 004 |
| Schema VeterinaryCare sin aggregateRating | En `index.html`, con dirección, CP, horario verificado, idiomas y redes |
| SplitText legible entero con lector de pantalla | Comprobado con el árbol de accesibilidad de Chrome: heading «Como en casa de unos amigos de toda la vida» |
| Cruz 3D sencilla y fiel a los verdes, anotada como interpretación | §7 y nota en el pie |
| Fotos de 2015 como reales con una sola nota al pie de la galería | Hecho |

## 10. Peso
| | Tamaño (comprimido gzip) |
|---|---|
| HTML con la página ya generada (prerender) | 80 KB |
| JS principal (React, GSAP, ScrollTrigger, SplitText, Lenis, web) | 412 KB (136 KB) |
| JS de la cruz 3D (solo escritorio) | 902 KB (236 KB) |
| CSS | 35 KB (7 KB) |
| Fuentes (2 woff2) | 61 KB |
| Fotos que carga el móvil (640 px) | unos 250 KB, en diferido según se baja |
| `dist-un-archivo/index.html` | 2,5 MB (todo incluido, también el 3D y las fotos de 1280 px; sin prerender) |

## 11. Archivos
```
v2-react-gsap/
├── ANALISIS.md               análisis del negocio con fuentes (paso 1)
├── INFORME.md                este informe
├── index.html                metadatos, noindex, Schema.org, aviso de portada en escritorio
├── prerender.mjs             mete la página ya generada en dist/index.html (aprendizaje 014)
├── src/
│   ├── data.js               TODOS los textos y datos, con su fuente en comentarios
│   ├── entry-prerender.jsx   genera el HTML de la página en el build
│   ├── motion.js             Lenis + ScrollTrigger + detección de versión ligera + estado de la cruz
│   ├── fotos.js              fotos reales (src/assets/fotos)
│   ├── components/           SplitText, ScrollStack (React Bits adaptados), CountUp, ScrollVelocity,
│   │                         Cross3D (3D), Cruz (logo, CruzSuave), ui (botones, iconos, marcas pendientes)
│   └── sections/             PortadaAreas, Clinica, Cuidado
├── dist/                     salida web normal
├── dist-un-archivo/          salida de un solo archivo (doble clic)
└── qa/                       revisar.py, capturas, vídeos, resultado.json, propuestas-cruz-3d.webp
```

## 12. Revisión del 29-11-2026 (sobre la misma v2)

### Cruz 3D premium (aprendizaje 013)
Dos propuestas en captura (`qa/propuestas-cruz-3d.webp`): **A · Cerámica mate** y **B · Satinado**. Joan eligió **B**. Detalle en §7.

### Portada rápida en móvil (aprendizaje 014)
Cómo se hizo:
1. **Prerender**: `npm run build` genera además el HTML de toda la página (`src/entry-prerender.jsx` + `prerender.mjs`) y lo mete en `dist/index.html`. La foto del equipo ya está en el HTML, con prioridad alta y precargada.
2. **React arranca después de pintar lo principal**: el script de la app ya no se pide desde el `<head>`. Un script pequeño espera a que el navegador confirme que ha pintado la foto de la portada (entrada LCP de esa imagen; en Safari/Firefox, al evento `load`; como seguridad, a los 3 s) y entonces carga React, que monta encima el mismo contenido.
3. En móvil la portada no se esconde para animarla. En escritorio el texto se oculta un instante (clase `intro`) para que la animación de entrada no parpadee.
4. El 3D se sigue cargando aparte y solo en escritorio.

**Por qué hizo falta el paso 2**: solo con el prerender el LCP bajó de 3,15 s a 3,11 s. Lighthouse veía que la foto se pintaba cuando React ya había vuelto a montar la página, y sumaba la descarga y ejecución del JavaScript (medido en Chrome: script pedido a los 35 ms, primer pintado a los 168 ms). Ver aprendizaje 015.

**Lighthouse móvil, mediana de 3 pasadas, mismo Mac y servidor local** (`npx lighthouse@12.8.2 --form-factor=mobile`):

| | Antes (24-11, medido de nuevo el 29-11) | Solo prerender | **Después (versión final)** |
|---|---|---|---|
| LCP (lo principal visible) | 3,15 s | 3,11 s | **2,18 s** ✔ (< 2,5 s) |
| FCP (primer contenido) | 2,1 s | 2,1 s | **1,5 s** |
| Speed Index | 2,1 s | 2,1 s | 1,5 s |
| TBT (bloqueo) | 6 ms | 0 ms | 0 ms |
| CLS (saltos de diseño) | 0,002 | 0 | 0 |
| Rendimiento | 92 | 92 | **98** |
| Accesibilidad / Buenas prácticas | 100 / 100 | 100 / 100 | 100 / 100 |
| Transferido | 457 KB | 469 KB | 471 KB |

Las tres pasadas de la versión final dieron 2,18 s las tres. La versión intermedia con el aviso de LCP (antes de añadir los botones de área y las transiciones) llegó a 2,03 s.

### Sin pantallas casi vacías en las áreas (escritorio)
Antes, cada área ocupaba un 78 % de la pantalla, había un colchón del 30 % al final y el texto entraba desde opacidad 0 al llegar al 70 % de la pantalla: una pantalla mostraba solo el título del área abajo del todo. Ahora cada área ocupa el 58 %, el texto se mueve (sin opacidad, aprendizaje 010) y entra antes. Medido a 1440 px en 7 pantallas seguidas: en todas se ve al menos un área completa con su veterinario.

### Nivel de experiencia exigido: comprobación
| Mínimo | Antes del 29-11 | Ahora |
|---|---|---|
| Transiciones 3D entre secciones | ✗ Solo fundidos y desplazamientos | ✔ Áreas → Cifras: panel que crece + cámara que se acerca a la cruz (escritorio); franja en perspectiva (móvil). Instalaciones: «pasillo» 3D (escritorio y móvil) |
| Elementos 3D y 2D combinados | ✔ | ✔ Cruz 3D satinada + titular SplitText, cinta, parallax, SVG |
| Interactividad además del scroll, con versión táctil | A medias (la cruz seguía al ratón) | ✔ «Elige un área»: botones, clic en un brazo de la cruz y arrastre (escritorio); botones con cruz que gira y carrusel (móvil, táctil) |

Todo con datos reales (las 4 áreas y las 8 fotos de la clínica). No se ha añadido ningún dato nuevo.

### Ver la muestra en el móvil
No se ha publicado como artefacto de Claude: la página lleva el nombre, la marca y los contactos reales de la clínica y funcionaría como su web auténtica, y eso no se publica en una dirección web aunque sea privada (aprendizaje 016). Para revisarla en el móvil: capturas y vídeos a 375 px de `qa/` y la copia `dist-un-archivo/index.html`.

## 13. Para que la próxima sea mejor
1. **Prerender y arranque de React después del LCP desde el primer día**, no como arreglo: el prerender solo no basta (aprendizaje 015).
2. **Medir los huecos de cada pantalla en la revisión automática**: además de errores y desbordes, el porcentaje de la pantalla con contenido. Así una pantalla casi vacía salta sola (aprendizaje 019).
3. **Diseñar en el concepto las transiciones 3D y la interactividad**, sección a sección, y no añadirlas al final (aprendizaje 020).
4. **Probar en un móvil físico** antes de entregar: el 3D, el táctil y la velocidad solo se han probado emulados (aprendizaje 021).
5. **Revisión en el móvil con capturas y vídeos a 375 px**, ya que las muestras con marca real no se publican como artefacto (aprendizaje 016).

