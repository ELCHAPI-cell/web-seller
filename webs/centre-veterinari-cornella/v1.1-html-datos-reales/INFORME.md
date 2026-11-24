# INFORME — Muestra web · Centre Veterinari de Cornellà

> **Ubicación:** `webs/centre-veterinari-cornella/v1.1-html-datos-reales/`. No es la v2 (React + GSAP, en el Mac): es la v1 rehecha con los datos y fotos reales. La tabla de datos del punto 2 sirve de base para la v2.

Versión 2 · 24-11-2026 · Muestra **privada** (`noindex, nofollow` + aviso visible). No publicada en ningún dominio.
Abrir: doble clic en `index.html` (funciona sin servidor).

## 1. Fase 1: datos de la web del cliente
- **v1:** la red del entorno en la nube bloqueaba `veterinario.es` y `veterinariocornella.com`. Se trabajó con los datos del encargo.
- **v2:** con permiso de Joan se añadieron los dos dominios a la red del entorno. Leídas el 24-11-2026: portada, Contacto y Horarios (en los dos dominios), Club Salud perros y gatos, Equipo, Instalaciones, Cachorros y los dos artículos del blog.
- Algunas páginas (Peluquería, Servicios especializados, Exóticos, Tienda online) devolvieron error 503 del servidor del cliente. No se reintentó con insistencia.
- Ficha de Google Maps: no consultable desde aquí. Se usan los datos del 23-11-2026 del encargo.

## 2. Tabla de datos

| Dato | Valor usado | Fuente | Estado |
|---|---|---|---|
| Nombre / lema | Centre Veterinari de Cornellà · "Medicina y cirugía para tu mascota" | logo de veterinario.es | VERIFICADO |
| Abierto desde | 1990 | veterinario.es (portada) | VERIFICADO |
| Antigüedad | "Más de 35 años" | 2026 − 1990 = 36; mes de apertura desconocido | VERIFICADO como "más de 35" |
| Equipo | 3 veterinarios, 3 auxiliares, 1 profesional de peluquería | veterinario.es (portada) | VERIFICADO |
| Historia | "De una consulta con un microscopio, un fonendoscopio y un veterinario…" | veterinario.es (portada) | VERIFICADO |
| Horas | 49 h/semana | veterinario.es; cuadra con el horario (5×9 h + 4 h) | VERIFICADO |
| Horario | L–V 9:00–14:00 y 17:00–21:00 · S 10:00–14:00 | veterinario.es/contacto-y-horarios | VERIFICADO |
| Horario de agosto | L–V 10:00–14:00 y 17:00–21:00 | ídem | VERIFICADO (sábados de agosto: POR VERIFICAR) |
| Domingos y festivos | No publicados | — | Se infiere cerrado en domingo (solo publican L–S); festivos POR VERIFICAR |
| Cita previa | Siempre con cita previa | ídem | VERIFICADO |
| Teléfono | 934 740 404 | veterinario.es | VERIFICADO |
| WhatsApp | 625 140 582 (`wa.me/34625140582`) | veterinario.es (contacto y enlaces de WhatsApp) | VERIFICADO |
| Email | veterinari.cornella@gmail.com | veterinario.es (política de privacidad) | VERIFICADO |
| Dirección | C/ Marcelino Menéndez y Pelayo, 37, local 5 · 08940 Cornellà de Llobregat | veterinario.es + Google Maps | VERIFICADO |
| Párking para clientes | Sí | veterinario.es/contacto-y-horarios | VERIFICADO |
| Instalaciones | Recepción y sala de espera, tienda, consulta 1 y 2, quirófano, RX y hospitalización, laboratorio, peluquería | veterinario.es/la-clinica/instalaciones | VERIFICADO (fotos de 2015) |
| Urgencias | Sin 24 h: "si la clínica está cerrada deben acudir a un hospital de urgencias veterinarias" | veterinario.es (portada) | VERIFICADO |
| Club Salud perros | Basic y Plus (contenidos literales en la web), presupuesto personalizado | veterinario.es/club-salud/salud-para-tu-perro | VERIFICADO |
| Club Salud gatos | Contenido + pluses; cuota 15,20 €/mes **(2022)** | veterinario.es/club-salud-gatos | Contenido VERIFICADO · cuota vigente POR VERIFICAR |
| Cita informativa gratuita | Sí | ídem | VERIFICADO |
| Tienda | Alimentación, accesorios, antiparasitarios; 10 % con tarifa VIP (Club Salud gatos) | ídem | VERIFICADO |
| Pack Cachorro | "Pack de servicios y productos para cachorros con todo lo necesario en salud y prevención hasta los 7 meses" | veterinario.es | VERIFICADO (contenido exacto y precio: PENDIENTE CLIENTE) |
| Servicios (lista) | Los del encargo + hospitalización | encargo + instalaciones | VERIFICADO |
| Especies | Perros, gatos, exóticos | veterinario.es | VERIFICADO |
| Zona | Sant Boi, Sant Joan Despí, El Prat, L'Hospitalet, Esplugues | veterinario.es (artículo del cachorro) | VERIFICADO |
| Blog | "La Prevención de la Leishmaniosis" · "La llegada de un nuevo cachorro de perro a casa" (URLs reales) | veterinario.es | VERIFICADO |
| Newsletter | Por especie; página de alta `/conocenos-mejor/boletin-informativo/` | veterinario.es | VERIFICADO |
| Segundo dominio | veterinariocornella.com: mismo teléfono, WhatsApp, dirección y horario | las dos webs | VERIFICADO (mismo negocio) |
| Valoración Google | 4,5 ★ · 420 reseñas · consultado 23-11-2026 | Google Maps (encargo) | VERIFICADO con fecha |
| Logo | JPG 500×80 de su web | veterinario.es | VERIFICADO (falta versión en alta) |
| Colores | Verde oscuro #2e3e34 y verde hoja #72a03c | medidos en su logo | MEDIDO |
| Coordenadas (geo) | — | — | DESCONOCIDO (no se ponen en Schema) |
| Nombres del equipo | Aparecen fotos con nombre en "Equipo" (2015) | veterinario.es | **No usados**: no se sabe si siguen ni su cargo |
| Otros servicios vistos | Vídeo-consulta (2020), test de ADN canino, exportación de mascotas (CEXGAN), láser terapéutico | sus webs | **No usados**: no se sabe si siguen activos → preguntar |

## 3. Pendientes (buscar `[POR VERIFICAR` / `[PENDIENTE CLIENTE` / `[Reseñas`)

**POR VERIFICAR**
1. Fotos de instalaciones y recepción: son de 2015. Confirmar que el local sigue igual.
2. Cuota vigente del Club Salud gatos (su web dice 15,20 €/mes en 2022).
3. Horario de los sábados de agosto y festivos.

**PENDIENTE CLIENTE**
4. Logo en SVG o en alta resolución.
5. Pack Cachorro: qué incluye exactamente y precio.
6. Tipos de cirugía que quiere destacar.
7. Servicios de peluquería que quiere destacar.
8. Aviso legal, privacidad y cookies de la web nueva.
9. ¿Siguen activos la vídeo-consulta, el test de ADN, la exportación de mascotas y el láser? Si es que sí, se añaden.

**Reseñas**
10. `[Reseñas reales de Google — conectar]`: citas literales con autor y fecha.

**Resueltos en la v2:** WhatsApp, email, código postal, horario, urgencias, URLs y títulos del blog, enlace de la newsletter, dominio veterinariocornella.com, contenido del Club Salud.

**Imágenes IA:** ninguna. Todas las fotos son del cliente (su web), solo para esta muestra privada.

## 4. Decisiones tomadas
- **Paleta del logo y las fotos** (antes era terracota provisional): verde oscuro del logo y del mostrador (`#263a30`), verde hoja del logo (`#72a03c`, y `#4a7426` para texto y botones, por contraste AA), lima de los uniformes (`#c5dc6e`) para acentos sobre fondo oscuro, y crema de fondo. El mostaza solo se usa en el Pack Cachorro, para separarlo visualmente.
- **Cabecera blanca:** su logo es un JPG con fondo blanco. Hasta tener el SVG, la cabecera blanca evita que se vea un recuadro.
- **Hero con foto real** de su recepción (el rótulo "Centre Veterinari de Cornellà" en el mostrador) dentro de un arco, que es la metáfora de "como en casa". Debajo, un indicador en vivo "Abierto ahora · hasta las 21:00", calculado con su horario real en hora de Madrid (agosto incluido).
- **Nueva sección "La clínica por dentro":** seis fotos de sus instalaciones. Es la prueba visual de "medios de clínica completa". En escritorio, la galería avanza en horizontal mientras bajas; en móvil se desliza con el dedo.
- **Club Salud con contenido real:** interruptor Basic/Plus en perros que muestra lo que añade el Plus, tarjeta de gatos y Pack Cachorro. CTA: "Pedir cita informativa gratuita", que es lo que ofrecen.
- **Schema.org sin `aggregateRating`** (regla 3 del proyecto). Ahora sí lleva horario, email, CP, `sameAs` y párking. El horario de agosto no se marca en Schema porque complicaría el marcado; está visible en la página.
- **Mapa bajo demanda**, igual que en la v1.
- **Sin GSAP ni frameworks:** CSS + 9 KB de JS propio.

## 5. Qué se mueve y cómo
- Hero: el titular sube línea a línea, la foto se descubre de abajo arriba dentro del arco, luego aparecen las etiquetas y el indicador de "abierto" (con un pulso verde si está abierto).
- Equipo: las 7 bolitas (veterinarios, auxiliares, peluquería) aparecen una a una bajo la foto; el "49 h" cuenta.
- Clínica por dentro (escritorio): la sección se queda fija y las fotos se desplazan en horizontal con el scroll. Móvil: deslizamiento con "snap" (cada foto encaja en su sitio).
- Servicios: pestañas con flechas de teclado; los servicios entran en cascada.
- Club Salud: interruptor Basic/Plus con píldora animada; las dos ventajas del Plus aparecen marcadas en lima.
- Etapas de vida: una línea verde avanza con el scroll y enciende cachorro → adulto → senior.
- Horario: la fila de hoy se resalta con la etiqueta "Hoy".
- Móvil: barra fija Llamar / WhatsApp tras el hero, que se esconde al llegar a Contacto.
- **Versión ligera:** con `prefers-reduced-motion` o ahorro de datos no hay animaciones, la galería pasa a una cuadrícula y todo es visible.

## 6. Control de calidad (v2)

| Comprobación | Resultado |
|---|---|
| Cada dato visible tiene fuente (tabla del punto 2) | OK |
| Capturas 375 / 768 / 1440, con y sin movimiento reducido | OK — `qa/`, revisadas |
| Capturas de escritorio por sección (portada, galería al inicio y al final, Club Salud en Plus, horario…) | OK — `qa/escritorio-*.png` |
| Desbordes horizontales de página | OK — ninguno (la galería se desliza dentro de su propia caja) |
| Errores de consola | OK — 0 en los 6 casos |
| `tel:` / WhatsApp / mapa / anclas | OK — `tel:+34934740404`; `wa.me/34625140582` (3 botones + Pack Cachorro con mensaje); el botón del mapa inserta el iframe; todas las anclas existen |
| Schema.org | OK — JSON válido, coherente con lo visible |
| Un H1, jerarquía H2/H3, `lang="es"`, OG, alt en todas las imágenes | OK |
| Accesibilidad (axe-core WCAG 2 A/AA + buenas prácticas) | OK — 0 fallos en 375, 768 y 1440 (se corrigió el contraste de las tarjetas de contacto) |
| Teclado | OK — saltar al contenido, foco visible, pestañas y Basic/Plus con flechas, menú con Escape, galería enfocable |
| Peso | Imágenes WebP en 2–3 tamaños (`srcset`), `loading="lazy"` salvo la del hero (precargada). Inicial en móvil: ~30 KB de HTML+CSS+JS comprimidos + 104 KB de fuentes + 16 KB de la foto del hero |
| PageSpeed | **No medido** (Lighthouse no se pudo ejecutar en este entorno). Estimación: >90 en móvil. Medir en pagespeed.web.dev al subirla a un servidor |

## 7. Guion para presentarla (solo hechos)
> "Vuestra web actual no se adapta bien al móvil, tiene poca jerarquía y mezcla los artículos del blog en la portada. En esta propuesta, quien entra desde el móvil ve primero dos botones, llamar al 934 740 404 o escribir al WhatsApp 625 140 582, y si estáis abiertos en ese momento. Vuestros puntos fuertes salen con datos y fotos reales: desde 1990, 3 veterinarios, 49 horas a la semana, quirófano, rayos X, laboratorio y hospitalización, y vuestra nota de 4,5 en Google con 420 reseñas. El Club Salud, que hoy está repartido en varias páginas, queda explicado en una sola sección con su cita informativa gratuita, y el blog pasa a una sección de consejos propia."

## 8. Archivos
```
muestra-centre-veterinari-cornella/
├── index.html
├── INFORME.md
├── assets/css/styles.css · fonts.css
├── assets/js/main.js
├── assets/fonts/   (woff2 + licencias OFL)
├── assets/img/     (fotos y logo del cliente en WebP, favicon, og.png)
└── qa/             (capturas y vídeos)
```
