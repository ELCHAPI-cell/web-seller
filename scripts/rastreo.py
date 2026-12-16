#!/usr/bin/env python3
"""Rastreo completo de la web de un negocio (Fábrica, CAMINO A): sitemap + todos los enlaces internos hasta no encontrar
páginas nuevas (límite 300). Por página: título, descripción, texto completo, encabezados, imágenes (tamaño real y alt),
vídeos, formularios, botones/acciones (tel, WhatsApp, email, reservas), enlaces externos, PDF; capturas a 375 y 1440.
Descarga las imágenes del cliente en su tamaño original (Wix: sin el /v1/fill/…).

Uso: python3 scripts/rastreo.py https://www.ejemplo.es webs/<negocio>/analisis
Salida: <salida>/paginas.json, <salida>/capturas/<n>-375.jpg|-1440.jpg, <salida>/imagenes/, <salida>/RESUMEN-RASTREO.md"""
import asyncio, json, pathlib, re, sys, urllib.parse, urllib.request, hashlib
from playwright.async_api import async_playwright
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from _chrome import ruta_chrome  # noqa: E402

INICIO, SALIDA = sys.argv[1].rstrip("/"), pathlib.Path(sys.argv[2])
LIMITE = 300
(SALIDA / "capturas").mkdir(parents=True, exist_ok=True); (SALIDA / "imagenes").mkdir(exist_ok=True)
DOM = urllib.parse.urlparse(INICIO).netloc.replace("www.", "")
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131 Safari/537.36"

EXTRAE = r"""() => {
  const abs = (u) => { try { return new URL(u, location.href).href } catch { return u } };
  const txt = (e) => (e.innerText || '').replace(/\s+/g, ' ').trim();
  const imgs = [...document.querySelectorAll('img')].map(i => ({ src: i.currentSrc || i.src, alt: i.alt || '', ancho: i.naturalWidth, alto: i.naturalHeight, visible_w: Math.round(i.getBoundingClientRect().width) })).filter(i => i.src && !i.src.startsWith('data:'));
  const fondos = [...document.querySelectorAll('*')].map(e => getComputedStyle(e).backgroundImage).filter(b => b && b.startsWith('url(')).map(b => b.slice(5, -2));
  const enlaces = [...document.querySelectorAll('a[href]')].map(a => ({ href: abs(a.getAttribute('href')), texto: txt(a).slice(0, 80) }));
  return {
    url: location.href, titulo: document.title, descripcion: (document.querySelector('meta[name=description]') || {}).content || '',
    idioma: document.documentElement.lang, h: [...document.querySelectorAll('h1,h2,h3,h4')].map(h => h.tagName + ': ' + txt(h)).filter(x => x.length > 4),
    texto: txt(document.body), imagenes: imgs, fondos: [...new Set(fondos)],
    videos: [...document.querySelectorAll('video, iframe')].map(v => v.src || (v.querySelector('source') || {}).src || '').filter(Boolean),
    formularios: [...document.querySelectorAll('form')].map(f => [...f.querySelectorAll('input,textarea,select')].map(i => i.name || i.placeholder || i.type)),
    botones: [...document.querySelectorAll('button, a[role=button], [data-testid*=button] a, a[class*=button]')].map(txt).filter(Boolean).slice(0, 40),
    enlaces, schema: [...document.querySelectorAll('script[type="application/ld+json"]')].map(s => s.textContent.slice(0, 4000)),
  };
}"""


def interna(u):
    p = urllib.parse.urlparse(u)
    return p.scheme in ("http", "https") and p.netloc.replace("www.", "") == DOM


def limpia(u):
    p = urllib.parse.urlparse(u)
    return urllib.parse.urlunparse((p.scheme, p.netloc, p.path.rstrip("/") or "/", "", "", ""))


def original_wix(src):
    m = re.match(r"(https://static\.wixstatic\.com/media/[^/]+)", src)
    return m.group(1) if m else src


def sitemap():
    urls = set()
    def lee(u):
        try:
            x = urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": UA}), timeout=15).read().decode("utf8", "ignore")
        except Exception:
            return
        for loc in re.findall(r"<loc>([^<]+)</loc>", x):
            (lee(loc) if loc.endswith(".xml") else urls.add(limpia(loc)))
    lee(INICIO + "/sitemap.xml")
    return urls


async def main():
    cola = [limpia(INICIO)] + sorted(sitemap() - {limpia(INICIO)})
    vistas, paginas, pdfs, externos, acciones = set(), [], set(), {}, {}
    async with async_playwright() as pw:
        b = await pw.chromium.launch(executable_path=ruta_chrome(), args=["--no-sandbox"])
        ctx_d = await b.new_context(viewport={"width": 1440, "height": 900}, user_agent=UA, locale="es-ES")
        ctx_m = await b.new_context(viewport={"width": 375, "height": 812}, is_mobile=True, has_touch=True, device_scale_factor=2, locale="es-ES")
        while cola and len(vistas) < LIMITE:
            u = cola.pop(0)
            if u in vistas:
                continue
            vistas.add(u)
            n = len(vistas)
            pg = await ctx_d.new_page(); errs = []
            pg.on("pageerror", lambda e: errs.append(str(e)))
            try:
                r = await pg.goto(u, wait_until="load", timeout=45000); await pg.wait_for_timeout(1500)   # Wix nunca queda en reposo de red
            except Exception as e:
                paginas.append({"url": u, "error": str(e)[:200]}); await pg.close(); continue
            for y in range(0, 20000, 700):   # cargar imágenes perezosas
                await pg.evaluate(f"window.scrollTo(0,{y})"); await pg.wait_for_timeout(80)
                if y > await pg.evaluate("document.documentElement.scrollHeight"): break
            await pg.wait_for_timeout(800)
            d = await pg.evaluate(EXTRAE)
            d.update(n=n, estado=r.status if r else None, errores_consola=errs[:5])
            await pg.evaluate("window.scrollTo(0,0)"); await pg.wait_for_timeout(300)
            await pg.screenshot(path=str(SALIDA / "capturas" / f"{n:03d}-1440.jpg"), full_page=True, type="jpeg", quality=55)
            await pg.close()
            pm = await ctx_m.new_page()
            try:
                await pm.goto(u, wait_until="load", timeout=45000); await pm.wait_for_timeout(1500)
                for y in range(0, 30000, 600):
                    await pm.evaluate(f"window.scrollTo(0,{y})"); await pm.wait_for_timeout(60)
                    if y > await pm.evaluate("document.documentElement.scrollHeight"): break
                await pm.evaluate("window.scrollTo(0,0)"); await pm.wait_for_timeout(300)
                d["movil_desborde"] = await pm.evaluate("document.documentElement.scrollWidth > innerWidth + 1")
                await pm.screenshot(path=str(SALIDA / "capturas" / f"{n:03d}-375.jpg"), full_page=True, type="jpeg", quality=50)
            except Exception as e:
                d["movil_error"] = str(e)[:120]
            await pm.close()
            for e in d["enlaces"]:
                h = e["href"]
                if h.startswith(("tel:", "mailto:")) or any(k in h for k in ("wa.me", "whatsapp", "doctoralia", "booking", "reserv", "cita")):
                    acciones.setdefault(h, set()).add(u)
                elif h.lower().endswith(".pdf"):
                    pdfs.add(h)
                elif interna(h):
                    c = limpia(h)
                    if c not in vistas and c not in cola and not re.search(r"\.(jpg|png|webp|zip)$", c, re.I):
                        cola.append(c)
                elif h.startswith("http"):
                    externos.setdefault(h, set()).add(u)
            paginas.append(d)
            print(f"{n:3d} {d['estado']} {u}  · {len(d['imagenes'])} img · {len(d['texto'])} car.")
        await b.close()
    # imágenes originales del cliente
    vistas_img = {}
    for p in paginas:
        for i in p.get("imagenes", []) + [{"src": f, "alt": ""} for f in p.get("fondos", [])]:
            o = original_wix(i["src"])
            if "wixstatic.com/media" in o or interna(o):
                vistas_img.setdefault(o, {"alt": i.get("alt", ""), "paginas": set()})["paginas"].add(p["url"])
    descargadas = []
    for o, info in vistas_img.items():
        ext = (re.search(r"\.(jpe?g|png|webp|gif|svg)", o, re.I) or [None, "jpg"])[1].lower()
        nombre = hashlib.md5(o.encode()).hexdigest()[:10] + "." + ext
        try:
            data = urllib.request.urlopen(urllib.request.Request(o, headers={"User-Agent": UA}), timeout=30).read()
            (SALIDA / "imagenes" / nombre).write_bytes(data)
            descargadas.append({"archivo": nombre, "origen": o, "alt": info["alt"], "kb": len(data) // 1024, "paginas": sorted(info["paginas"])})
        except Exception as e:
            descargadas.append({"archivo": None, "origen": o, "error": str(e)[:80], "paginas": sorted(info["paginas"])})
    res = {"inicio": INICIO, "paginas": paginas, "pdfs": sorted(pdfs), "acciones": {k: sorted(v) for k, v in acciones.items()},
           "externos": {k: sorted(v) for k, v in externos.items()}, "imagenes": descargadas, "limite_alcanzado": len(vistas) >= LIMITE}
    (SALIDA / "paginas.json").write_text(json.dumps(res, ensure_ascii=False, indent=1))
    md = [f"# Rastreo de {INICIO}", "", f"- Páginas: {len(paginas)} (límite {LIMITE}{' — ALCANZADO' if res['limite_alcanzado'] else ''})",
          f"- Imágenes originales descargadas: {sum(1 for x in descargadas if x['archivo'])} de {len(descargadas)}", f"- PDF: {len(pdfs)}",
          "", "## Acciones (tel, email, WhatsApp, reservas)", *[f"- {k} — en {len(v)} páginas" for k, v in res["acciones"].items()],
          "", "## Enlaces externos", *[f"- {k}" for k in res["externos"]], "", "## Páginas", *[f"- {p.get('n')}. [{p.get('titulo', '')}]({p['url']}) · {len(p.get('texto', ''))} car." for p in paginas]]
    (SALIDA / "RESUMEN-RASTREO.md").write_text("\n".join(md) + "\n")
    print("listo:", len(paginas), "páginas,", len(descargadas), "imágenes")

asyncio.run(main())
