# PROTAGONISTA 3D — Clínica Dental Dr. Ruiz (WEB-001)

Regla: se elige **lo que más vende el negocio, con pruebas**, no lo que queda bonito. Recuento de menciones en las 39 páginas del sitemap (17/12/2026).

| Candidato | Pruebas (con fuente) | Puntos |
|---|---|---|
| **Implante dental** | Tarjeta destacada de la portada · única frase de especialidad en portada y en /tratamientos: «Somos especialistas en implantes dentales en Sant Boi para casos complejos o con poco hueso» · Director médico: área de Cirugía, **Implantes** y Prostodoncia, máster en implantología y profesor de implantología avanzada desde 2002 · Dra. Célia Sánchez: máster en implantología · 82 menciones en 19 páginas · foto de maqueta de implante en /implantes · es el tratamiento de mayor importe | **9** |
| Muela del logo (diente con sus capas) | Es el símbolo de su marca (logo: muela de dos raíces) · «diente» 171 menciones en 25 páginas · une los 13 tratamientos (cada capa = un tratamiento) · encaja con el comentario de Joan: «revisa bien todos los servicios» | **8** |
| Endodoncia | «Somos especialistas en endodoncia… microscopía quirúrgica» (3 veces) · Dr. Xavier F. Ruiz: European Master in Endodontics y premios publicados · 63 menciones | 6 |
| Ortodoncia | Tarjeta de portada · 82 menciones en 21 páginas · entrada de blog | 5 |
| Logo extruido (muela + círculo + «Dr Ruiz») | Marca propia; pero el manuscrito «Dr Ruiz» se lee mal en 3D y no «cuenta» nada al cambiar | 3 |

## Propuesta
**Protagonista: el implante** (tornillo de titanio con rosca, pilar y corona de cerámica, sobre un corte de encía translúcido).
Su «cambio» con el scroll: llega **por piezas** y se **monta** — el tornillo gira y entra en la encía, encaja el pilar y baja la corona; al final la encía se ilumina. Cuenta exactamente lo que hacen: «vuelve a sonreír y a masticar».
Es un **símbolo hecho con código**, no un trabajo real de la clínica.

**Alternativa 1 — la muela del logo, por capas** (`src/alternativa-muela.js`, capturas `lab-muela-*`): el esmalte se vuelve transparente y se ven dentina, pulpa y raíces; cada capa se ilumina al elegir un tratamiento (estética, conservadora, endodoncia, periodoncia…). Es la mejor opción si Joan quiere que la web gire alrededor de **todos** los tratamientos.

**Alternativa 2 — logo extruido**: la muela del logo y el círculo en volumen satinado (sin el manuscrito). Menos historia; solo si Joan prefiere marca por encima de tratamiento.

Idea para el concepto (si Joan la aprueba): empezar con la **muela del logo** (todos los tratamientos, capa a capa) y, al llegar a Implantes, la raíz se convierte en el **tornillo** y la corona se monta. Una sola pieza que recorre los 13 tratamientos y termina en su especialidad.

## Laboratorio
`v1-implante/laboratorio/` · `npm run laboratorio` (implante) y `npm run laboratorio -- muela` (alternativa 1).
Capturas: `v1-implante/laboratorio/capturas/hoja-laboratorio-implante.jpg` (resumen), `lab-1-despiece.png`, `lab-2-montandose.png`, `lab-3-montado.png`, `lab-4-arriba.png`, `lab-movil.png`, vídeo `lab-cambio-5s.webm`. Muela: `hoja-laboratorio-muela.jpg`, `lab-muela-*.png`, `lab-muela-cambio-5s.webm`.
