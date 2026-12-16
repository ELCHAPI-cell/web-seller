"""Arranca el servidor de desarrollo de Vite (para render y laboratorio) o el de vista previa (dist/) y lo para al salir."""
import contextlib, subprocess, time, urllib.request, pathlib, os, signal

ROOT = pathlib.Path(__file__).resolve().parent.parent


@contextlib.contextmanager
def servidor(modo="dev", puerto=5199):
    cmd = ["npx", "vite", "--port", str(puerto), "--strictPort", "--host", "127.0.0.1"] if modo == "dev" else \
          ["npx", "vite", "preview", "--port", str(puerto), "--strictPort", "--host", "127.0.0.1"]
    p = subprocess.Popen(cmd, cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True)
    url = f"http://127.0.0.1:{puerto}"
    try:
        for _ in range(80):
            try:
                urllib.request.urlopen(url, timeout=1); break
            except Exception:
                time.sleep(0.25)
        else:
            raise RuntimeError(f"el servidor {modo} no arrancó en {url}")
        yield url
    finally:
        with contextlib.suppress(Exception):
            os.killpg(p.pid, signal.SIGTERM)
