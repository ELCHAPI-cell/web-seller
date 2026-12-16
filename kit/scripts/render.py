#!/usr/bin/env python3
"""npm run render — todas las versiones del protagonista desde la MISMA escena (método LowCort, fase 6).

Lee src/escenas.json y src/protagonista-config.js (a través de render.html) y escribe en public/render/:
  poster-d.webp / poster-m.webp        primer momento de la portada (se ve al instante; el 3D llega después)
  fot-d-00..23 / fot-m-00..23.webp     24 fotogramas (móviles lentos): el progreso 0→1 con las poses de las escenas
  fija-<escena>-d / -m.webp            imagen fija por escena (movimiento reducido)
  galeria-1..4.webp                    renders para galería — marcar en la web como [RENDER 3D]
  anclas.json                          dónde cae cada parte en cada imagen (etiquetas y líneas sin 3D)
Si cambia el protagonista o una escena: se vuelve a ejecutar y todo queda coherente."""
import asyncio, base64, io, json, pathlib, sys
from PIL import Image
from playwright.async_api import async_playwright
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from _chrome import ruta_chrome  # noqa: E402
from servidor import servidor, ROOT  # noqa: E402

OUT = ROOT / "public" / "render"; OUT.mkdir(parents=True, exist_ok=True)
ESC = json.loads((ROOT / "src" / "escenas.json").read_text())["escenas"]
N = 24
BASE = dict(cx=0.5, cy=0.5, alto=0.42, yaw=0, elev=9, fy=0)
TAM = {"d": (1600, 900), "m": (720, 1560)}


def pose(e, t):
    v = dict(BASE, **e.get("pose", {}))
    if t == "m":
        v.update(e.get("poseMovil", {}))
    return v


def pose_en(p, t):
    """Pose interpolada según el progreso (las escenas ordenadas por progreso)."""
    es = sorted(ESC, key=lambda e: e.get("progreso", 0))
    if p <= es[0].get("progreso", 0):
        return pose(es[0], t)
    for a, b in zip(es, es[1:]):
        pa, pb = a.get("progreso", 0), b.get("progreso", 0)
        if pa <= p <= pb and pb > pa:
            k = (p - pa) / (pb - pa); k = k * k * (3 - 2 * k)
            va, vb = pose(a, t), pose(b, t)
            return {c: va[c] + (vb[c] - va[c]) * k for c in BASE}
    return pose(es[-1], t)


def guarda(res, nombre, q, ancho=None):
    im = Image.open(io.BytesIO(base64.b64decode(res["img"].split(",", 1)[1]))).convert("RGB")
    if ancho and im.width > ancho:
        im = im.resize((ancho, round(im.height * ancho / im.width)), Image.LANCZOS)
    im.save(OUT / nombre, "WEBP", quality=q, method=6)
    return (OUT / nombre).stat().st_size // 1024


async def main():
    anclas = {}
    with servidor("dev") as url:
        async with async_playwright() as pw:
            b = await pw.chromium.launch(executable_path=ruta_chrome(), args=["--no-sandbox", "--use-angle=metal", "--ignore-gpu-blocklist", "--enable-unsafe-swiftshader"])
            pg = await b.new_page(viewport={"width": 1600, "height": 1600})
            errs = []
            pg.on("pageerror", lambda e: errs.append(str(e)))
            pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
            await pg.goto(url + "/render.html")
            await pg.wait_for_function("window.listo === true", timeout=30000)

            async def r(nombre, o, q=70, ancho=None):
                res = await pg.evaluate("(o) => window.render(o)", o)
                anclas[nombre] = {"pose": {k: o[k] for k in BASE}, "partes": res["partes"]}
                return guarda(res, nombre, q, ancho)

            for t, (w, h) in TAM.items():
                part = 12000 if t == "d" else 4000
                e0 = ESC[0]
                print(f"poster-{t}", await r(f"poster-{t}.webp", dict(pose(e0, t), p=e0.get("progreso", 0), w=w, h=h, particulas=part, bloom=t == "d"), 72), "KB")
                tot = 0
                for i in range(N):
                    p = i / (N - 1)
                    tot += await r(f"fot-{t}-{i:02d}.webp", dict(pose_en(p, t), p=p, w=w, h=h, particulas=part, bloom=t == "d"), 56)
                print(f"fotogramas {t}: {N}, {tot} KB")
                for e in ESC:
                    print(f"fija {e['id']}-{t}", await r(f"fija-{e['id']}-{t}.webp", dict(pose(e, t), p=e.get("progreso", 0), w=w, h=h, particulas=part, bloom=t == "d"), 66, 900), "KB")
            gal = [dict(p=0.9, yaw=-0.2, elev=9, alto=0.6), dict(p=0.6, yaw=0.7, elev=14, alto=0.55), dict(p=0.4, yaw=0.3, elev=36, alto=0.6), dict(p=1, yaw=2.6, elev=12, alto=0.55)]
            for k, g in enumerate(gal, 1):
                print(f"galeria-{k}", await r(f"galeria-{k}.webp", dict(BASE, **g, w=1600, h=1600, particulas=12000), 74, 1200), "KB")
            await b.close()
    (OUT / "anclas.json").write_text(json.dumps(anclas, separators=(",", ":")))
    errs = [e for e in errs if "404" not in e]
    if errs:
        print("ERRORES:", errs); sys.exit(1)
    print("render listo en public/render/")

asyncio.run(main())
