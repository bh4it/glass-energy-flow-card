"""Meteocons (Bas Milius, MIT, @bybas/weather-icons 2.0.0, Stil fill) als data:-URLs für die Karten.

Gibt eine JS-Zeile `const MC = {...};` zurück (HA-Wetterzustand + Tag/Nacht -> animiertes SVG).
Animierte SVGs laufen auch als <img>; die IDs der Verläufe bleiben so im Bild gekapselt.
"""
import base64, json, pathlib

# HA-Zustand -> (Tag, Nacht)
MAP = {
    "sunny": ("clear-day", "clear-night"), "clear-night": ("clear-night", "clear-night"),
    "partlycloudy": ("partly-cloudy-day", "partly-cloudy-night"), "cloudy": ("cloudy", "cloudy"),
    "fog": ("fog-day", "fog-night"), "rainy": ("rain", "rain"), "pouring": ("rain", "rain"),
    "lightning": ("thunderstorms", "thunderstorms"), "lightning-rainy": ("thunderstorms-rain", "thunderstorms-rain"),
    "snowy": ("snow", "snow"), "snowy-rainy": ("sleet", "sleet"), "hail": ("hail", "hail"),
    "windy": ("wind", "wind"), "windy-variant": ("wind", "wind"), "exceptional": ("thunderstorms", "thunderstorms"),
}


def js(folder, name="MC"):
    folder = pathlib.Path(folder)
    url = lambda f: "data:image/svg+xml;base64," + base64.b64encode((folder / f"{f}.svg").read_bytes()).decode()
    files = sorted({f for pair in MAP.values() for f in pair})
    icons = {f: url(f) for f in files}
    table = {k: [d, n] for k, (d, n) in MAP.items()}
    return (f"const {name}_SVG = {json.dumps(icons)};\n"
            f"  const {name} = (cond, night) => {{ const t = {json.dumps(table)}[cond]; return t ? {name}_SVG[t[night ? 1 : 0]] : null; }};")
