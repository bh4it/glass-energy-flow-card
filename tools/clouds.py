"""Realistische Wolken-Sprites berechnen (lizenzfrei, keine Fotos): echtes Volumen-Rendering.

  ~/.scout/hawsvenv/bin/python tools/clouds.py [ausgabe-ordner]

Wie in Render-Programmen: Die Wolke ist ein 3D-Dichtefeld (Grundform aus weichen Ballen mit
flacher Unterseite, ausgefressen von 3D-Worley- und Perlin-artigem Rauschen = „Blumenkohl“).
Licht von oben links wird durch das Volumen geschickt (Beer-Lambert + Powder-Effekt für dunkle
Falten), dazu blaues Himmelslicht von oben. Dann wird von vorn durch das Volumen geschaut und
Farbe + Deckkraft aufsummiert. Ausgabe: WebP mit Alpha (für die Karte) und PNG (zum Ansehen).
"""
import io, pathlib, sys
import numpy as np
from PIL import Image
from scipy import ndimage
from scipy.spatial import cKDTree

OUT = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else pathlib.Path(__file__).resolve().parent.parent / "art" / "clouds"


def value_fbm(shape, rng, base=6, octaves=5, gain=0.5):
    """3D-Rauschen: grobe Zufallsgitter weich vergrößert und überlagert (0..1)."""
    out, amp, tot = np.zeros(shape, np.float32), 1.0, 0.0
    for o in range(octaves):
        g = [max(3, int(s / shape[0] * base * 2 ** o) + 2) for s in shape]
        small = rng.random(g).astype(np.float32)
        out += amp * ndimage.zoom(small, [s / gs for s, gs in zip(shape, g)], order=3, mode="grid-wrap", grid_mode=True)[:shape[0], :shape[1], :shape[2]]
        tot += amp; amp *= gain
    return np.clip(out / tot, 0, 1)


def worley(shape, n, rng, res=4):
    """Invertiertes 3D-Worley-Rauschen (runde Quellungen), grob gerechnet und vergrößert."""
    sm = [max(4, s // res) for s in shape]
    pts = rng.random((n, 3)) * np.array(sm)
    grid = np.stack(np.meshgrid(*[np.arange(s) + 0.5 for s in sm], indexing="ij"), -1).reshape(-1, 3)
    d, _ = cKDTree(pts).query(grid)
    d = d.reshape(sm) / (np.prod(sm) / n) ** (1 / 3)
    w = 1 - np.clip(d, 0, 1)
    return ndimage.zoom(w.astype(np.float32), [s / q for s, q in zip(shape, sm)], order=1)[:shape[0], :shape[1], :shape[2]]


def render(kind, seed, X=560, Y=280, Z=170):
    rng = np.random.default_rng(seed)
    x = np.linspace(0, 1, X, dtype=np.float32)[:, None, None]
    y = np.linspace(0, 1, Y, dtype=np.float32)[None, :, None]           # 0 = oben
    z = np.linspace(0, 1, Z, dtype=np.float32)[None, None, :]
    asp = Y / X
    shape = np.zeros((X, Y, Z), np.float32)
    if kind in ("cumulus", "wide"):
        base = 0.78
        blobs = [(0.12, 0.66, 0.12), (0.26, 0.58, 0.16), (0.42, 0.5, 0.18), (0.58, 0.56, 0.17), (0.74, 0.5, 0.16), (0.88, 0.64, 0.12), (0.5, 0.38, 0.13), (0.33, 0.44, 0.12)] if kind == "wide" else [(0.24, 0.62, 0.16), (0.40, 0.48, 0.21), (0.56, 0.40, 0.24), (0.72, 0.55, 0.18), (0.84, 0.66, 0.12), (0.48, 0.26, 0.15), (0.62, 0.24, 0.12)]
        for bx, by, r in blobs:
            bx += rng.uniform(-0.03, 0.03); by += rng.uniform(-0.03, 0.03)
            d2 = ((x - bx) / r) ** 2 + ((y - by) * asp / r * 1.6) ** 2 + ((z - 0.5) / (r * 2.2)) ** 2
            shape = np.maximum(shape, np.exp(-d2 * 1.6))
    else:
        # Schicht-/Regenwolke: viele flache Ballen dicht nebeneinander, unruhige Oberkante
        base = 0.8
        n = 16
        for i in range(n):
            bx = 0.05 + 0.9 * i / (n - 1) + rng.uniform(-0.02, 0.02)
            r = rng.uniform(0.07, 0.11) * (1.0 - 0.35 * abs(bx - 0.5) * 2)
            by = 0.62 + rng.uniform(-0.04, 0.03)
            d2 = ((x - bx) / r) ** 2 + ((y - by) * asp / r * 2.4) ** 2 + ((z - 0.5) / 0.3) ** 2
            shape = np.maximum(shape, np.exp(-d2 * 1.4))
        for _ in range(7):                                  # einzelne Quellungen obenauf
            bx = rng.uniform(0.15, 0.85); r = rng.uniform(0.05, 0.08)
            d2 = ((x - bx) / r) ** 2 + ((y - 0.5) * asp / r * 2.0) ** 2 + ((z - 0.5) / 0.25) ** 2
            shape = np.maximum(shape, np.exp(-d2 * 1.6))
    shape *= np.clip((base - y) / 0.04, 0, 1)                         # flache Unterseite
    w1 = worley((X, Y, Z), 220 if kind == "cumulus" else 320, rng, res=4)
    w2 = worley((X, Y, Z), 1400, rng, res=3)
    fb = value_fbm((X, Y, Z), rng, base=10, octaves=4)
    billow = 0.55 * w1 + 0.25 * w2 + 0.2 * fb
    dens = np.clip((shape - (1 - billow) * (0.5 if kind == "stratus" else 0.62)) * 4.0, 0, 1)
    sigma = {"cumulus": 9.0, "wide": 9.0, "stratus": 7.0, "rain": 10.0}[kind]
    # Licht von oben links: Volumen scheren, entlang y aufsummieren, zurückscheren
    shear = 0.45
    tau = np.empty_like(dens)
    acc = np.zeros((X, Z), np.float32)
    for j in range(Y):
        sh = int(round(j * shear))
        layer = np.roll(dens[:, j, :], sh, 0)
        acc += layer
        tau[:, j, :] = np.roll(acc, -sh, 0)
    tau *= sigma / Y * 2.2
    direct = np.exp(-tau) * (1 - np.exp(-tau * 2.5))                   # Beer-Lambert + Powder (dunkle Falten)
    direct = np.exp(-tau) * 0.85 + direct * 0.7
    amb = (0.75 - 0.35 * y) * np.exp(-ndimage.uniform_filter(dens, 9) * 0.9)   # Himmelslicht von oben
    sun, skyc = np.array([1.0, 0.97, 0.92], np.float32), np.array([0.56, 0.64, 0.8], np.float32)
    if kind == "rain":
        sun, skyc = sun * 0.55, skyc * 0.7
    # von vorn durchschauen (z = 0 vorne)
    T = np.ones((X, Y), np.float32); col = np.zeros((X, Y, 3), np.float32)
    dz = sigma / Z * 1.4
    for k in range(Z):
        a = 1 - np.exp(-dens[:, :, k] * dz)
        Ls = direct[:, :, k, None] * sun + amb[:, :, 0 if amb.shape[2] == 1 else k, None] * skyc
        col += (T * a)[..., None] * Ls
        T *= 1 - a
    alpha = 1 - T
    rgb = np.where(alpha[..., None] > 1e-4, col / np.maximum(alpha, 1e-4)[..., None], 0)
    rgb = np.clip(rgb * 1.08, 0, 1)
    img = np.dstack([rgb * 255, np.clip(alpha * 1.05, 0, 1) * 255]).astype(np.uint8).transpose(1, 0, 2)
    im = Image.fromarray(np.ascontiguousarray(img), "RGBA")
    bb = im.getchannel("A").point(lambda v: 255 if v > 6 else 0).getbbox()
    return im.crop(bb) if bb else im


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    jobs = [("cumulus-1", "cumulus", 11), ("cumulus-2", "cumulus", 29), ("cumulus-3", "cumulus", 47), ("wide-1", "wide", 5), ("wide-2", "wide", 23)]
    for name, kind, seed in jobs:
        img = render(kind, seed)
        buf = io.BytesIO(); img.save(buf, "WEBP", quality=84, method=6)
        (OUT / f"{name}.webp").write_bytes(buf.getvalue())
        img.save(OUT / f"{name}.png")
        print(name, img.size, f"{len(buf.getvalue()) // 1024} KB", flush=True)


if __name__ == "__main__":
    main()
