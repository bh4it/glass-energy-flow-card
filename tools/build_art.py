"""Bilder für den Himmel der App-Ansicht in die Karte einbetten (eine Datei, kein Nachladen).

  ~/.scout/hawsvenv/bin/python tools/build_art.py

Liest art/clouds/*.webp (aus tools/clouds.py) und art/moon/moon.jpg (NASA SVS „Moon Phase and
Libration, 2026“, Vollmond 24.11.2026, gemeinfrei) und schreibt sie als data:-URLs zwischen
/*@ART@*/ … /*@ART_END@*/ in dist/glass-energy-flow-card.js.
"""
import base64, io, pathlib, re
import numpy as np
import sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import meteocons
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
ART = ROOT / "art"
DIST = ROOT / "dist" / "glass-energy-flow-card.js"


def webp_url(img, q=82):
    buf = io.BytesIO(); img.save(buf, "WEBP", quality=q, method=6)
    return "data:image/webp;base64," + base64.b64encode(buf.getvalue()).decode()


def moon():
    im = Image.open(ART / "moon" / "moon.jpg").convert("RGB")
    a = np.asarray(im).astype(np.float32)
    lum = a.max(axis=2)
    ys, xs = np.nonzero(lum > 18)
    cx, cy = (xs.min() + xs.max()) / 2, (ys.min() + ys.max()) / 2
    r = max(xs.max() - xs.min(), ys.max() - ys.min()) / 2
    box = (int(cx - r), int(cy - r), int(cx + r), int(cy + r))
    im = im.crop(box).resize((160, 160), Image.LANCZOS)
    yy, xx = np.mgrid[0:160, 0:160]
    d = np.hypot(xx - 79.5, yy - 79.5)
    alpha = np.clip((80 - d) / 1.2, 0, 1) * 255                          # runde, leicht weiche Kante
    rgba = np.dstack([np.asarray(im), alpha]).astype(np.uint8)
    return webp_url(Image.fromarray(rgba, "RGBA"), 86)


def main():
    clouds = [webp_url(Image.open(p)) for p in sorted((ART / "clouds").glob("*.png"))]
    js = (f"  /*@ART@*/\n  // Himmel der App-Ansicht: gerechnete Volumen-Wolken (tools/clouds.py) und ein NASA-Mondfoto (gemeinfrei)\n"
          f"  const APP_CLOUDS = {clouds!r};\n  const APP_MOON = {moon()!r};\n  // Wettersymbole: Meteocons von Bas Milius (MIT), animierte SVGs\n  {meteocons.js(ART / 'meteocons', 'APP_WX')}\n  /*@ART_END@*/")
    src = DIST.read_text()
    if "/*@ART@*/" in src:
        src = re.sub(r"  /\*@ART@\*/.*?/\*@ART_END@\*/", lambda m: js, src, flags=re.S)
    else:
        anchor = re.search(r"\n  const CARD_VERSION = [^\n]*\n", src)
        src = src[:anchor.end()] + js + "\n" + src[anchor.end():]
    DIST.write_text(src)
    print(f"{len(clouds)} Wolken, Mond – {len(js) // 1024} KB eingebettet")


if __name__ == "__main__":
    main()
