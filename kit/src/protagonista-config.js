// PROTAGONISTA — único archivo de medidas, colores y materiales (cada web escribe el suyo).
// DEMO DEL KIT: una pieza de revolución satinada con un aro que se enciende con el progreso. No es diseño de nadie.
export default {
  nombre: 'demo-kit',
  alto: 1.6,                       // alto del objeto en unidades (la cámara lo encuadra con «alto» de la pose)
  exposicion: 1.0,
  entorno: 0.35,
  brillo: 0.22,
  particulas: { escritorio: 12000, movil: 3000 },
  fondo: { colores: [[0, '#121216'], [1, '#e9e4dc']] },
  luz: { colores: [[0, '#8fb4ff'], [0.5, '#ffd29a'], [1, '#fff3e2']] },
  cuerpo: { perfil: [[0, -0.8], [0.42, -0.78], [0.55, -0.55], [0.48, -0.1], [0.3, 0.35], [0.26, 0.62], [0.32, 0.8], [0, 0.8]], color: '#cfc6ba', material: 'satinado' },
  aro: { radio: 0.6, grosor: 0.035, altura: -0.42, color: '#ffffff' },
  partes: { cuerpo: [0, 0, 0.5], aro: [0, -0.42, 0.52], boca: [0, 0.8, 0] },
}
