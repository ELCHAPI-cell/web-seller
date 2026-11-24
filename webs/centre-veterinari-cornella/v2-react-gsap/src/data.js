// Todos los datos visibles de la web, con su fuente. Consultado el 24-11-2026.
// Si algo no tiene fuente, va marcado como pendiente (regla 1). Nada inventado.

export const NEGOCIO = {
  nombre: 'Centre Veterinari de Cornellà',
  lema: 'Medicina y cirugía para tu mascota', // cabecera de veterinario.es
  desde: 1990, // veterinario.es/valores ("año tras año desde 1990") y /area-perros-razas-caninas
  telefono: '93 474 04 04',
  tel: '+34934740404',
  whatsapp: '625 140 582', // veterinario.es/contacto-y-horarios ("Cita Previa… WhatsApp")
  wa: 'https://wa.me/34625140582?text=' + encodeURIComponent('Hola, quería pedir cita en el Centre Veterinari de Cornellà.'),
  email: 'veterinari.cornella@gmail.com', // aviso de privacidad del formulario de veterinario.es
  direccion: 'C/ Marcelino Menéndez y Pelayo, 37',
  cp: '08940',
  ciudad: 'Cornellà de Llobregat',
  mapa: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Centre Veterinari de Cornellà, Carrer de Marcelino Menéndez Pelayo 37, 08940 Cornellà de Llobregat'),
  ruta: 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent('Carrer de Marcelino Menéndez Pelayo 37, 08940 Cornellà de Llobregat'),
  mapaEmbed: 'https://www.google.com/maps?q=' + encodeURIComponent('Centre Veterinari de Cornellà, Carrer de Marcelino Menéndez Pelayo 37, Cornellà de Llobregat') + '&output=embed',
  google: { nota: '4,5', notaNum: 4.5, resenas: 420, fecha: '24/11/2026' }, // Google Maps, consultado 24-11-2026
}

// veterinario.es/contacto-y-horarios. 0 = domingo.
export const HORARIO = [
  { dia: 'Lunes', n: 1, tramos: ['9:00 – 14:00', '17:00 – 21:00'] },
  { dia: 'Martes', n: 2, tramos: ['9:00 – 14:00', '17:00 – 21:00'] },
  { dia: 'Miércoles', n: 3, tramos: ['9:00 – 14:00', '17:00 – 21:00'] },
  { dia: 'Jueves', n: 4, tramos: ['9:00 – 14:00', '17:00 – 21:00'] },
  { dia: 'Viernes', n: 5, tramos: ['9:00 – 14:00', '17:00 – 21:00'] },
  { dia: 'Sábado', n: 6, tramos: ['10:00 – 14:00'] },
  { dia: 'Domingo', n: 0, tramos: [] },
]

// Áreas y responsables: cada página de área de veterinario.es nombra a su responsable.
export const AREAS = [
  {
    id: 'perros', nombre: 'Perros', brazo: 0,
    titular: 'Donde empezó todo',
    texto: 'La clínica abrió en 1990 atendiendo perros. Atención sin prisas y, si hace falta, radiografía, ecografía y análisis en el momento. En cirugía, anestesia inhalatoria con oxígeno y monitorización.',
    responsable: 'Enric Ferrer', rol: 'Veterinario, responsable del área',
    foto: 'enric', fuente: 'veterinario.es/area-perros-razas-caninas',
  },
  {
    id: 'gatos', nombre: 'Gatos', brazo: 1,
    titular: 'Cat Friendly Clinic desde 2013',
    texto: 'Certificación internacional de clínica amable con los gatos. Sala de espera solo felina (lunes, miércoles y viernes por la mañana; martes y jueves por la tarde), material adaptado y visita a domicilio para los gatos que se estresan al salir.',
    responsable: 'Manel Risco', rol: 'Veterinario, responsable del Área Felina',
    foto: 'manel', fuente: 'veterinario.es/area-gatos-felinos',
  },
  {
    id: 'bulldogs', nombre: 'Bulldogs', brazo: 2,
    titular: 'Braquicéfalos: su especialidad',
    texto: 'Bulldog inglés y francés, carlinos y Boston terrier: alergias y dermatitis, problemas oculares, cuidado de los pliegues, cirugía del paladar y de la estenosis nasal, y reproducción.',
    responsable: 'Enric Ferrer', rol: 'Veterinario, responsable del Área Bulldogs',
    foto: 'enric-bulldog', fuente: 'veterinario.es/area-bulldogs',
  },
  {
    id: 'exoticos', nombre: 'Exóticos', brazo: 3,
    titular: 'Consulta de exóticos desde 2007',
    texto: 'Conejos, hurones, cobayas, chinchillas y otros roedores, loros y pájaros, tortugas, serpientes y camaleones. Medicina, cirugía y consejos de alimentación y prevención para cada especie.',
    responsable: 'Raquel Pérez', rol: 'Veterinaria, responsable del Área Exóticos',
    foto: 'raquel', fuente: 'veterinario.es/area-exoticos-consulta-para-mascotas-exoticas',
  },
]

// veterinario.es/la-clinica/instalaciones (los nombres de estancia son los suyos). Fotos de 2015.
export const ESTANCIAS = [
  { foto: 'recepcion', nombre: 'Recepción y sala de espera' },
  { foto: 'consulta-2', nombre: 'Consulta 2' },
  { foto: 'quirofano', nombre: 'Quirófano' },
  { foto: 'rx-hospitalizacion', nombre: 'RX y hospitalización' },
  { foto: 'laboratorio', nombre: 'Laboratorio' },
  { foto: 'consulta-1', nombre: 'Consulta 1' },
  { foto: 'peluqueria', nombre: 'Peluquería' },
  { foto: 'tienda', nombre: 'Tienda' },
]

// veterinario.es/servicios-medicos-especializados y /laser-terapeutico
export const SERVICIOS = [
  { grupo: 'Medicina', items: ['Medicina general y pediatría', 'Medicina preventiva: revisión anual y vacunas', 'Chequeos geriátricos (mayores de 8 años)', 'Medicina interna', 'Odontología y profilaxis dental'] },
  { grupo: 'Especialidades', items: ['Dermatología: diagnóstico de alergias por análisis de sangre y vacunas de hiposensibilización', 'Oftalmología', 'Oncología', 'Cirugía'] },
  { grupo: 'Diagnóstico', items: ['Radiología', 'Ecografía', 'Electrocardiograma (ECG)', 'Laboratorio propio: bioquímica, hematología y test de leishmaniosis'] },
  { grupo: 'Terapias', items: ['Láser terapéutico: dolor, inflamación y heridas'] },
]

export const CINTA = ['Medicina interna', 'Dermatología', 'Oftalmología', 'Cirugía', 'Ecografía', 'Radiología', 'Laboratorio propio', 'Láser terapéutico', 'Odontología', 'Oncología', 'Chequeos geriátricos']

// veterinario.es/financiacion-para-clientes ("¿Qué incluye una cirugía hecha con las máximas garantías?")
export const CIRUGIA = [
  'Análisis de sangre preoperatorio',
  'Electrocardiograma preoperatorio',
  'Exploración completa antes de operar',
  'Anestesia con intubación y oxígeno',
  'Anestésico inhalatorio (isofluorano) y sueroterapia',
  'Analgesia durante la intervención',
  'Monitorización: oxígeno, CO₂, presión arterial y pulso',
]
export const FINANCIACION = { plazos: '3, 5, 10 o 12 meses', importes: 'de 60 € a 1.500 €', requisitos: 'DNI/NIE, tarjeta de crédito y móvil' }

// veterinario.es/salud-para-tu-perro, /salud-para-tu-bulldog, /club-salud-gatos
export const CLUB = [
  { nombre: 'Perro Basic', para: 'Perros de cualquier edad', incluye: ['Visitas por enfermedad', 'Vacunas (polivalente, rabia, gripe canina)', 'Revisiones trimestrales', 'Presión arterial y control urinario', 'Antiparasitarios en comprimidos'], extra: 'Descuentos en cirugía, medicación, pruebas, peluquería y alimentación' },
  { nombre: 'Perro Plus', para: 'Perros de cualquier edad', incluye: ['Todo lo del Basic', 'Análisis de sangre y ECG anual', 'Higiene dental bajo anestesia inhalatoria cuando haga falta'], extra: 'Coordinado por un gestor de salud para tu mascota' },
  { nombre: 'Bulldog Basic y Plus', para: 'Bulldog inglés y francés, carlinos y Boston terrier', incluye: ['Lo mismo que los planes de perro', 'El Plus añade análisis con control de tiroides y ECG anual'], extra: 'Pensado para braquicéfalos' },
  { nombre: 'Gatos', para: 'Gatos de cualquier edad', incluye: ['Consultas incluidas, con cita', 'Dos revisiones al año con antiparasitarios', 'Análisis de orina anual y presión arterial', '10 % en la tienda'], extra: 'Extras opcionales: Outdoor, Chequeo anual y Dental' },
]

// Pack Cachorro: veterinario.es/la-llegada-de-un-nuevo-cachorro-de-perro-a-casa (texto en Cuidado.jsx)

export const REDES = [
  { nombre: 'Instagram', url: 'https://www.instagram.com/equip_veterinari/' },
  { nombre: 'Facebook', url: 'https://www.facebook.com/Veterinario.es/' },
  { nombre: 'YouTube', url: 'https://www.youtube.com/user/CanalVeterinari' },
  { nombre: 'LinkedIn', url: 'https://es.linkedin.com/company/centre-veterinari-de-cornella' },
]
