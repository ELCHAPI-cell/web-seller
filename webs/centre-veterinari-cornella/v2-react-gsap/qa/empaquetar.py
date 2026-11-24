"""Junta los fotogramas en hojas de recorrido y comprime las capturas (lo llama revisar.py al terminar)."""
import os, json, pathlib
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
D = pathlib.Path(__file__).resolve().parent

def empaquetar():
    for tag in ["375-movimiento", "375-reducido", "1440-movimiento", "1440-reducido"]:
        fs = sorted(D.glob(f"_f_{tag}_*.png"), key=lambda p: int(p.stem.rsplit("_", 1)[1]))
        if not fs: continue
        ims = [Image.open(f).convert("RGB") for f in fs]
        ims = [i.resize((i.width // 2, i.height // 2)) for i in ims]
        cols = 5 if tag.startswith("375") else 2
        W, H = ims[0].size; rows = (len(ims) + cols - 1) // cols
        S = Image.new("RGB", (cols * W + (cols - 1) * 8, rows * H + (rows - 1) * 8), "#111")
        for k, im in enumerate(ims): S.paste(im, ((k % cols) * (W + 8), (k // cols) * (H + 8)))
        S.save(D / f"recorrido-{tag}.webp", quality=80)
        for f in fs: f.unlink()
    for f in D.glob("*.png"):
        im = Image.open(f).convert("RGB")
        if im.width > 1000 and f.name.startswith("375"): im = im.resize((im.width // 2, im.height // 2))
        (im.save(f.with_suffix(".jpg"), quality=78) if im.height > 16000 else im.save(f.with_suffix(".webp"), quality=78))
        f.unlink()
    r = D / "resultado.json"
    if r.exists():
        data = json.loads(r.read_text())
        for x in data: x.pop("fotogramas", None)
        r.write_text(json.dumps(data, ensure_ascii=False, indent=1))

if __name__ == "__main__":
    empaquetar()
