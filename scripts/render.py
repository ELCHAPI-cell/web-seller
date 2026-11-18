#!/usr/bin/env python3
"""Rellena una plantilla de sector con los datos de un negocio.

Uso:  python3 render.py datos.json salida.html
El JSON indica "sector" (id de sectores.py). Ver datos-ejemplo/ para el formato.
Los textos con [POR VERIFICAR: …] / [PENDIENTE CLIENTE: …] se resaltan en la web.
"""
import json, re, sys, html, pathlib
from markupsafe import Markup
import jinja2

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "plantillas"))
import sectores as SX  # noqa: E402

PEND_RE = re.compile(r"(\[(?:POR VERIFICAR|PENDIENTE CLIENTE|FOTO IA)[^\]]*\])")


def pend(v):
    if v is None:
        return ""
    parts = PEND_RE.split(str(v))
    out = []
    for p in parts:
        if PEND_RE.fullmatch(p):
            out.append(f'<span class="pend">{html.escape(p)}</span>')
        else:
            out.append(html.escape(p))
    return Markup("".join(out))


def limpio(v):
    return bool(v) and "[" not in str(v)


def schema_ld(d, cfg):
    n = d["negocio"]
    s = {"@context": "https://schema.org", "@type": d.get("schema_type") or cfg["schema"], "name": n["nombre"]}
    if limpio(n.get("direccion")):
        s["address"] = {"@type": "PostalAddress", "streetAddress": n.get("calle") or n["direccion"],
                        "addressLocality": n.get("municipio"), "addressRegion": n.get("provincia", "Barcelona"),
                        "addressCountry": "ES"}
        if n.get("cp"):
            s["address"]["postalCode"] = n["cp"]
    if limpio(n.get("telefono_e164")):
        s["telephone"] = n["telefono_e164"]
    if limpio(n.get("email")):
        s["email"] = n["email"]
    if n.get("url"):
        s["url"] = n["url"]
    if n.get("maps_url"):
        s["hasMap"] = n["maps_url"]
    if n.get("geo"):
        s["geo"] = {"@type": "GeoCoordinates", "latitude": n["geo"][0], "longitude": n["geo"][1]}
    if d.get("schema_horas"):
        s["openingHoursSpecification"] = [
            {"@type": "OpeningHoursSpecification", "dayOfWeek": h["dias"], "opens": h["abre"], "closes": h["cierra"]}
            for h in d["schema_horas"]]
    redes = [r["url"] for r in n.get("redes", []) if r.get("url")]
    if redes:
        s["sameAs"] = redes
    if d.get("servicios"):
        items = [it["nombre"] for g in d["servicios"] for it in g["items"] if limpio(it.get("nombre"))]
        if items:
            s["makesOffer"] = [{"@type": "Offer", "itemOffered": {"@type": "Service", "name": x}} for x in items[:20]]
    # Nunca se incluye aggregateRating: Google no admite reseñas autopublicadas en la web del propio negocio.
    return json.dumps(s, ensure_ascii=False, indent=1).replace("</", "<\\/")


def render(d):
    cfg = dict(SX.SECTORES[d["sector"]])
    cfg["id"] = d["sector"]
    cfg["version"] = SX.VERSION
    cfg["hero_art"] = SX.ART[cfg["art"]]
    cfg["service_icon"] = SX.ICON[cfg["icon"]]
    if d.get("secciones"):  # orden personalizado opcional
        by = {s["id"]: s for s in cfg["secciones"]}
        cfg["secciones"] = [by[i] for i in d["secciones"] if i in by]
    # La configuración de diseño es nuestra (de confianza): no se escapa dentro de <style>
    cfg = {k: (Markup(v) if isinstance(v, str) else v) for k, v in cfg.items()}
    n = d["negocio"]
    n.setdefault("iniciales", "".join(w[0] for w in re.findall(r"[A-Za-zÀ-ÿ0-9]+", n["nombre"])[:2]).upper())
    n.setdefault("redes", [])
    env = jinja2.Environment(loader=jinja2.FileSystemLoader(str(ROOT / "plantillas")), autoescape=True,
                             undefined=jinja2.ChainableUndefined, trim_blocks=True, lstrip_blocks=True)
    env.filters["pend"] = pend
    tpl = env.get_template("base.html.j2")
    return tpl.render(d=d, c=cfg, schema=Markup(schema_ld(d, cfg)))


if __name__ == "__main__":
    data = json.loads(pathlib.Path(sys.argv[1]).read_text(encoding="utf-8"))
    out = render(data)
    pathlib.Path(sys.argv[2]).write_text(out, encoding="utf-8")
    print(f"OK {sys.argv[2]} ({len(out)//1024} KB)")
