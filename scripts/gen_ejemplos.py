#!/usr/bin/env python3
"""Genera los datos de ejemplo de cada plantilla (vista previa).
Son datos de DEMOSTRACIÓN: nombre genérico y huecos marcados. No describen ningún negocio real."""
import json, pathlib

OUT = pathlib.Path(__file__).resolve().parent.parent / "datos-ejemplo"
OUT.mkdir(exist_ok=True)

HORARIO_PEND = [
    {"dia": d, "dow": i, "horas": "[POR VERIFICAR: horario]"}
    for d, i in [("Lunes", 1), ("Martes", 2), ("Miércoles", 3), ("Jueves", 4), ("Viernes", 5), ("Sábado", 6), ("Domingo", 0)]
]


def base(sector, label, titular, sub, cta, servicios, porque, proceso=None, banda=None, intro=None, hechos=None):
    tipos = {
        "phone": {"tipo": "phone", "url": "tel:+34000000000", "texto": "Llamar ahora", "texto_corto": "Llamar"},
        "whatsapp": {"tipo": "whatsapp", "url": "https://wa.me/34000000000", "texto": "Pedir presupuesto por WhatsApp", "texto_corto": "WhatsApp", "externo": True},
        "reservar": {"tipo": "reservar", "url": "#contacto", "texto": "Reservar cita", "texto_corto": "Reservar"},
    }
    return {
        "sector": sector,
        "muestra_privada": True,
        "negocio": {
            "nombre": "Nombre del Negocio", "iniciales": "NN", "sector_label": label, "municipio": "[Municipio]",
            "direccion": "[POR VERIFICAR: dirección]", "telefono": "[Teléfono]", "telefono_e164": "+34000000000",
            "maps_url": "", "maps_query": "", "redes": [],
        },
        "seo": {"title": f"{label} en [Municipio] | Nombre del Negocio",
                "description": f"{label} en [Municipio]. [PENDIENTE CLIENTE: propuesta de valor en una frase]."},
        "hero": {"titular": titular, "subtitulo": sub},
        "hechos_hero": hechos or [],
        "cta": tipos[cta],
        "servicios_intro": intro,
        "servicios": servicios,
        "proceso": proceso,
        "porque": porque,
        "banda": banda or {"titulo": "¿Hablamos? Te respondemos hoy mismo."},
        "galeria": [],
        "resenas": None,
        "horario": HORARIO_PEND,
    }


def items(*nombres, precio=None, desc=None):
    return [{"nombre": n, "precio": precio, "desc": desc} for n in nombres]


PORQUE = [
    {"cifra": "[POR VERIFICAR: nº]", "titulo": "Años en el barrio", "texto": "[POR VERIFICAR: año de apertura]"},
    {"titulo": "Trato directo", "texto": "[PENDIENTE CLIENTE: qué os diferencia, con hechos]"},
    {"titulo": "Opiniones reales", "texto": "Nota y número de reseñas tal como aparecen en Google."},
    {"titulo": "Cerca de ti", "texto": "[POR VERIFICAR: zona que atendéis]"},
]

E = {
    "taller-mecanico": base("taller-mecanico", "Taller mecánico",
        "Tu coche, <em>a punto</em> y sin sorpresas.",
        "Mantenimiento, diagnosis y reparación en [Municipio]. Te explicamos qué tiene tu coche antes de tocar nada.",
        "phone",
        [{"items": items("Mantenimiento y revisiones", "Frenos y suspensión", "Diagnosis electrónica", "Neumáticos", "Pre-ITV", "Aire acondicionado", desc="[PENDIENTE CLIENTE: confirmar servicio]")}],
        PORQUE,
        proceso=[{"titulo": "Pides cita", "texto": "Por teléfono o WhatsApp."}, {"titulo": "Diagnóstico", "texto": "Revisamos el coche y te contamos qué tiene."},
                 {"titulo": "Presupuesto", "texto": "[PENDIENTE CLIENTE: confirmar si el presupuesto se aprueba antes de reparar]"}, {"titulo": "Entrega", "texto": "Te avisamos cuando está listo."}],
        banda={"titulo": "¿Ruido raro o testigo encendido? Llámanos."}),
    "peluqueria": base("peluqueria", "Peluquería",
        "Tu pelo, <em>con mimo</em>.",
        "Corte, color y tratamientos en [Municipio]. Reserva tu cita en un minuto.",
        "reservar",
        [{"grupo": "Corte y peinado", "items": items("Corte", "Lavar y peinar", "Recogido", precio="[POR VERIFICAR: precio]")},
         {"grupo": "Color", "items": items("Tinte", "Mechas", "Balayage", precio="[POR VERIFICAR: precio]")},
         {"grupo": "Tratamientos", "items": items("Hidratación", "Alisado", precio="[POR VERIFICAR: precio]")}],
        PORQUE, intro="Precios orientativos. [POR VERIFICAR: precios publicados]"),
    "barberia": base("barberia", "Barbería",
        "Corte, barba<br>y <em>buen rato</em>.",
        "Barbería en [Municipio]. Reserva tu silla.",
        "reservar",
        [{"grupo": "Corte", "items": items("Corte clásico", "Degradado", "Corte + lavado", precio="[POR VERIFICAR: precio]")},
         {"grupo": "Barba", "items": items("Arreglo de barba", "Afeitado a navaja", "Corte + barba", precio="[POR VERIFICAR: precio]")}],
        PORQUE),
    "carpinteria": base("carpinteria", "Carpintería y ebanistería",
        "Madera hecha <em>a tu medida</em>.",
        "Muebles, puertas y armarios a medida en [Municipio]. Del boceto a la instalación.",
        "whatsapp",
        [{"items": items("Muebles a medida", "Armarios empotrados", "Puertas de interior", "Cocinas", "Restauración de muebles", "Montaje", desc="[PENDIENTE CLIENTE: confirmar servicio]")}],
        PORQUE,
        proceso=[{"titulo": "Nos cuentas la idea", "texto": "Con fotos o medidas por WhatsApp."}, {"titulo": "Visita y medición", "texto": "[PENDIENTE CLIENTE: confirmar si hacéis visita]"},
                 {"titulo": "Presupuesto", "texto": "Detallado, por escrito."}, {"titulo": "Fabricación e instalación", "texto": "[POR VERIFICAR: plazos habituales]"}],
        banda={"titulo": "Mándanos una foto de tu espacio y te orientamos."}),
    "aluminio": base("aluminio", "Carpintería de aluminio",
        "Ventanas que <em>aíslan</em> de verdad.",
        "Ventanas, cerramientos y persianas de aluminio y PVC en [Municipio]. Fabricación e instalación.",
        "whatsapp",
        [{"items": items("Ventanas de aluminio", "Ventanas de PVC", "Cerramientos de terraza", "Persianas y mosquiteras", "Mamparas de baño", "Puertas y barandillas", desc="[PENDIENTE CLIENTE: confirmar producto]")}],
        PORQUE,
        proceso=[{"titulo": "Medición", "texto": "[PENDIENTE CLIENTE: confirmar si es gratuita]"}, {"titulo": "Presupuesto", "texto": "Con materiales y plazos."},
                 {"titulo": "Fabricación", "texto": "[POR VERIFICAR: taller propio]"}, {"titulo": "Instalación", "texto": "Limpia y sin obras grandes."}]),
    "fontaneria-electricidad": base("fontaneria-electricidad", "Fontanería y electricidad",
        "Averías resueltas, <em>sin esperas</em>.",
        "Fontanería y electricidad en [Municipio] y alrededores. Llámanos y te decimos cuándo podemos ir.",
        "phone",
        [{"items": items("Fugas y desatascos", "Calentadores y termos", "Instalación eléctrica", "Boletines y certificados", "Baños y cocinas", "Mantenimiento", desc="[PENDIENTE CLIENTE: confirmar servicio]")}],
        PORQUE,
        proceso=[{"titulo": "Llamas", "texto": "Nos cuentas el problema."}, {"titulo": "Te damos hora", "texto": "[POR VERIFICAR: urgencias sí/no]"},
                 {"titulo": "Reparamos", "texto": "Con presupuesto claro."}],
        banda={"titulo": "¿Avería ahora? [POR VERIFICAR: atención de urgencias]"}),
    "ferreteria": base("ferreteria", "Ferretería",
        "Todo para tu casa, <em>a la vuelta</em> de la esquina.",
        "Ferretería de barrio en [Municipio]: herramientas, menaje, copias de llaves y consejo de verdad.",
        "phone",
        [{"items": items("Herramientas", "Tornillería y fijaciones", "Electricidad", "Fontanería", "Pintura", "Copia de llaves", desc="[PENDIENTE CLIENTE: confirmar sección]")}],
        PORQUE, banda={"titulo": "¿No sabes si lo tenemos? Llama y te lo decimos."}),
    "reformas": base("reformas", "Reformas",
        "Tu reforma, <em>con fecha</em> y precio claros.",
        "Reformas de cocinas, baños y pisos completos en [Municipio].",
        "whatsapp",
        [{"items": items("Reforma de baño", "Reforma de cocina", "Reforma integral", "Pintura", "Pladur y techos", "Suelos", desc="[PENDIENTE CLIENTE: confirmar servicio]")}],
        PORQUE,
        proceso=[{"titulo": "Visita", "texto": "Vemos el espacio contigo."}, {"titulo": "Presupuesto", "texto": "Por partidas, por escrito."},
                 {"titulo": "Obra", "texto": "[POR VERIFICAR: un responsable de obra]"}, {"titulo": "Entrega", "texto": "Repasamos todo contigo."}],
        banda={"titulo": "Cuéntanos tu reforma y te damos una primera idea de precio."}),
    "restauracion": base("restauracion", "Restaurante",
        "Cocina de <em>siempre</em>, en tu barrio.",
        "[PENDIENTE CLIENTE: tipo de cocina] en [Municipio]. Reserva tu mesa.",
        "reservar",
        [{"grupo": "Para empezar", "items": items("[PENDIENTE CLIENTE: plato]", "[PENDIENTE CLIENTE: plato]", precio="[POR VERIFICAR: precio]")},
         {"grupo": "Principales", "items": items("[PENDIENTE CLIENTE: plato]", "[PENDIENTE CLIENTE: plato]", precio="[POR VERIFICAR: precio]")},
         {"grupo": "Postres", "items": items("[PENDIENTE CLIENTE: plato]", precio="[POR VERIFICAR: precio]")}],
        PORQUE),
    "clinica": base("clinica", "Clínica",
        "Cuidamos de ti, <em>sin prisas</em>.",
        "[PENDIENTE CLIENTE: especialidad] en [Municipio]. Pide tu primera visita.",
        "reservar",
        [{"items": items("[PENDIENTE CLIENTE: tratamiento]", "[PENDIENTE CLIENTE: tratamiento]", "[PENDIENTE CLIENTE: tratamiento]", desc="Explicado en lenguaje claro.")}],
        PORQUE,
        proceso=[{"titulo": "Pides cita", "texto": "Online o por teléfono."}, {"titulo": "Valoración", "texto": "[PENDIENTE CLIENTE: cómo es la primera visita]"},
                 {"titulo": "Plan de tratamiento", "texto": "Con precio antes de empezar."}]),
}

for k, v in E.items():
    (OUT / f"{k}.json").write_text(json.dumps(v, ensure_ascii=False, indent=1), encoding="utf-8")
print(len(E), "ejemplos")
