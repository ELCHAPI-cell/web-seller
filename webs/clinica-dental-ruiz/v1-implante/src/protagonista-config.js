// PROTAGONISTA — Clínica Dental Dr. Ruiz (Sant Boi): IMPLANTE DENTAL, símbolo del tratamiento que la clínica
// destaca («Somos especialistas en implantes dentales en Sant Boi para casos complejos o con poco hueso»,
// portada y /implantes-dentales-santboi). Es un SÍMBOLO hecho con código, no una foto ni un trabajo real de la clínica.
// Su «cambio» (progreso 0→1): las tres piezas llegan separadas y se montan — tornillo en la encía, pilar, corona.
export default {
  nombre: 'implante-dental',
  alto: 2.3,                 // alto total montado (unidades)
  exposicion: 1.05,
  entorno: 0.55,
  brillo: 0.12,
  particulas: { escritorio: 9000, movil: 2500 },
  luces: { intensidad: 1.1, cielo: 0xf2f0f6, suelo: 0x2a2233, contra: 0xe9dcff },
  // fondo: del malva oscuro de su marca (noche, llegada) al blanco clínico cálido (sonrisa terminada)
  fondo: { colores: [[0, '#1b1424'], [0.55, '#4a3a5c'], [1, '#dcd2e2']] },
  luz: { colores: [[0, '#b79cff'], [0.6, '#e6d9ff'], [1, '#fff6ec']] },
  tornillo: {
    largo: 1.0, radioArriba: 0.2, radioPunta: 0.13, roscas: 11, profRosca: 0.035,
    color: '#9aa0a8', material: 'metal', rugosidad: 0.32,
  },
  pilar: { alto: 0.34, radioBase: 0.16, radioArriba: 0.11, color: '#c9ccd2', rugosidad: 0.22 },
  corona: {
    alto: 0.82, radio: 0.36, cuspides: 4, alturaCuspide: 0.06, cuadratura: 0.07,
    color: '#f4f1ea', material: 'ceramica',
  },
  encia: { visible: true, ancho: 1.35, alto: 1.25, fondo: 0.8, color: '#e8a0a6', opacidad: 0.45 },
  // separación al inicio (progreso 0): cuánto se alejan las piezas antes de montarse
  despiece: { tornillo: 0.6, pilar: 1.0, corona: 1.45, giroTornillo: 9.0 },
  partes: { corona: [0, 0.98, 0.3], pilar: [0, 0.38, 0.16], tornillo: [0, -0.45, 0.2], encia: [0, -0.05, 0.45] },
}
