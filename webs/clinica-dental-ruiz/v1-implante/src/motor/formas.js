/*
 * KIT WEB SELLER · formas.js — ayudas para hacer protagonistas con aspecto premium (aprendizaje 013)
 * --------------------------------------------------------------------------------------------------
 * Todo con código y desde números: volúmenes con bisel suave, materiales mate o satinados y texturas
 * dibujadas en un canvas (tela, grano, cepillado). Nunca cubos con aristas vivas ni rayas.
 */

/** Rectángulo de esquinas redondeadas como Shape (centrado). */
export function rectRedondeado(THREE, ancho, alto, radio) {
  const r = Math.min(radio, ancho / 2, alto / 2), x = -ancho / 2, y = -alto / 2
  const s = new THREE.Shape()
  s.moveTo(x + r, y); s.lineTo(x + ancho - r, y); s.quadraticCurveTo(x + ancho, y, x + ancho, y + r)
  s.lineTo(x + ancho, y + alto - r); s.quadraticCurveTo(x + ancho, y + alto, x + ancho - r, y + alto)
  s.lineTo(x + r, y + alto); s.quadraticCurveTo(x, y + alto, x, y + alto - r)
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y)
  return s
}

/** Shape a partir de un camino SVG sencillo (M/L/C/Q/Z en coordenadas absolutas). Útil para logos. */
export function formaDesdeSVG(THREE, d, escala = 1) {
  const s = new THREE.Shape(), t = d.match(/[MLCQZ]|-?[\d.]+(?:e-?\d+)?/gi) || []
  let i = 0, cmd = ''
  const n = () => parseFloat(t[i++]) * escala
  while (i < t.length) {
    if (/[MLCQZ]/i.test(t[i])) cmd = t[i++].toUpperCase()
    if (cmd === 'M') s.moveTo(n(), -n())
    else if (cmd === 'L') s.lineTo(n(), -n())
    else if (cmd === 'Q') s.quadraticCurveTo(n(), -n(), n(), -n())
    else if (cmd === 'C') s.bezierCurveTo(n(), -n(), n(), -n(), n(), -n())
    else if (cmd === 'Z') { s.closePath(); if (i < t.length && !/[MLCQZ]/i.test(t[i])) i++ }
  }
  return s
}

/** Extrusión con bisel suave y centrada en z. */
export function extruir(THREE, forma, { fondo = 0.2, bisel = 0.03, segmentos = 6, curva = 48 } = {}) {
  const g = new THREE.ExtrudeGeometry(forma, { depth: fondo, bevelEnabled: bisel > 0, bevelThickness: bisel, bevelSize: bisel, bevelSegments: segmentos, curveSegments: curva })
  g.translate(0, 0, -fondo / 2); g.computeVertexNormals()
  return g
}

/** Volumen de revolución (copas, frascos, botellas, muelas estilizadas): perfil [[radio, altura], …]. */
export function torno(THREE, perfil, segmentos = 96) {
  const pts = perfil.map(([r, y]) => new THREE.Vector2(r, y))
  const g = new THREE.LatheGeometry(pts, segmentos); g.computeVertexNormals()
  return g
}

/** Suaviza un perfil con una curva (para torno): devuelve n puntos. */
export function perfilSuave(THREE, puntos, n = 64) {
  const c = new THREE.SplineCurve(puntos.map(([r, y]) => new THREE.Vector2(r, y)))
  return c.getPoints(n).map((v) => [Math.max(0, v.x), v.y])
}

/** Materiales premium: mate, satinado, laca brillante, cerámica, metal cepillado, cristal esmerilado. */
export function material(THREE, tipo, color, extra = {}) {
  const base = {
    mate: { roughness: 0.82, metalness: 0 },
    satinado: { roughness: 0.42, metalness: 0, clearcoat: 0.35, clearcoatRoughness: 0.5 },
    laca: { roughness: 0.22, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.12 },
    ceramica: { roughness: 0.3, metalness: 0, clearcoat: 0.8, clearcoatRoughness: 0.18, sheen: 0.2 },
    metal: { roughness: 0.35, metalness: 1 },
    cristal: { roughness: 0.25, metalness: 0, transmission: 1, thickness: 0.4, ior: 1.45 },
  }[tipo] || {}
  return new THREE.MeshPhysicalMaterial({ color, ...base, ...extra })
}

/** Textura dibujada por código: 'grano' (papel, piedra), 'tela', 'cepillado'. Devuelve CanvasTexture. */
export function textura(THREE, tipo, { ancho = 512, color = '#ffffff', fuerza = 0.12, repetir = 1 } = {}) {
  const c = document.createElement('canvas'); c.width = c.height = ancho
  const g = c.getContext('2d')
  g.fillStyle = color; g.fillRect(0, 0, ancho, ancho)
  if (tipo === 'tela') {
    for (let y = 0; y < ancho; y += 2) { const v = 200 + Math.random() * 55; g.fillStyle = `rgba(${v},${v},${v},${fuerza})`; g.fillRect(0, y, ancho, 1) }
    for (let x = 0; x < ancho; x += 3) { const v = 160 + Math.random() * 60; g.fillStyle = `rgba(${v},${v},${v},${fuerza * 0.8})`; g.fillRect(x, 0, 1, ancho) }
  } else if (tipo === 'cepillado') {
    for (let i = 0; i < ancho * 2; i++) { const v = Math.random() * 255; g.fillStyle = `rgba(${v},${v},${v},${fuerza * 0.5})`; g.fillRect(0, Math.random() * ancho, ancho, 1) }
  } else {
    const id = g.getImageData(0, 0, ancho, ancho), d = id.data
    for (let i = 0; i < d.length; i += 4) { const n = (Math.random() - 0.5) * 255 * fuerza; d[i] += n; d[i + 1] += n; d[i + 2] += n }
    g.putImageData(id, 0, 0)
  }
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repetir, repetir)
  return t
}

/** Punto de anclaje con nombre (para proyecta(): etiquetas, líneas, puntos tocables). */
export function ancla(THREE, grupo, nombre, [x, y, z]) {
  const o = new THREE.Object3D(); o.name = nombre; o.position.set(x, y, z); grupo.add(o)
  return o
}
