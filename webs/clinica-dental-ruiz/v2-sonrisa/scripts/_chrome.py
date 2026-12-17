"""Encuentra el navegador para las capturas, en Mac, Linux o GitHub Actions.
Orden: variable CHROME_PATH → Chrome instalado → Chromium de Playwright (None)."""
import os, shutil

CANDIDATOS = [
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",  # Mac
    "/usr/bin/google-chrome",                                         # Linux / GitHub Actions
    "/usr/bin/google-chrome-stable",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
]


def ruta_chrome():
    p = os.environ.get("CHROME_PATH")
    if p and os.path.exists(p):
        return p
    for c in CANDIDATOS:
        if os.path.exists(c):
            return c
    return shutil.which("google-chrome") or shutil.which("chromium")  # None → Chromium de Playwright


def lanzar(p):
    ruta = ruta_chrome()
    kw = {"args": ["--no-sandbox"]}
    if ruta:
        kw["executable_path"] = ruta
    return p.chromium.launch(**kw)
