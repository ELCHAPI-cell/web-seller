# INFORME — Muestra web · Centre Veterinari de Cornellà

Fecha: 24-11-2026 · Muestra **privada** (`noindex, nofollow` + aviso visible). No publicada en ningún dominio.
Abrir: doble clic en `index.html` (funciona sin servidor).

## 1. Fase 1: intento de completar datos
- `https://www.veterinario.es/` y `https://veterinariocornella.com/`: **no accesibles** desde este entorno (la red de la sesión bloquea esos dominios). No se forzó nada.
- Ficha de Google Maps: no consultable desde aquí. Se usan solo los datos del 23-11-2026 que venían en el encargo.
- Bancos de fotos (Unsplash, Pexels, Wikimedia): también bloqueados.
- **Consecuencia:** no hay logo, colores, fotos, horario, WhatsApp ni email reales. Todo eso queda marcado en amarillo.

## 2. Tabla de datos

| Dato | Valor usado | Fuente | Estado |
|---|---|---|---|
| Nombre | Centre Veterinari de Cornellà | veterinario.es (encargo) | VERIFICADO |
| Abierto desde | 1990 | veterinario.es | VERIFICADO |
| Antigüedad | "Más de 35 años" | cálculo: 2026 − 1990 = 36; no se sabe el mes de apertura | VERIFICADO como "más de 35"; "36 años" = POR VERIFICAR (mes de apertura) |
| Equipo | 3 veterinarios, 3 auxiliares, 1 profesional de peluquería | veterinario.es | VERIFICADO |
| Horas | 49 h/semana | veterinario.es | VERIFICADO |
| Horario por días | — | — | DESCONOCIDO → `[POR VERIFICAR]` |
| Especies | Perros, gatos, exóticos | veterinario.es | VERIFICADO |
| Peluquería y tienda | Sí | veterinario.es | VERIFICADO |
| Teléfono | 934 740 404 (`tel:+34934740404`) | veterinario.es | VERIFICADO |
| Cita por WhatsApp | Sí, existe | veterinario.es | VERIFICADO |
| Número de WhatsApp | — | — | DESCONOCIDO → `[POR VERIFICAR]` |
| Email | — | — | DESCONOCIDO → `[PENDIENTE CLIENTE]` |
| Club Salud | "Planes de Prevención Avanzada (Club Salud)" | veterinario.es | VERIFICADO (contenido y precio: PENDIENTE CLIENTE) |
| Pack Cachorro | Salud y prevención hasta los 7 meses | veterinario.es | VERIFICADO (contenido y precio: PENDIENTE CLIENTE) |
| Servicios (lista completa) | Ver sección Servicios | veterinario.es | VERIFICADO |
| Tono | Cercano, "como en casa" | veterinario.es | VERIFICADO |
| Zona | Sant Boi, Sant Joan Despí, El Prat, L'Hospitalet, Esplugues | veterinario.es | VERIFICADO |
| Blog | Artículos sobre leishmaniosis y llegada de un cachorro | veterinario.es | VERIFICADO (títulos exactos y URLs: POR VERIFICAR) |
| Newsletter | Por especie: bulldogs, caninos, felinos, exóticos | veterinario.es | VERIFICADO (enlace de alta: PENDIENTE CLIENTE) |
| Dirección | Carrer de Marcelino Menéndez Pelayo, 37, Cornellà de Llobregat | Google Maps 23-11-2026 | VERIFICADO (Maps) |
| Código postal | — | — | DESCONOCIDO → `[POR VERIFICAR]` |
| Coordenadas (geo) | — | — | DESCONOCIDO (no se ponen en Schema) |
| Valoración Google | 4,5 ★ · 420 reseñas · consultado 23-11-2026 | Google Maps | VERIFICADO (con fecha) |
| Segundo dominio | veterinariocornella.com | ficha de Maps | POR VERIFICAR (no usado en la web) |
| Urgencias 24 h | — | — | DESCONOCIDO → `[PENDIENTE CLIENTE]` |
| Nombres del equipo, precios, premios | — | — | No aparecen en la web (no se inventan) |

## 3. Lista de pendientes (buscar `[POR VERIFICAR` / `[PENDIENTE CLIENTE` / `[Reseñas`)

**POR VERIFICAR**
1. Número de WhatsApp → se cambia en **una sola línea**: `assets/js/main.js`, `var WHATSAPP = ""` (ej. `"34600000000"`). Además quitar las 2 marcas amarillas del HTML (hero y tarjeta de contacto).
2. Horario de lunes a domingo.
3. Código postal.
4. Título exacto y URL de los 2 artículos del blog (ahora enlazan a la portada de veterinario.es).
5. Si "36 años" es correcto (mes de apertura en 1990).
6. Dominio veterinariocornella.com (¿cuál es el principal?).

**PENDIENTE CLIENTE**
7. Logo oficial (el símbolo de la casa con huella es provisional).
8. Fotos reales del centro, equipo y pacientes (con permiso).
9. Qué incluye y precio del Club Salud.
10. Qué incluye y precio del Pack Cachorro.
11. Tipos de cirugía a destacar.
12. Servicios de peluquería y productos de la tienda.
13. ¿Urgencias? ¿En qué horario?
14. Email.
15. Enlace o formulario de alta en la newsletter.
16. Aviso legal, privacidad y cookies.

**Reseñas**
17. `[Reseñas reales de Google — conectar]`: citas literales con autor y fecha tal como aparecen en Google.

**Imágenes IA:** ninguna. No hay ninguna marca `[FOTO IA]` porque no se usó IA: todo son ilustraciones vectoriales propias, que no simulan el local, el equipo ni los pacientes.

## 4. Decisiones tomadas (sin preguntar, como se pidió)
- **Sin fotos:** no había fuentes accesibles. En vez de fotos genéricas, ilustraciones propias en SVG (perro y gato en un arco de puerta, la metáfora de "como en casa"). Pesan casi nada y no engañan. Las fotos reales son el primer pendiente.
- **Paleta cálida** (no se pudo leer el logo): crema `#f5ede1`, terracota `#b4472d`, verde bosque `#203d36`, mostaza `#e9b44c`, salvia `#8faf94`. Nada de azul hospital.
- **Tipografía:** Fraunces (titulares, cercana y con carácter) + Figtree (texto, muy legible). Licencia libre (OFL), incluidas en `assets/fonts/`.
- **Schema.org sin `aggregateRating`.** El encargo lo pedía, pero la regla 3 del proyecto (CLAUDE.md) lo prohíbe y Google no admite marcar en tu propia ficha reseñas que vienen de su plataforma (es "autoservicio" y puede ser penalizado). La nota sí se muestra visible con fecha. Si Joan quiere añadirlo igualmente, son 5 líneas.
- **Sin `openingHours`, `geo` ni `postalCode`** en el Schema: no están verificados.
- **Mapa bajo demanda:** se ve un mapa ilustrado con botón "Cargar mapa interactivo" que inserta el iframe de Google Maps. Así la página carga más rápida y Google no pone cookies hasta que el visitante lo pide (importante en la UE). Además hay enlaces directos a "Cómo llegar" y a la ficha.
- **Sin "Cómo llegar" en transporte público:** no hay datos de líneas de bus/metro verificados.
- **Fuentes incrustadas** en `assets/css/fonts.css` para que funcione con doble clic (Chrome bloquea fuentes locales en `file://`). Se cargan sin bloquear el primer pintado.
- **Sin frameworks ni GSAP:** todo el movimiento es CSS + 7 KB de JS propio. Para esta web no hacía falta más.
- **Carpeta** en la raíz del repo (`/muestra-centre-veterinari-cornella/`), como pidió el encargo (no en `webs/`).

## 5. Qué se mueve y cómo
- Hero: el titular sube línea a línea; perro y gato entran desde abajo; parpadean y el perro mueve las orejas de vez en cuando. Banda inclinada con los servicios desplazándose.
- "Por qué elegirnos": las bolitas del equipo aparecen una a una (verde = veterinarios, salvia = auxiliares, mostaza = peluquería); el "49 h" cuenta.
- Servicios: pestañas (en móvil, botones en dos filas; en escritorio, columna lateral) y los servicios entran en cascada. Funcionan con flechas del teclado.
- Club Salud / Pack Cachorro: en escritorio se inclinan y brillan ligeramente siguiendo el ratón.
- Etapas de vida: una línea terracota avanza con el scroll y va encendiendo cachorro → adulto → senior. Cada enlace abre la pestaña de servicios correspondiente.
- Reseñas: el 4,5 cuenta y las estrellas se rellenan al 90 %.
- Móvil: barra fija "Llamar / WhatsApp" que aparece al pasar el hero y se esconde al llegar a Contacto.
- **Versión ligera:** con `prefers-reduced-motion` o en conexiones lentas/ahorro de datos (`saveData`, 2G) no hay animaciones: todo aparece directamente.

## 6. Control de calidad

| Comprobación | Resultado |
|---|---|
| Cada dato visible coincide con el punto 2 del encargo | OK — relectura hecha; se suavizaron 7 frases mías que añadían matices no verificados (p. ej. "cirugía para exóticos", "todo lo necesario", "revisiones de crecimiento", "una profesional") |
| Capturas 375 / 768 / 1440, con y sin movimiento reducido | OK — 6 capturas en `qa/`, revisadas |
| Desbordes horizontales | OK — ninguno en los 3 anchos |
| Errores de consola | OK — 0 (abriendo con doble clic) |
| `tel:` | OK — `tel:+34934740404` en las 6 llamadas |
| WhatsApp | Pendiente de número: hoy los botones llevan a Contacto. Con el número, abren `wa.me` con mensaje "Hola, quería pedir cita…" |
| Mapa | OK — el botón inserta el iframe de Google Maps (dentro de este entorno no carga por la red; en un navegador normal sí) |
| Anclas | OK — todas apuntan a secciones que existen |
| Schema.org | OK — JSON válido, tipo `VeterinaryCare`, coherente con lo visible |
| Un solo H1, H2/H3 en orden, `lang="es"`, Open Graph | OK |
| Accesibilidad (axe-core, WCAG 2 A/AA + buenas prácticas) | OK — 0 fallos en 375, 768 y 1440 (se corrigieron 4 de contraste, 1 botón sin nombre y 2 de regiones) |
| Teclado | OK — enlace "Saltar al contenido", foco visible terracota, pestañas con flechas, menú cierra con Escape |
| Peso | HTML 8 KB + CSS 6 KB + JS 3 KB (comprimidos) + fuentes 104 KB. Sin imágenes en la carga inicial |
| PageSpeed / Lighthouse | **No medido**: no se pudo ejecutar Lighthouse en este entorno. Estimación (no medición): debería superar 90 en móvil por el peso y la ausencia de imágenes y librerías. Medir en pagespeed.web.dev cuando esté en un servidor |

Nota: en las capturas de página completa de 375/768 puede verse la barra fija de móvil sobre el hero; es un efecto de cómo Playwright estira la ventana para la captura. En el navegador real está escondida arriba del todo (comprobado).

### Capturas y vídeos (`qa/`)
- `375-movimiento.png` · `375-reducido.png`
- `768-movimiento.png` · `768-reducido.png`
- `1440-movimiento.png` · `1440-reducido.png`
- `video-375.webm` · `video-1440.webm` (scroll completo con animaciones)

## 7. Guion para presentarla (solo hechos)
> "Vuestra web actual no se adapta bien al móvil, tiene poca jerarquía y mezcla los artículos del blog en la portada. En esta propuesta, lo primero que ve quien entra desde el móvil son dos botones: llamar al 934 740 404 o pedir cita por WhatsApp, y la barra de cita le acompaña mientras baja. Vuestros puntos fuertes salen con datos reales: abiertos desde 1990, 3 veterinarios, 49 horas a la semana, perros, gatos y exóticos, y vuestra nota de 4,5 en Google con 420 reseñas. Los servicios, el Club Salud y el Pack Cachorro quedan ordenados en un sitio cada uno, y el blog pasa a una sección de consejos propia."

## 8. Archivos
```
muestra-centre-veterinari-cornella/
├── index.html
├── INFORME.md
├── assets/css/styles.css      (diseño)
├── assets/css/fonts.css       (fuentes incrustadas)
├── assets/js/main.js          (movimiento, pestañas, mapa, WhatsApp)
├── assets/fonts/              (woff2 + licencias OFL)
├── assets/img/favicon.svg, og.png (imagen para compartir, diseño propio)
└── qa/                        (capturas y vídeos)
```
