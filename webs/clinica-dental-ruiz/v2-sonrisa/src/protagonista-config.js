// PROTAGONISTA — Clínica Dental Dr. Ruiz (Sant Boi): LA SONRISA. Dos arcadas de dientes (símbolo hecho con código,
// no una foto ni un caso real de la clínica). Decisión de Joan (17/12/2026): el protagonista es el resultado que
// quiere el paciente —una boca sana, blanca y alineada—, no un tratamiento concreto (aprendizaje 024).
// Su «cambio» (progreso 0→1): los dientes llegan algo girados, separados y amarillentos → se alinean desde el
// centro hacia los lados (ortodoncia), se blanquean (estética/blanqueamiento) y las arcadas cierran en mordida.
export default {
  nombre: 'sonrisa',
  alto: 1.05,                // alto de encuadre (las arcadas son anchas: se deja margen)
  exposicion: 1.05,
  entorno: 0.6,
  brillo: 0.07,
  particulas: { escritorio: 8000, movil: 2200 },
  luces: { intensidad: 1.1, cielo: 0xf2f0f6, suelo: 0x2a2233, contra: 0xe9dcff },
  // fondo: del malva oscuro de su marca a un malva más luminoso (la sonrisa terminada)
  fondo: { colores: [[0, '#1b1424'], [0.6, '#3a2d4a'], [1, '#5e4d72']] },   // final en malva medio: el blanco de los dientes resalta
  luz: { colores: [[0, '#b79cff'], [0.6, '#e6d9ff'], [1, '#fff6ec']] },
  escala: 0.021,             // unidades por milímetro (tamaños reales aproximados de un diente)
  // por lado, del centro hacia atrás: [tipo, ancho mm, alto corona mm, grosor mm]
  superior: [['incisivo', 8.6, 10.5, 7], ['incisivo', 6.6, 9, 6], ['canino', 7.6, 10, 8], ['premolar', 7, 8.2, 9], ['premolar', 6.6, 7.8, 9], ['molar', 10.2, 7.4, 11], ['molar', 9.2, 7, 10.5]],
  inferior: [['incisivo', 5.3, 9, 6], ['incisivo', 5.9, 9.2, 6.2], ['canino', 6.9, 10, 7.6], ['premolar', 7, 8, 8], ['premolar', 7.1, 7.6, 8.4], ['molar', 11, 7.2, 10.5], ['molar', 10.2, 6.8, 10]],
  arco: { ancho: 1.02, fondo: 1.15, resaltoSuperior: 0.04 },   // semiejes de la arcada; la superior un poco por delante
  color: { antes: '#ddc99a', despues: '#f8f6f1', cuello: '#efe2c8', borde: '#eef3f8' },
  encia: { visible: true, color: '#e8a0a6', opacidad: 0.38, grosor: 0.068 },
  desorden: { giro: 0.42, inclinacion: 0.16, salida: 0.07, altura: 0.045, apertura: 0.32 },
  partes: { incisivos: [0, 0.02, 0.62], canino: [0.55, 0, 0.42], molares: [0.98, 0, -0.35] },
}
