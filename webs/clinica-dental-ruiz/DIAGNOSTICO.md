# DIAGNÓSTICO — qué le falta a clinicadentalruiz.es (WEB-001)

## En 3 frases (para vender)
1. Su web es de 2015 (Wix, morada, con fotos de banco de imágenes): quien llega no ve la clínica real ni a su equipo de especialistas, que es lo que de verdad la distingue.
2. Para pedir cita solo hay un teléfono en la cabecera y un formulario escondido en la página de vídeos; en el móvil tarda 3,9–11,7 s en verse lo principal.
3. Tiene lo que muchos competidores no: 38 años en Sant Boi (desde 1988), un 4,7 en Google, implantólogo y endodoncista con másteres, TAC 3D y 13 tratamientos explicados — solo hay que enseñarlo bien.

## 1. Lo que hace que no venda
| Problema | Prueba |
|---|---|
| Sin botón de llamar: el teléfono es texto en la cabecera, **0 enlaces tel:** en las 55 páginas | `analisis/RESUMEN-RASTREO.md` (acciones) |
| Sin reservas online ni WhatsApp | rastreo: 0 enlaces wa.me / reservas |
| El formulario de «primera visita» está solo en /video-clinica-dental-santboi | `paginas.json` |
| Horario contradictorio (L–V en /donde-estamos; «de lunes a sábado» en /la-clinica) | textos de ambas páginas |
| Mapa: solo texto, sin botón «Cómo llegar» claro | /donde-estamos |
| «Desde 1988» y «25 años de profesión» a la vez (no cuadra) | /tratamientos-dentales-santboi |

## 2. Imagen
| Problema | Prueba |
|---|---|
| Aspecto de 2015: degradados de flores moradas, tarjetas con sombra, tipografías mezcladas | capturas 1440 · pie «© 2015» |
| La portada y las tarjetas de tratamientos usan fotos de banco de imágenes de Wix («Familia», «Retrato de mujer mayor», «Child at the Dentist»…) | nombres de archivo `11062b_…`, `7a459cab…` en `paginas.json` |
| Las fotos reales buenas (equipo, boxes, TAC 3D) están escondidas en páginas interiores y pequeñas | /la-clinica, /cuadro-medico |
| Nada se mueve ni responde; nada la distingue de la competencia | — |
| Bloque negro vacío en la portada (vídeo que no carga) | captura 001-1440 |

## 3. Técnico (medido)
| Medida | Resultado |
|---|---|
| Lighthouse móvil (portada, 2 pasadas) | Rendimiento **70 / 88** · Accesibilidad 86 · Buenas prácticas 96 · SEO 100 |
| LCP móvil | **11,7 s / 3,9 s** (objetivo < 2,5 s) |
| Peso de la portada | 2,0 MB |
| HTTPS | Sí (redirige a www) |
| 375 px | Sin desbordes horizontales (0 de 55 páginas) |

## 4. Google y SEO local
- Títulos y textos con «Sant Boi» en todas las páginas de tratamiento (bien) · SEO técnico 100.
- Ficha de Google activa (publica avisos), 4,7 ★; web ↔ ficha: teléfono y dirección coinciden; horario de sábado por aclarar.
- Datos estructurados: LocalBusiness y WebSite (2 páginas), BlogPosting en las 7 entradas del blog. Sin `aggregateRating`.
- Dirección distinta en el texto («1º 1ª») y en el título/Google («1º 3ª»): confunde a Google y a quien llega.

## 5. Competencia local (Maps, 17/12/2026)
| Clínica | Nota Google | Web | Qué tiene que Dr. Ruiz no |
|---|---|---|---|
| Clínica Dental Gracia (C/ Victòria 6) | 4,8 | clinicadentalgracia.com (WordPress) | Botones «Pide cita / Reserva tu cita», vídeo |
| Centre Dental Basté (Riera Basté 18) | 4,8 | centredentalbaste.com | WhatsApp, «Pide tu cita» repetido, promoción visible, vídeo |
| Instituts Odontològics (C/ Mallorca 40) | 4,5 | ioa.es (cadena) | Anuncios en Maps, web de cadena |
| Clínica dental dra Pedrós (Lluís Castells 24) | 4,9 | dentistasantboi.com **no carga** | — |
Lo que Dr. Ruiz tiene y ellos no enseñan igual: antigüedad (1988), equipo con másteres por especialidad, TAC 3D propio, sello Dental Quality. Ninguna de las webs revisadas usa 3D ni interacción.
