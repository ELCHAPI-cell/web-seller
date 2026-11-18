"""Biblioteca de plantillas WEB SELLER — configuración por sector.

Cada sector define: paleta, tipografía, tipo de portada, orden de secciones,
icono de servicio, ilustración genérica de portada (sin fotos falsas del local),
tipo Schema.org y las palabras clave de Google Maps que lo detectan.
Diseño propio: no contiene código, textos ni imágenes de webs de terceros.
"""

VERSION = "v1.2 · 2026-11-18 · repositorio"

SANS = "system-ui,-apple-system,'Segoe UI',Roboto,'Helvetica Neue',Arial,'Inter','DejaVu Sans',sans-serif"
CONDENSED = "'Arial Narrow','Roboto Condensed','Helvetica Neue Condensed','Liberation Sans Narrow','DejaVu Sans Condensed',Arial,sans-serif"
DIDONE = "'Bodoni 72','Didot','Playfair Display','Libre Caslon Display','DejaVu Serif',Georgia,serif"
OLDSTYLE = "'Iowan Old Style','Palatino Linotype',Palatino,'Book Antiqua','URW Palladio L',Georgia,serif"
GEOMETRIC = "'Avenir Next','Montserrat','Century Gothic','URW Gothic',system-ui,sans-serif"


def S(id, menu, eyebrow, titulo):
    return {"id": id, "menu": menu, "eyebrow": eyebrow, "titulo": titulo}


# ---------- Ilustraciones genéricas de portada (SVG, abstractas) ----------
ART = {
    "engranaje": """<svg viewBox="0 0 1200 800" preserveAspectRatio="xMaxYMid slice"><g fill="none" stroke="currentColor" opacity=".16">
<circle cx="980" cy="260" r="210" stroke-width="2"/><circle cx="980" cy="260" r="150" stroke-width="1"/><circle cx="980" cy="260" r="60" stroke-width="18"/>
<circle cx="760" cy="620" r="130" stroke-width="2"/><circle cx="760" cy="620" r="40" stroke-width="12"/>
<path d="M0 760 L1200 520" stroke-width="1"/><path d="M0 700 L1200 460" stroke-width="1" stroke-dasharray="6 10"/></g>
<g fill="currentColor" opacity=".1">{teeth}</g></svg>""",
    "ondas": """<svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="currentColor" stroke-width="1.4" opacity=".22">
<path d="M-50 600 C 250 420, 450 760, 760 560 S 1150 360, 1300 480"/><path d="M-50 640 C 250 460, 450 800, 760 600 S 1150 400, 1300 520"/>
<path d="M-50 680 C 250 500, 450 840, 760 640 S 1150 440, 1300 560"/><path d="M-50 720 C 250 540, 450 880, 760 680 S 1150 480, 1300 600"/>
<path d="M600 -40 C 700 160, 1000 120, 1240 260" stroke-width="1"/><path d="M640 -40 C 740 180, 1020 150, 1240 300" stroke-width="1"/></g></svg>""",
    "rayas": """<svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice"><defs><pattern id="r" width="60" height="60" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><rect width="18" height="60" fill="currentColor"/></pattern>
<radialGradient id="rg" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity="1"/></radialGradient><mask id="rm"><rect width="1200" height="800" fill="url(#rg)"/></mask></defs>
<rect width="1200" height="800" fill="url(#r)" opacity=".07" mask="url(#rm)"/></svg>""",
    "veta": """<svg viewBox="0 0 1200 800" preserveAspectRatio="xMaxYMid slice"><g fill="none" stroke="currentColor" opacity=".18" stroke-width="1.2">
<path d="M560 0 C 640 200, 600 360, 700 520 S 820 760, 800 800"/><path d="M600 0 C 690 210, 650 370, 750 530 S 870 770, 850 800"/>
<path d="M650 0 C 740 220, 700 380, 800 540 S 920 780, 900 800"/><path d="M710 0 C 800 230, 760 390, 860 550 S 980 790, 960 800"/>
<path d="M780 0 C 870 240, 830 400, 930 560 S 1050 800, 1030 800"/><path d="M860 0 C 950 250, 910 410, 1010 570 S 1130 800, 1110 800"/>
<ellipse cx="880" cy="380" rx="46" ry="90" stroke-width="1.6"/><ellipse cx="880" cy="380" rx="24" ry="52"/><ellipse cx="880" cy="380" rx="8" ry="20"/></g></svg>""",
    "marcos": """<svg viewBox="0 0 1200 800" preserveAspectRatio="xMaxYMid slice"><g fill="none" stroke="currentColor" opacity=".2">
<rect x="700" y="90" width="380" height="560" stroke-width="10"/><rect x="730" y="120" width="320" height="500" stroke-width="2"/>
<path d="M890 120 V620 M730 370 H1050" stroke-width="6"/><rect x="620" y="40" width="540" height="660" stroke-width="1" stroke-dasharray="4 8"/></g></svg>""",
    "tuberia": """<svg viewBox="0 0 1200 800" preserveAspectRatio="xMaxYMid slice"><g fill="none" stroke="currentColor" opacity=".16" stroke-linecap="round">
<path d="M700 -20 V260 Q700 320 760 320 H1000 Q1060 320 1060 380 V820" stroke-width="34"/><path d="M700 -20 V260 Q700 320 760 320 H1000 Q1060 320 1060 380 V820" stroke-width="2" stroke="#fff" opacity=".0"/>
<path d="M560 820 V560 Q560 500 620 500 H860" stroke-width="20"/><circle cx="880" cy="500" r="26" stroke-width="6"/>
<path d="M300 700 h120 M360 640 v120" stroke-width="4" opacity=".6"/></g><g fill="currentColor" opacity=".12"><path d="M1060 520 c0 0 -26 34 -26 52 a26 26 0 0 0 52 0 c0 -18 -26 -52 -26 -52z"/></g></svg>""",
    "tornillos": """<svg viewBox="0 0 1200 800" preserveAspectRatio="xMaxYMid slice"><defs><pattern id="h" width="120" height="104" patternUnits="userSpaceOnUse"><path d="M30 2 L90 2 L120 52 L90 102 L30 102 L0 52 Z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="60" cy="52" r="16" fill="none" stroke="currentColor" stroke-width="2"/></pattern>
<linearGradient id="hg" x1="0" x2="1"><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient><mask id="hm"><rect width="1200" height="800" fill="url(#hg)"/></mask></defs>
<rect width="1200" height="800" fill="url(#h)" opacity=".16" mask="url(#hm)"/></svg>""",
    "plano": """<svg viewBox="0 0 1200 800" preserveAspectRatio="xMaxYMid slice"><defs><pattern id="g" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="currentColor" stroke-width=".6"/></pattern>
<linearGradient id="pg" x1="0" x2="1"><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient><mask id="pm"><rect width="1200" height="800" fill="url(#pg)"/></mask></defs>
<g mask="url(#pm)"><rect width="1200" height="800" fill="url(#g)" opacity=".18"/><g fill="none" stroke="currentColor" stroke-width="3" opacity=".3"><path d="M640 160 H1120 V640 H880 V440 H640 Z"/><path d="M880 160 V360 M640 440 H780"/><path d="M1000 640 a120 120 0 0 0 120 -120" stroke-width="1.5" stroke-dasharray="5 6"/></g></g></svg>""",
    "platos": """<svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="currentColor" opacity=".14">
<circle cx="960" cy="200" r="230" stroke-width="1.5"/><circle cx="960" cy="200" r="170" stroke-width="1"/><circle cx="960" cy="200" r="168" stroke-width="1" stroke-dasharray="2 9"/>
<circle cx="180" cy="720" r="160" stroke-width="1.5"/><circle cx="180" cy="720" r="110" stroke-width="1"/></g></svg>""",
    "burbujas": """<svg viewBox="0 0 1200 800" preserveAspectRatio="xMaxYMid slice"><g fill="currentColor"><circle cx="950" cy="250" r="230" opacity=".08"/><circle cx="1080" cy="520" r="140" opacity=".07"/><circle cx="780" cy="560" r="80" opacity=".06"/></g>
<g fill="none" stroke="currentColor" opacity=".25"><path d="M930 170 v160 M850 250 h160" stroke-width="18" stroke-linecap="round"/></g></svg>""",
}

import math
_teeth = "".join(
    f'<rect x="{980 + 225 * math.cos(math.radians(a)) - 14:.0f}" y="{260 + 225 * math.sin(math.radians(a)) - 22:.0f}" width="28" height="44" rx="4" transform="rotate({a + 90} {980 + 225 * math.cos(math.radians(a)):.0f} {260 + 225 * math.sin(math.radians(a)):.0f})"/>'
    for a in range(0, 360, 30)
)
ART["engranaje"] = ART["engranaje"].replace("{teeth}", _teeth)

ICON = {
    "llave": '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
    "tijeras": '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12"/>',
    "sierra": '<path d="M3 17 17 3l4 4L7 21H3z"/><path d="m6 14 2 2m1-5 2 2m1-5 2 2"/>',
    "ventana": '<rect x="3" y="3" width="18" height="18" rx="1"/><path d="M12 3v18M3 12h18"/>',
    "gota": '<path d="M12 2.7S5 10 5 15a7 7 0 0 0 14 0c0-5-7-12.3-7-12.3z"/>',
    "herramienta": '<path d="M2 21l7-7m3-11 9 9-3 3-9-9zm-3 6 6 6"/>',
    "casa": '<path d="M3 11 12 3l9 8v10H3z"/><path d="M9 21v-6h6v6"/>',
    "plato": '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/>',
    "cruz": '<path d="M12 4v16M4 12h16"/>',
}

BASE_SECCIONES = lambda serv_eb, serv_t, gal_t, extra=None: [s for s in [
    S("servicios", "Servicios", serv_eb, serv_t),
    extra,
    S("porque", "Por qué nosotros", "Por qué elegirnos", "Lo que nos diferencia"),
    S("banda", None, "", ""),
    S("galeria", "Trabajos", "Galería", gal_t),
    S("resenas", "Opiniones", "Opiniones", "Lo que dicen en Google"),
    S("contacto", "Contacto", "Visítanos", "Horario y cómo llegar"),
] if s]

SECTORES = {
    "taller-mecanico": dict(
        nombre="Taller mecánico", schema="AutoRepair", hero="split", art="engranaje", icon="llave",
        bg="#111315", surface="#1a1d21", surface2="#22262b", text="#f3f3f1", muted="#a9aeb4", accent="#ff8a1f", accent_ink="#141414", line="#2c3137",
        font_display=CONDENSED, font_body=SANS, display_weight=800, display_case="uppercase", display_track="-.01em", radius="6px",
        servicios_estilo="cards", map_filter="grayscale(.6) invert(.9) hue-rotate(180deg)",
        secciones=BASE_SECCIONES("Qué hacemos", "Servicios del taller", "El taller por dentro",
                                 S("proceso", "Cómo trabajamos", "Paso a paso", "Así trabajamos con tu coche")),
        claves=["taller", "mecánic", "auto repair", "automoción", "car repair", "neumático", "chapa", "pintura de coches", "itv", "electricidad del automóvil", "motor"],
        cta_defecto="phone",
    ),
    "peluqueria": dict(
        nombre="Peluquería", schema="HairSalon", hero="full", art="ondas", icon="tijeras",
        bg="#f6f1ec", surface="#fffdfa", surface2="#ece3da", text="#1f1b18", muted="#6a6058", accent="#8a4f3a", accent_ink="#ffffff", line="#e2d7cc",
        font_display=DIDONE, font_body=SANS, display_weight=500, display_case="none", display_track="-.02em", radius="2px",
        servicios_estilo="lista", map_filter="grayscale(.4) sepia(.15)",
        secciones=BASE_SECCIONES("Carta de servicios", "Servicios y precios", "Nuestro trabajo"),
        claves=["peluquer", "perruquer", "hair salon", "salón de belleza", "estilista", "beauty salon", "salon"],
        cta_defecto="reservar",
    ),
    "barberia": dict(
        nombre="Barbería", schema="HairSalon", hero="center", art="rayas", icon="tijeras",
        bg="#141210", surface="#1d1a17", surface2="#26221e", text="#f4ede3", muted="#b8ab99", accent="#d4a72c", accent_ink="#141210", line="#332d27",
        font_display=OLDSTYLE, font_body=SANS, display_weight=700, display_case="uppercase", display_track=".04em", radius="0px",
        servicios_estilo="lista", map_filter="grayscale(1) invert(.88) contrast(.9)",
        secciones=BASE_SECCIONES("Servicios", "Cortes, barba y afeitado", "En la silla"),
        claves=["barber", "barbería", "barberia", "barbershop"],
        cta_defecto="reservar",
    ),
    "carpinteria": dict(
        nombre="Carpintería y ebanistería", schema="HomeAndConstructionBusiness", hero="split", art="veta", icon="sierra",
        bg="#f4eee4", surface="#fffaf2", surface2="#e9dfcf", text="#2a2119", muted="#6b5d4f", accent="#7c4a21", accent_ink="#ffffff", line="#e0d3c0",
        font_display=OLDSTYLE, font_body=SANS, display_weight=600, display_case="none", display_track="-.01em", radius="10px",
        servicios_estilo="cards", map_filter="sepia(.25)",
        secciones=[S("galeria", "Proyectos", "Proyectos", "Trabajos hechos a medida")] + [s for s in BASE_SECCIONES("Qué hacemos", "Trabajos a medida en madera", "", S("proceso", "Cómo trabajamos", "Del encargo a la entrega", "Cómo trabajamos")) if s["id"] != "galeria"],
        claves=["carpinter", "ebanist", "fuster", "madera", "muebles a medida", "montador", "carpentry", "woodwork"],
        cta_defecto="whatsapp",
    ),
    "aluminio": dict(
        nombre="Carpintería de aluminio y metálica", schema="HomeAndConstructionBusiness", hero="split", art="marcos", icon="ventana",
        bg="#eef1f4", surface="#ffffff", surface2="#dfe5eb", text="#14202c", muted="#536170", accent="#1d5c88", accent_ink="#ffffff", line="#d5dde5",
        font_display=GEOMETRIC, font_body=SANS, display_weight=700, display_case="none", display_track="-.02em", radius="4px",
        servicios_estilo="cards", map_filter="grayscale(.5)",
        secciones=BASE_SECCIONES("Productos e instalación", "Ventanas, cerramientos y más", "Instalaciones realizadas",
                                 S("proceso", "Cómo trabajamos", "Del presupuesto a la instalación", "Así trabajamos")),
        claves=["aluminio", "alumini", "pvc", "cerramiento", "metálica", "metalist", "ventanas", "persianas", "cristaler"],
        cta_defecto="whatsapp",
    ),
    "fontaneria-electricidad": dict(
        nombre="Fontanería y electricidad", schema="Plumber", hero="split", art="tuberia", icon="gota",
        bg="#f4f7fb", surface="#ffffff", surface2="#e1e9f3", text="#0f1c2c", muted="#4f5f72", accent="#0b5cad", accent_ink="#ffffff", line="#d6e0eb",
        font_display=GEOMETRIC, font_body=SANS, display_weight=800, display_case="none", display_track="-.02em", radius="14px",
        servicios_estilo="cards", map_filter="none",
        secciones=[S("banda", None, "", "")] + [s for s in BASE_SECCIONES("Servicios", "Qué podemos arreglarte", "Trabajos realizados",
                                 S("proceso", "Cómo trabajamos", "Rápido y claro", "Así trabajamos")) if s["id"] != "banda"],
        claves=["fontaner", "lampist", "plumber", "electricista", "electrician", "instalacion", "instal·lacion", "calefacción", "gas", "desatasc"],
        cta_defecto="phone",
    ),
    "ferreteria": dict(
        nombre="Ferretería", schema="HardwareStore", hero="split", art="tornillos", icon="herramienta",
        bg="#fbf8f1", surface="#ffffff", surface2="#f0e9d8", text="#1c1c1c", muted="#5c5a55", accent="#c62828", accent_ink="#ffffff", line="#e6dfcf",
        font_display=CONDENSED, font_body=SANS, display_weight=800, display_case="uppercase", display_track="0", radius="8px",
        servicios_estilo="cards", map_filter="none",
        secciones=BASE_SECCIONES("Qué encontrarás", "Secciones de la tienda", "La tienda"),
        claves=["ferreter", "ferreteria", "hardware store", "suministros industriales", "bricolaje", "drogueria"],
        cta_defecto="phone",
    ),
    "reformas": dict(
        nombre="Reformas", schema="GeneralContractor", hero="split", art="plano", icon="casa",
        bg="#f3f2ee", surface="#ffffff", surface2="#e4e1d8", text="#1b1a17", muted="#5d5a52", accent="#9a3412", accent_ink="#ffffff", line="#dcd8cc",
        font_display=GEOMETRIC, font_body=SANS, display_weight=700, display_case="none", display_track="-.02em", radius="4px",
        servicios_estilo="cards", map_filter="grayscale(.5)",
        secciones=BASE_SECCIONES("Qué reformamos", "Reformas integrales y parciales", "Antes y después",
                                 S("proceso", "Cómo trabajamos", "Sin sorpresas", "Cómo es una reforma con nosotros")),
        claves=["reforma", "construcci", "contratista", "general contractor", "albañil", "obras", "pintor", "interiorismo"],
        cta_defecto="whatsapp",
    ),
    "restauracion": dict(
        nombre="Restaurante / cafetería", schema="Restaurant", hero="full", art="platos", icon="plato",
        bg="#17130f", surface="#211b16", surface2="#2a231c", text="#f7efe4", muted="#bfae98", accent="#e3a857", accent_ink="#17130f", line="#3a3027",
        font_display=DIDONE, font_body=SANS, display_weight=500, display_case="none", display_track="-.01em", radius="18px",
        servicios_estilo="lista", map_filter="grayscale(1) invert(.88) sepia(.2)",
        secciones=BASE_SECCIONES("La carta", "Nuestra carta", "El local y los platos"),
        claves=["restaurante", "restaurant", "bar", "cafetería", "cafeteria", "café", "hamburgues", "pizzer", "tapas", "panader", "pastel", "bakery", "brasería"],
        cta_defecto="reservar",
    ),
    "clinica": dict(
        nombre="Clínica dental / fisioterapia", schema="MedicalClinic", hero="split", art="burbujas", icon="cruz",
        bg="#f6fafa", surface="#ffffff", surface2="#e2efee", text="#10272b", muted="#4c6266", accent="#0f6e66", accent_ink="#ffffff", line="#d6e6e4",
        font_display=GEOMETRIC, font_body=SANS, display_weight=600, display_case="none", display_track="-.02em", radius="20px",
        servicios_estilo="cards", map_filter="grayscale(.3)",
        secciones=BASE_SECCIONES("Tratamientos", "Tratamientos", "La clínica",
                                 S("proceso", "Primera visita", "Tu primera visita", "Cómo es la primera visita")),
        claves=["dental", "dentist", "odontolog", "fisioterap", "physio", "clínica", "clinica", "podolog", "óptica", "psicolog", "estética", "centro médico"],
        cta_defecto="reservar",
    ),
}

ORDEN = list(SECTORES.keys())


def detectar_sector(texto):
    """Devuelve (sector_id, palabra_clave) a partir de la categoría de Google Maps o del nombre.
    Si nada coincide → (None, None): el flujo marca el sector POR VERIFICAR y decide a mano."""
    t = (texto or "").lower()
    # De lo más específico a lo más genérico ("taller" aparece en carpinterías, por eso va al final)
    prioridad = ["barberia", "peluqueria", "aluminio", "carpinteria", "fontaneria-electricidad",
                 "ferreteria", "clinica", "reformas", "restauracion", "taller-mecanico"]
    for sid in prioridad:
        for k in SECTORES[sid]["claves"]:
            if k in t:
                return sid, k
    return None, None
