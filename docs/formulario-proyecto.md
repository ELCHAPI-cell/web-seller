# Formulario exigente por proyecto

Un formulario por URL. Todo es opcional. Claude lo **prellena** tras analizar el negocio y marca cada campo:

- **Encontrado** — dato visto en fuente oficial del negocio (se indica la fuente).
- **Por verificar** — visto solo en terceros o contradictorio.
- **No encontrado** — Claude no ha podido leerlo: es lo primero que Joan debe mirar.
- **No aplica** — no corresponde a este negocio.

Joan responde en «Respuesta de Joan»; si responde, su respuesta manda sobre lo encontrado. Las fotos van a la carpeta de Drive del proyecto (subcarpetas 01-logo, 02-local, 03-trabajos, 04-equipo, 05-producto, 06-video).

Se guarda en la pestaña **Formulario** de la hoja de leads (una fila por campo y proyecto). Catálogo de campos (fuente única): `docs/formulario-campos.json`.


## A · Identidad y marca

| Campo | Tipo | Sectores | Ayuda |
|---|---|---|---|
| Nombre comercial (como lo dice el cliente) | texto | todos |  |
| Razón social y NIF de la empresa | texto | todos | Para el aviso legal |
| Eslogan o frase propia | texto | todos | Solo si ya la usan |
| Año de apertura | texto | todos | Nunca se deduce: solo si el cliente lo confirma |
| Historia del negocio (cómo empezó, quién lo fundó) | texto_largo | todos |  |
| Qué les diferencia de la competencia (según el cliente) | texto_largo | todos |  |
| Valores o forma de trabajar | texto_largo | todos |  |
| Logo en buena calidad (SVG o PNG) | archivo | todos | Súbelo a la carpeta 01-logo |
| Colores de marca (rótulo, uniforme, local) | texto | todos |  |
| Tipografía que usan (rótulo, tarjetas) | texto | todos |  |

## B · Contacto y ubicación

| Campo | Tipo | Sectores | Ayuda |
|---|---|---|---|
| Dirección exacta | texto | todos |  |
| Otras sedes o locales | texto_largo | todos |  |
| Teléfono fijo | texto | todos |  |
| Móvil / WhatsApp (¿atienden por WhatsApp?) | texto | todos | Solo se pone botón de WhatsApp si el cliente lo confirma |
| Email de contacto | texto | todos |  |
| Horario por día (L a D) | horario | todos | Ej.: L–V 9:00–14:00 / 16:00–20:00 |
| Festivos, vacaciones, horario de verano | texto | todos |  |
| Zona a la que dan servicio (municipios) | texto | todos |  |
| Aparcamiento propio o cercano | texto | todos |  |
| Accesibilidad (silla de ruedas, ascensor) | texto | todos |  |
| Cómo llegar en transporte público | texto | todos |  |

## C · Servicios y productos

| Campo | Tipo | Sectores | Ayuda |
|---|---|---|---|
| Lista completa de servicios (uno por línea: nombre · descripción · duración · precio «desde») | texto_largo | todos | Lo más importante del formulario |
| Categorías de servicios | texto | todos |  |
| Servicio estrella (el que más quieren vender) | texto | todos |  |
| Packs, bonos o tarifas planas | texto_largo | todos |  |
| Productos que venden | texto_largo | todos |  |
| Marcas con las que trabajan | texto | todos |  |
| ¿Servicio a domicilio? | si_no | todos |  |
| ¿Urgencias o atención el mismo día? | si_no | todos |  |
| ¿Presupuesto gratis / sin compromiso? | si_no | todos |  |
| Garantías que ofrecen | texto | todos |  |

## D · Reservas, pedidos y pagos

| Campo | Tipo | Sectores | Ayuda |
|---|---|---|---|
| Sistema de reservas que ya usan (Booksy, Treatwell, Fresha, teléfono…) | texto | todos |  |
| Enlace de reservas que debe usar la web | enlace | todos |  |
| ¿Pedidos o compra online? | si_no | todos |  |
| Métodos de pago (tarjeta, Bizum, efectivo…) | texto | todos |  |
| Financiación | texto | todos |  |
| Tarjetas regalo | si_no | todos |  |
| Promociones actuales (con fecha de fin) | texto_largo | todos |  |

## E · Equipo

| Campo | Tipo | Sectores | Ayuda |
|---|---|---|---|
| Personas del equipo: nombre · cargo · especialidad | texto_largo | todos | Solo con permiso de cada persona |
| ¿Hay permiso para mostrar nombres y fotos del equipo? | si_no | todos |  |
| Formación, títulos, colegiaciones | texto_largo | todos |  |
| Idiomas en los que atienden | texto | todos |  |
| Fotos del equipo | archivo | todos | Carpeta 04-equipo |

## F · Confianza y prueba social

| Campo | Tipo | Sectores | Ayuda |
|---|---|---|---|
| Nota y nº de reseñas de Google (con fecha) | texto | todos | Lo rellena Claude con la fecha de consulta |
| Otras plataformas con nota (Booksy, TripAdvisor…) | texto | todos |  |
| Premios, certificaciones, sellos (con documento) | texto_largo | todos | Sin documento no se publica |
| Clientes o empresas destacadas (con permiso) | texto_largo | todos |  |
| Trabajos antes/después | archivo | todos | Carpeta 03-trabajos |
| Apariciones en prensa o medios | texto_largo | todos |  |

## G · Fotos y vídeos

| Campo | Tipo | Sectores | Ayuda |
|---|---|---|---|
| Fachada / exterior | archivo | todos | Carpeta 02-local |
| Interior del local | archivo | todos | Carpeta 02-local |
| Trabajos realizados | archivo | todos | Carpeta 03-trabajos |
| Productos | archivo | todos | Carpeta 05-producto |
| Vídeos (local, proceso, equipo) | archivo | todos | Carpeta 06-video |
| ¿Las fotos son del cliente y puede usarlas en la web? | si_no | todos | Sin un sí, solo se usan en la muestra privada |
| ¿Acepta imágenes de ambiente generadas con IA donde falten? | si_no | todos | Siempre marcadas para sustituir |

## H · Redes y presencia online

| Campo | Tipo | Sectores | Ayuda |
|---|---|---|---|
| Web actual | enlace | todos |  |
| Ficha de Google | enlace | todos |  |
| Instagram | enlace | todos |  |
| Facebook | enlace | todos |  |
| TikTok | enlace | todos |  |
| YouTube | enlace | todos |  |
| Otras (LinkedIn, Pinterest, directorios) | texto | todos |  |

## I · Público y objetivo

| Campo | Tipo | Sectores | Ayuda |
|---|---|---|---|
| Cliente ideal (edad, zona, tipo) | texto_largo | todos |  |
| Objetivo principal de la web | eleccion:Llamadas|WhatsApp|Reservas|Pedidos|Presupuestos|Catálogo | todos |  |
| Botón principal (texto exacto si lo tienen claro) | texto | todos |  |
| Competidores que quiere superar | texto_largo | todos |  |
| Lo que pidió el cliente (literal) | texto_largo | todos |  |

## J · Dirección visual y movimiento (web 3D)

| Campo | Tipo | Sectores | Ayuda |
|---|---|---|---|
| Nivel | eleccion:Esencial|Pro|Cinematográfica 3D | todos |  |
| Sensación en 3 palabras | texto | todos | Ej.: cálida, precisa, de barrio |
| Webs o vídeos de referencia (de la biblioteca o nuevos) | texto_largo | todos | Indica también qué te gusta de cada uno |
| Protagonista del 3D (objeto, local, proceso, producto) | texto | todos |  |
| Qué debe pasar en la portada al bajar | texto_largo | todos | Ej.: la tijera gira y se abre; el coche golpeado queda reparado |
| Intensidad del movimiento | eleccion:Suave|Media|Cinematográfica | todos |  |
| Velocidad | eleccion:Lenta y elegante|Normal|Rápida y enérgica | todos |  |
| Cómo debe ser en el móvil | texto_largo | todos | Por defecto: más simple, un elemento cada vez, botón principal fijo |
| Lo que NO quiere (colores, estilos, efectos) | texto_largo | todos |  |
| Idiomas de la web | eleccion:Castellano|Català|Castellano + Català|+ Inglés | todos |  |

## K · Legal y técnico

| Campo | Tipo | Sectores | Ayuda |
|---|---|---|---|
| ¿Tienen aviso legal / privacidad / cookies? | texto | todos | Si no, quedan como PENDIENTE CLIENTE |
| Dominio actual y quién lo gestiona | texto | todos |  |
| Correo corporativo (@sudominio) | texto | todos |  |
| Analítica o píxeles actuales | texto | todos |  |

## L · Específico del sector

| Campo | Tipo | Sectores | Ayuda |
|---|---|---|---|
| Marcas de coche que atienden; ¿coche de sustitución?; ¿recogida a domicilio?; ¿trabajan con aseguradoras? | texto_largo | taller-mecanico |  |
| Técnicas de color, tratamientos, novias/eventos, marcas de producto | texto_largo | peluqueria, barberia |  |
| Academia: cursos, duración, precio, fechas | texto_largo | barberia, peluqueria |  |
| Especialidades, mutuas/aseguradoras, nº de colegiado, registro sanitario | texto_largo | clinica |  |
| Carta (archivo), menú del día, alérgenos, reservas de mesa, para llevar/a domicilio | texto_largo | restauracion |  |
| Tipos de obra, zona, plazos medios, certificados, seguros | texto_largo | reformas, carpinteria, aluminio, fontaneria-electricidad |  |
| Familias de producto, marcas, servicio de copia de llaves/corte, pedidos | texto_largo | ferreteria |  |

## M · Notas

| Campo | Tipo | Sectores | Ayuda |
|---|---|---|---|
| Otras notas para Claude | texto_largo | todos |  |
