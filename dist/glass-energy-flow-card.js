/**
 * Glass Energy Flow Card
 * Dark Glassmorphism + Neon energy flow for Home Assistant.
 * Vanilla Web Components, no build step.
 * v0.9.5 — the PV total is centred in the run instead of hugging the panel
 * v0.9.4 — the frame is sized from the measured text, so it never clips it
 * v0.9.3 — the PV total gets a frame in the colour of its own flow
 * v0.9.2 — PV total sits centred on its own wire, which is cut away behind it
 * v0.9.1 — light scheme reworked into a Fluent look: frosted panels on a
 *           periwinkle wash, flows in one cool cyan/blue/violet family
 * v0.9.0 — light scheme selectable from the editor; uploaded pictures are
 *           freed from their backdrop automatically
 * v0.8.5 — battery values keep clear of the artwork; second line for every consumer
 */
(function () {
  const CARD_VERSION = "1.7.0-beta.9";

  // ------------------------------------------------------------------ i18n
  // The UI follows Home Assistant's language: German for "de", English
  // otherwise. The German texts double as keys, EN maps them to English.
  const langOf = (l) => (/^de\b/i.test(l || "") ? "de" : "en");
  let LANG = langOf(typeof navigator !== "undefined" ? navigator.language : "");
  let DEC = LANG === "de" ? "," : ".";
  /** Adopt the language of hass; returns true when it changed. */
  const setLang = (hass) => {
    const l = hass && ((hass.locale && hass.locale.language) || hass.language);
    if (!l || langOf(l) === LANG) return false;
    LANG = langOf(l);
    DEC = LANG === "de" ? "," : ".";
    return true;
  };
  const EN = {
    "Energie": "Energy",
    "Netz nicht verfügbar": "Grid unavailable",
    "Netzbezug": "Grid import",
    "Einspeisung": "Export",
    "Netz": "Grid",
    "Bezug heute": "Import today",
    "lädt": "charging", "heizt": "heating", "kühlt": "cooling", "entfeuchtet": "drying", "lüftet": "fan",
    "entlädt": "discharging",
    "hält": "idle",
    "Realer Bezug": "Metered import",
    "Reale Einspeisung": "Metered export",
    "Unvollständig": "Incomplete",
    "SPEICHER": "STORAGE",
    "PV-TOTAL": "PV TOTAL",
    "PV-VORHERSAGE": "PV FORECAST",
    "KLIMA": "CLIMATE",
    "Ertrag heute": "Yield today",
    "Heute": "Today",
    "Rest": "Remaining",
    "Morgen": "Tomorrow",
    "Keine Daten": "No data",
    "Lädt": "Charging",
    "Entlädt": "Discharging",
    "Bereit": "Idle",
    "Batterie": "Battery",
    "Energiefluss mit PV, Speicher, Netz, Klima, Verbrauchern und PV-Prognose.": "Energy flow with PV, storage, grid, climate, consumers and PV forecast.",
    "Akku mit Ladestand, Leistung und Kennzahlen im selben Glas-Look.": "Battery with state of charge, power and metrics in the same glass look.",
    "PV-Quellen": "PV sources",
    "PV-Ertrag & Vorhersage": "PV yield & forecast",
    "Speicher": "Storage",
    "Haus": "House",
    "Klima": "Climate",
    "Verbraucher": "Consumers",
    "Kopfzeile": "Header",
    "Farben": "Colours",
    "Bereiche": "Sections",
    "E-AUTO": "EV", "E-Auto": "EV", "Auto": "Car", "Verbunden": "Plugged in",
    "Nicht verbunden": "Not plugged in", "Voll": "Full", "Ladeleistung (W)": "Charging power (W)",
    "Stecker / Verbindung (optional)": "Plug / connection (optional)",
    "Reichweite in km (optional)": "Range in km (optional)",
    "Restzeit bis voll in Minuten (optional)": "Time to full in minutes (optional)",
    "Ziel-Ladestand (optional)": "Target charge level (optional)",
    "Lädt ab … W (Standard 50)": "Charging from … W (default 50)",
    "Vorzeichen umkehren (Ladeleistung negativ)": "Invert sign (charging power negative)",
    "Bildschirm wachhalten": "Keep screen awake", "Aus": "Off",
    "Nur Echo Show / Fire-Tablets (empfohlen)": "Echo Show / Fire tablets only (recommended)",
    "Auf allen Geräten": "On all devices",
    "Titel": "Title",
    "Layout": "Layout",
    "Automatisch (empfohlen)": "Automatic (recommended)",
    "Immer breit (Desktop)": "Always wide (desktop)",
    "Immer mittel (Tablet)": "Always medium (tablet)",
    "Immer gestapelt (Handy)": "Always stacked (phone)",
    "Breit ab … px": "Wide from … px",
    "Mittel ab … px": "Medium from … px",
    "Höhe anpassen": "Fit height",
    "In Vollbild-Sichten (empfohlen)": "In full-screen views (recommended)",
    "Immer an Fensterhöhe anpassen": "Always fit the window height",
    "Nie (natürliche Höhe)": "Never (natural height)",
    "Abstand nach unten (px)": "Bottom gap (px)",
    "Design": "Appearance",
    "Dunkel": "Dark",
    "Hell": "Light",
    "Farbschema": "Colour scheme",
    "Dunkel · Blau (Standard)": "Dark · Blue (default)",
    "Dunkel · Nachtblau": "Dark · Night blue",
    "Dunkel · Mitternacht": "Dark · Midnight",
    "Dunkel · Petrol": "Dark · Petrol",
    "Dunkel · Violett": "Dark · Violet",
    "Dunkel · Grafit": "Dark · Graphite",
    "Hell · Fluent": "Light · Fluent",
    "Hell · Blau": "Light · Blue",
    "Hell · Violett": "Light · Violet",
    "Leitungen": "Wires",
    "Lichtimpuls (empfohlen)": "Light pulse (recommended)",
    "Laufende Striche (wie bisher)": "Running dashes (classic)",
    "Ruhig – ohne Bewegung": "Calm – no motion",
    "Farbe innen": "Inner colour",
    "Farbe außen": "Outer colour",
    "Ausdehnung innen (%)": "Inner spread (%)",
    "Deckkraft der Kacheln (%)": "Tile opacity (%)",
    "Realer Bezug (Zähler)": "Metered import (meter)",
    "Reale Einspeisung (Zähler)": "Metered export (meter)",
    "Außentemperatur": "Outdoor temperature",
    "Luftfeuchtigkeit": "Humidity",
    "UV-Index": "UV index",
    "Wetter": "Weather",
    "Netzleistung": "Grid power",
    "Name": "Name",
    "Symbol": "Icon",
    "Einspeisung heute": "Export today",
    "Vorzeichen umkehren (positiv = Bezug)": "Invert sign (positive = import)",
    "Hausverbrauch": "House consumption",
    "Leistungssensor": "Power sensor",
    "Ertrag heute (Tageszähler)": "Yield today (daily counter)",
    "Einheit, falls der Sensor noch keine meldet": "Unit, if the sensor reports none",
    "Gesamtertrag heute (gemessen)": "Total yield today (measured)",
    "PV-Vorhersage heute": "PV forecast today",
    "PV-Vorhersage Resttag": "PV forecast rest of day",
    "PV-Vorhersage morgen": "PV forecast tomorrow",
    "Ladestand (%)": "State of charge (%)",
    "Leistung (W)": "Power (W)",
    "Vorzeichen umkehren (negativ = lädt)": "Invert sign (negative = charging)",
    "Status-Entität (optional)": "State entity (optional)",
    "Standby bis … W ausblenden (Standard 5)": "Hide standby up to … W (default 5)",
    "Optionales eigenes Foto im eingesteckten Zustand (sonst zeigt ein Stecker-Symbol die Verbindung)": "Optional own photo while plugged in (otherwise a plug symbol shows the connection)",
    "Eigenes Foto": "Own photo",
    "Fläche füllen": "Fill the area",
    "Ganz zeigen": "Show completely",
    "Zusatzwert 1": "Extra value 1",
    "Zusatzwert 2": "Extra value 2",
    "Zusatzwert 3": "Extra value 3",
    "Zusatzwert 4": "Extra value 4",
    "Zusatzwert 5": "Extra value 5",
    "Zusatzwert 6": "Extra value 6",
    "Symbol (optional)": "Icon (optional)",
    "Einheit (optional, sonst vom Sensor)": "Unit (optional, otherwise from the sensor)",
    "Kennzahl 1": "Metric 1",
    "Kennzahl 2": "Metric 2",
    "Entität": "Entity",
    "Beschriftung": "Label",
    "Einheit": "Unit",
    "Anzeigename": "Display name",
    "Farbe (z. B. #4dd0e1)": "Colour (e.g. #4dd0e1)",
    "Ausblenden": "Hide",
    "Bei 0 W ausblenden": "Hide at 0 W",
    "Immer anzeigen": "Always show",
    "VERBRAUCHER": "CONSUMERS",
    "Nur bei Verbrauch anzeigen": "Show only while drawing power",
    "Verbraucher ohne Verbrauch ausblenden": "Hide consumers that draw no power",
    "Klima-Position": "Climate position",
    "Rechts unter dem E-Auto (Standard)": "Right, below the vehicle (default)",
    "Links über dem Netz": "Left, above the grid",
    "Verbraucher-Anordnung": "Consumer placement",
    "Unten in Reihen (Standard)": "Rows below (default)",
    "Rechts als Gruppe": "Group on the right",
    "Rechte Spalte zuerst, Rest unten": "Right column first, rest below",
    "Schriftgröße (%)": "Text size (%)",
    "Ohne Verbrauch werden Verbraucher ausgeblendet; mit der Pinnadel bleibt einer immer sichtbar.": "Consumers without draw are hidden; pin one to keep it visible.",
    "Zweite Zeile (z. B. Tagesverbrauch)": "Second line (e.g. daily usage)",
    "Entität für die zweite Zeile": "Entity for the second line",
    "Beschriftung (z. B. Heute)": "Label (e.g. Today)",
    "(ohne Entität)": "(no entity)",
    "Das ist keine Bilddatei.": "This is not an image file.",
    "Bild ist größer als 4 MB.": "The image is larger than 4 MB.",
    "Upload fehlgeschlagen": "Upload failed",
    "Editor konnte nicht geladen werden": "The editor could not be loaded",
    "Eigenes Bild": "Custom image",
    "Kein Bild — Symbol wird verwendet": "No image — the icon is used",
    "Ersetzt das Symbol auf der Karte.": "Replaces the icon on the card.",
    "Datei hierher ziehen oder auswählen (max. 4 MB).": "Drop a file here or choose one (max. 4 MB).",
    "Ersetzen": "Replace",
    "Eigenes Bild hochladen": "Upload image",
    "Zurücksetzen": "Reset",
    "Wird hochgeladen …": "Uploading …",
    "Standard-Grafik": "Default artwork",
    "Mitgelieferte Grafik": "Built-in artwork",
    "Nur Symbol": "Icon only",
    "Automatisch passend zum Bild oben": "Automatically matches the image above",
    "Noch nichts konfiguriert": "Nothing configured yet",
    "Keine Entität": "No entity",
    "Nichts angezeigt": "Nothing shown",
    "Zurück": "Back",
    "Optionales Bild im hellen Design": "Optional image for the light theme",
    "Mit den Pfeilen legst du die Reihenfolge der Kacheln fest.": "The arrows set the order of the tiles.",
    "Mit den Pfeilen sortieren, mit dem Stift bearbeiten.": "Sort with the arrows, edit with the pencil.",
    "Noch nichts konfiguriert — unten eine Entität auswählen.": "Nothing configured yet — pick an entity below.",
    "Einblenden": "Show",
    "Nach oben": "Move up",
    "Nach unten": "Move down",
    "Bearbeiten": "Edit",
    "Entfernen": "Remove",
    "Hinzufügen": "Add",
    "Tipp: Steckdosen-Sensoren heißen meist „sensor.steckdose_…_power“.": "Tip: smart plug sensors are usually named “sensor.…_power”.",
    "Stil": "Style",
    "Glas (Standard)": "Glass (default)",
    "App · Foto-Szene mit Wetter (Beta)": "App · photo scene with weather (beta)",
    "Gebäude (App-Stil)": "Building (app style)",
    "Wohnhaus": "House",
    "Balkon": "Balcony",
    "Garage": "Garage",
    "Gartenhaus": "Garden house",
    "Solar": "Solar",
    "verbunden": "plugged in",
    "voll in": "full in",
    "PV-Prognose": "PV forecast",
    "PV gesamt": "PV total",
    "PV-Ertrag": "PV yield",
    "Netz heute": "Grid today",
    "Bezug": "Import",
  };
  const T = (s) => (LANG === "de" ? s : (EN[s] ?? s));

  // ---------------------------------------------------------------- helpers
  const num = (hass, id) => {
    if (!id || !hass || !hass.states[id]) return null;
    const v = hass.states[id].state;
    if (v === "unknown" || v === "unavailable" || v === "" || v == null) return null;
    const n = Number(v);
    return Number.isFinite(n) ? n : null;
  };
  const fmtW = (w) => {
    if (w == null) return "–";
    const a = Math.abs(w);
    if (a >= 1000) return (w / 1000).toFixed(2).replace(".", DEC) + " kW";
    // Below 10 W keep one decimal: rounding 0.4 W to "0 W" makes a device that
    // is genuinely drawing power look switched off.
    if (a > 0 && a < 10) return w.toFixed(1).replace(".", DEC) + " W";
    return Math.round(w) + " W";
  };
  const fmtKWh = (v) => (v == null ? "–" : v.toFixed(1).replace(".", DEC) + " kWh");
  const energyKWh = (hass, id, configuredUnit) => {
    const value = num(hass, id);
    if (value == null) return null;
    const unit = hass.states[id].attributes.unit_of_measurement || configuredUnit;
    return unit === "kWh" ? value : unit === "Wh" ? value / 1000 : unit === "MWh" ? value * 1000 : null;
  };
  const fmtPvEnergy = (value) => value == null ? "– kWh" : value.toFixed(2).replace(".", DEC) + " kWh";
  const PV_FORECAST = [
    { key: "forecast_today", label: "Heute" },
    { key: "forecast_remaining", label: "Rest" },
    { key: "forecast_tomorrow", label: "Morgen" },
  ];
  const fmtMeter = (v) => (v == null ? "–" : new Intl.NumberFormat(LANG === "de" ? "de-DE" : "en-US", {
    minimumFractionDigits: 2, maximumFractionDigits: 2,
  }).format(v) + " kWh");
  const fmtTemp = (v) => (v == null ? "–" : v.toFixed(1).replace(".", DEC) + " °C");
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

  // Any entity as short text: numbers localised with their unit ("10.746 km",
  // "417 d"), everything else as Home Assistant itself would show it.
  const fmtEntity = (hass, m) => {
    const st = hass.states[m.entity];
    if (!st || st.state === "unknown" || st.state === "unavailable") return "–";
    const n = Number(st.state);
    if (st.state === "" || !Number.isFinite(n)) {
      return typeof hass.formatEntityState === "function" ? hass.formatEntityState(st) : st.state;
    }
    const unit = m.unit || st.attributes.unit_of_measurement || "";
    const text = new Intl.NumberFormat(LANG === "de" ? "de-DE" : "en-US",
      { maximumFractionDigits: Math.abs(n) >= 100 ? 0 : 1 }).format(n);
    return unit ? `${text} ${unit}` : text;
  };
  const fmtBy = (unit, v) => {
    switch (unit) {
      case "kWh": return fmtKWh(v);
      case "°C": return fmtTemp(v);
      case "%": return v == null ? "–" : Math.round(v) + " %";
      default: return fmtW(v);
    }
  };

  const WEATHER_ICONS = {
    "clear-night": "mdi:weather-night", cloudy: "mdi:weather-cloudy",
    exceptional: "mdi:alert-circle-outline", fog: "mdi:weather-fog",
    hail: "mdi:weather-hail", lightning: "mdi:weather-lightning",
    "lightning-rainy": "mdi:weather-lightning-rainy", partlycloudy: "mdi:weather-partly-cloudy",
    pouring: "mdi:weather-pouring", rainy: "mdi:weather-rainy",
    snowy: "mdi:weather-snowy", "snowy-rainy": "mdi:weather-snowy-rainy",
    sunny: "mdi:weather-sunny", windy: "mdi:weather-windy",
    "windy-variant": "mdi:weather-windy-variant",
  };

  /**
   * Colour presets. `center` pools behind the house, `edge` takes over towards
   * the corners, `spread` is how far out the centre colour reaches, and `tile`
   * is how brightly the panels lift off that background (in percent).
   */
  const THEMES = {
    blau:        { mode: "dunkel", center: "#1a2655", edge: "#05070f", spread: 78, tile: 5.5 },
    dunkel:      { mode: "dunkel", center: "#0a1122", edge: "#05070f", spread: 85, tile: 5.5 },
    mitternacht: { mode: "dunkel", center: "#101c3d", edge: "#03040a", spread: 70, tile: 5.0 },
    petrol:      { mode: "dunkel", center: "#0f3242", edge: "#04090e", spread: 78, tile: 5.5 },
    violett:     { mode: "dunkel", center: "#241a52", edge: "#07050f", spread: 78, tile: 5.5 },
    grafit:      { mode: "dunkel", center: "#242a33", edge: "#0b0d11", spread: 85, tile: 6.5 },
    // Fluent-style light schemes: an almost white core that only turns into a
    // saturated periwinkle towards the rim, so frosted white panels still read
    // as panels instead of dissolving into the backdrop.
    hell:          { mode: "hell", center: "#fdfdff", edge: "#b6c4f2", spread: 62, tile: 58 },
    "hell-blau":   { mode: "hell", center: "#f7fbff", edge: "#93b6ea", spread: 58, tile: 62 },
    "hell-violett":{ mode: "hell", center: "#fefdff", edge: "#c0b2f0", spread: 62, tile: 58 },
  };

  /**
   * The two ink sets. Everything the stylesheet reads through a custom property
   * is listed here, so switching schemes never means editing CSS: `_applyTheme`
   * simply pushes one of these onto the host element.
   *
   * The light set is not the dark one inverted. On a pale background a thin
   * glowing hairline disappears, so panels there are opaque white cards with a
   * real border and a soft cast shadow, and the flow colours are darkened until
   * they carry against white.
   */
  const INK = {
    dunkel: {
      "--sc-ink": "#fff",
      "--sc-ink-soft": "#a9ddff",
      "--sc-ink-body": "#dbe6f5",
      "--sc-accent": "#7fd4ff",
      "--sc-halo": "rgba(5,12,24,.95)",
      "--sc-text-stroke": "rgba(0,0,0,.28)",
      "--sc-chip-bg": "rgba(255,255,255,.07)",
      "--sc-chip-line": "rgba(150,190,230,.28)",
      "--sc-chip-shadow": "inset 0 0 14px rgba(90,160,220,.08), 0 3px 12px rgba(0,0,0,.18)",
      "--sc-frame-fill": "rgba(255,255,255,.045)",
      "--sc-frame-line": "rgba(96,184,255,.5)",
      "--sc-frame-glow": "drop-shadow(0 0 12px rgba(55,160,255,.14))",
      "--sc-cell-line": "rgba(135,200,255,.22)",
      "--sc-wrap-line": "rgba(120,180,255,0.16)",
      "--sc-wrap-shadow": "0 0 60px rgba(0,120,255,0.08), inset 0 0 90px rgba(0,0,0,0.42)",
      "--sc-bar-bg": "rgba(255,255,255,0.08)",
      "--sc-prod": "#22e6a4",
      "--sc-cons": "#ff5f6d",
      "--sc-disch": "#ffb028",
      "--sc-idle": "rgba(125,155,195,.16)",
      "--sc-pv-fill": "rgba(34,230,164,0.055)",
      "--sc-pv-line": "rgba(34,230,164,0.38)",
      "--sc-pv-glow": "drop-shadow(0 0 12px rgba(34,230,164,.12))",
      "--sc-title-glow": "0 0 12px rgba(0,190,255,.55)",
      "--sc-center-glow": "drop-shadow(0 0 16px rgba(0,170,255,.35))",
      "--sc-glow-prod": "rgba(34,230,164,.95)",
      "--sc-glow-cons": "rgba(255,95,109,.95)",
      "--sc-glow-disch": "rgba(255,176,40,.9)",
    },
    hell: {
      "--sc-ink": "#16214a",
      "--sc-ink-soft": "#5a6bad",
      "--sc-ink-body": "#243059",
      "--sc-accent": "#2f7ee6",
      "--sc-halo": "rgba(255,255,255,.95)",
      "--sc-text-stroke": "rgba(255,255,255,.62)",
      // Frosted glass: a white wash held by a bright white rim and lifted by a
      // wide, very soft blue shadow. A dark hairline would look drawn-on here.
      "--sc-chip-bg": "rgba(255,255,255,.70)",
      "--sc-chip-line": "rgba(255,255,255,.95)",
      "--sc-chip-shadow": "0 4px 16px rgba(64,96,190,.14), inset 0 1px 0 rgba(255,255,255,.9)",
      "--sc-frame-fill": "rgba(255,255,255,.40)",
      "--sc-frame-line": "rgba(255,255,255,.92)",
      "--sc-frame-glow": "drop-shadow(0 6px 18px rgba(64,96,190,.16))",
      "--sc-cell-line": "rgba(255,255,255,.95)",
      "--sc-wrap-line": "rgba(255,255,255,.75)",
      "--sc-wrap-shadow": "0 10px 40px rgba(64,96,190,.16), inset 0 0 90px rgba(255,255,255,.5)",
      "--sc-bar-bg": "rgba(64,96,190,.16)",
      // One cool family instead of the traffic-light set: the flows stay
      // distinguishable, but the card reads as a single blue system.
      "--sc-prod": "#10b6d4",
      "--sc-cons": "#3f6fe8",
      "--sc-disch": "#7c5cff",
      "--sc-idle": "rgba(120,140,205,.30)",
      "--sc-pv-fill": "rgba(16,182,212,0.10)",
      "--sc-pv-line": "rgba(16,182,212,0.45)",
      "--sc-pv-glow": "drop-shadow(0 6px 18px rgba(64,96,190,.16))",
      "--sc-title-glow": "0 0 18px rgba(90,140,255,.35)",
      "--sc-center-glow": "drop-shadow(0 8px 24px rgba(64,110,220,.24))",
      "--sc-glow-prod": "rgba(16,182,212,.75)",
      "--sc-glow-cons": "rgba(63,111,232,.75)",
      "--sc-glow-disch": "rgba(124,92,255,.7)",
    },
  };

  /**
   * Force a colour to carry on the current background.
   *
   * The per-device colours in the configuration were picked against a near-black
   * card. Pale cyan on white is barely a colour at all, so in the light scheme
   * every icon tint is pushed down to a readable lightness while its hue — which
   * is what actually identifies the device — is left alone.
   */
  function inkify(hex, light) {
    if (!light || typeof hex !== "string") return hex;
    const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
    if (!m) return hex;
    const n = parseInt(m[1], 16);
    let r = ((n >> 16) & 255) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
    let l = (mx + mn) / 2;
    if (l <= 0.56) return hex;                        // already vivid enough
    const k = 0.56 / l;                               // scale towards black
    const to = (v) => Math.round(Math.max(0, Math.min(1, v * k)) * 255)
      .toString(16).padStart(2, "0");
    return "#" + to(r) + to(g) + to(b);
  }

  function normalize(raw) {
    const cfg = JSON.parse(JSON.stringify(raw || {}));
    cfg.title = cfg.title ?? T("Energie");
    if (cfg.keep_awake === true) cfg.keep_awake = "fire_os";
    cfg.layout = Object.assign({ mode: "auto", wide_min: 1100, mid_min: 680 }, cfg.layout || {});
    if (cfg.layout.aspect) {
      const a = Number(cfg.layout.aspect);
      cfg.layout.aspect = Number.isFinite(a) && a > 0.3 ? a : undefined;
    }
    // Panel views hand the card the whole viewport. Without this the card keeps
    // its natural height and the bottom row is cut off on short screens such as
    // an Echo Show, where the browser chrome eats part of the 1080 px.
    cfg.layout.fit_height = cfg.layout.fit_height || "auto";
    if (cfg.layout.bottom_gap == null) cfg.layout.bottom_gap = 10;

    // ------------------------------------------------------------- appearance
    cfg.theme = Object.assign({ preset: "blau", wires: "puls" }, cfg.theme || {});
    const preset = THEMES[cfg.theme.preset] || THEMES.blau;
    cfg.theme = Object.assign({}, preset, cfg.theme);
    if (cfg.theme.spread == null) cfg.theme.spread = preset.spread;
    cfg.theme.spread = clamp(Number(cfg.theme.spread) || preset.spread, 20, 140);
    // 0 is a valid tile value, so only a missing or non-numeric one falls back
    const tile = Number(cfg.theme.tile);
    cfg.theme.tile = clamp(cfg.theme.tile == null || cfg.theme.tile === "" || !Number.isFinite(tile)
      ? preset.tile : tile, 0, 90);
    cfg.theme.style = cfg.theme.style === "app" ? "app" : "glas";
    cfg.app = cfg.app || {};
    if (cfg.theme.mode !== "hell" && cfg.theme.mode !== "dunkel") {
      cfg.theme.mode = preset.mode || "dunkel";
    }

    cfg.header = cfg.header || {};
    cfg.pv = cfg.pv || {};
    cfg.solar = (cfg.solar || []).filter((x) => x && x.entity);
    cfg.batteries = (cfg.batteries || []).filter((x) => x && (x.soc || x.power));
    cfg.grid = cfg.grid || {};
    cfg.home = cfg.home || {};
    cfg.climate = (cfg.climate || []).filter((x) => x && (x.entity || x.state_entity));
    cfg.vehicles = (cfg.vehicles || []).filter((x) => x && (x.soc || x.power));
    cfg.consumers = (cfg.consumers || []).filter((x) => x && x.entity);
    return cfg;
  }

  // ------------------------------------------------------------ layout modes
  const MODES = {
    wide:   { vbw: 1560, pad: 26, tileW: 142, tileH: 104, gap: 18, houseR: 66, rightMax: 5, leftW: 252, batH: 90, lane: 34 },
    mid:    { vbw: 1080, pad: 22, tileW: 124, tileH: 96,  gap: 14, houseR: 58, rightMax: 4, leftW: 234, batH: 88, lane: 28 },
    narrow: { vbw: 480,  pad: 14, tileH: 90,  gap: 10, houseR: 44, cols: 3, batH: 78, lane: 20 },
  };

  const pickMode = (w, cfg) => {
    const m = cfg.layout.mode;
    if (m && m !== "auto") return MODES[m] ? m : "mid";
    if (!w) return "mid";
    if (w >= (cfg.layout.wide_min || 1100)) return "wide";
    if (w >= (cfg.layout.mid_min || 680)) return "mid";
    return "narrow";
  };


  /** Minimal binary heap keyed by float priority. */
  class Heap {
    constructor() { this.k = []; this.v = []; }
    get size() { return this.k.length; }
    push(key, val) {
      const k = this.k, v = this.v;
      k.push(key); v.push(val);
      let i = k.length - 1;
      while (i > 0) {
        const p = (i - 1) >> 1;
        if (k[p] <= k[i]) break;
        [k[p], k[i]] = [k[i], k[p]]; [v[p], v[i]] = [v[i], v[p]];
        i = p;
      }
    }
    pop() {
      const k = this.k, v = this.v;
      const top = v[0];
      const lk = k.pop(), lv = v.pop();
      if (k.length) {
        k[0] = lk; v[0] = lv;
        let i = 0;
        for (;;) {
          const l = 2 * i + 1, r = l + 1;
          let m = i;
          if (l < k.length && k[l] < k[m]) m = l;
          if (r < k.length && k[r] < k[m]) m = r;
          if (m === i) break;
          [k[m], k[i]] = [k[i], k[m]]; [v[m], v[i]] = [v[i], v[m]];
          i = m;
        }
      }
      return top;
    }
  }

  // ---------------------------------------------------------------- router
  /**
   * Orthogonal A* router on a coarse grid. Every box registered via addBox()
   * becomes an obstacle, so connections are guaranteed never to cross a tile
   * or a group frame. Paths are simplified and drawn with rounded corners.
   */
  class Router {
    constructor(w, h, cell) {
      this.cell = cell;
      this.cols = Math.ceil(w / cell) + 1;
      this.rows = Math.ceil(h / cell) + 1;
      this.blocked = new Uint8Array(this.cols * this.rows);
      this.w = w; this.h = h;
    }
    _idx(cx, cy) { return cy * this.cols + cx; }
    addBox(x, y, w, h, pad) {
      const p = pad == null ? 6 : pad;
      const c = this.cell;
      const x0 = Math.max(0, Math.floor((x - p) / c));
      const x1 = Math.min(this.cols - 1, Math.ceil((x + w + p) / c));
      const y0 = Math.max(0, Math.floor((y - p) / c));
      const y1 = Math.min(this.rows - 1, Math.ceil((y + h + p) / c));
      for (let cy = y0; cy <= y1; cy++) for (let cx = x0; cx <= x1; cx++) this.blocked[this._idx(cx, cy)] = 1;
    }
    addCircle(cx, cy, r, pad) { this.addBox(cx - r, cy - r, 2 * r, 2 * r, pad == null ? 4 : pad); }
    _free(cx, cy, exempt) {
      if (cx < 0 || cy < 0 || cx >= this.cols || cy >= this.rows) return false;
      if (!this.blocked[this._idx(cx, cy)]) return true;
      if (!exempt) return false;
      const x = cx * this.cell, y = cy * this.cell;
      for (let i = 0; i < exempt.length; i++) {
        const e = exempt[i];
        if (x >= e.x0 && x <= e.x1 && y >= e.y0 && y <= e.y1) return true;
      }
      return false;
    }
    /** Nearest walkable cell to a point, searched in rings. */
    _snap(pt, exempt) {
      const c = this.cell;
      const bx = clamp(Math.round(pt.x / c), 0, this.cols - 1);
      const by = clamp(Math.round(pt.y / c), 0, this.rows - 1);
      if (this._free(bx, by, exempt)) return [bx, by];
      for (let r = 1; r <= 14; r++) {
        for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
          if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
          if (this._free(bx + dx, by + dy, exempt)) return [bx + dx, by + dy];
        }
      }
      return [bx, by];
    }
    /**
     * @param a {x,y}    start point (on the source box edge)
     * @param b {x,y}    end point (on the target box edge)
     * @param exempt     array of rects the path may pass through (source/target)
     */
    route(a, b, exempt) {
      const c = this.cell;
      const ex = (exempt || []).map((r) => ({ x0: r.x - c, y0: r.y - c, x1: r.x + r.w + c, y1: r.y + r.h + c }));
      const [sx, sy] = this._snap(a, ex);
      const [gx, gy] = this._snap(b, ex);
      const n = this.cols * this.rows;
      const start = this._idx(sx, sy), goal = this._idx(gx, gy);
      if (start === goal) return [a, b];
      const g = new Float32Array(n).fill(Infinity);
      const prev = new Int32Array(n).fill(-1);
      const dir = new Int8Array(n).fill(-1);
      const open = new Heap();
      const closed = new Uint8Array(n);
      g[start] = 0;
      open.push(0, start);
      const H = (i) => { const cx = i % this.cols, cy = (i / this.cols) | 0; return Math.abs(cx - gx) + Math.abs(cy - gy); };
      const D = [[1, 0], [-1, 0], [0, 1], [0, -1]];
      let found = false, guard = 0;
      while (open.size && guard++ < 200000) {
        const cur = open.pop();
        if (closed[cur]) continue;
        closed[cur] = 1;
        if (cur === goal) { found = true; break; }
        const cx = cur % this.cols, cy = (cur / this.cols) | 0;
        for (let d = 0; d < 4; d++) {
          const nx = cx + D[d][0], ny = cy + D[d][1];
          if (!this._free(nx, ny, ex)) continue;
          const ni = this._idx(nx, ny);
          const turn = dir[cur] !== -1 && dir[cur] !== d ? 2.2 : 0;
          const ng = g[cur] + 1 + turn;
          if (ng < g[ni] - 1e-6) { g[ni] = ng; prev[ni] = cur; dir[ni] = d; open.push(ng + H(ni) * 1.06, ni); }
        }
      }
      if (!found) return [a, b];
      const pts = [];
      for (let i = goal; i !== -1; i = prev[i]) pts.push({ x: (i % this.cols) * c, y: ((i / this.cols) | 0) * c });
      pts.reverse();
      pts[0] = { x: a.x, y: a.y };
      pts[pts.length - 1] = { x: b.x, y: b.y };
      return simplify(pts);
    }
  }

  /**
   * Candidate-based orthogonal routing. Diagrams look best with simple L, Z and
   * U shapes, so we try those first and only fall back to A* when every simple
   * variant is blocked. `hit` reports whether a polyline crosses an obstacle.
   */
  function segHitsRect(a, b, r, pad) {
    const x0 = r.x - pad, y0 = r.y - pad, x1 = r.x + r.w + pad, y1 = r.y + r.h + pad;
    let t0 = 0, t1 = 1;
    const dx = b.x - a.x, dy = b.y - a.y;
    const P = [-dx, dx, -dy, dy];
    const Q = [a.x - x0, x1 - a.x, a.y - y0, y1 - a.y];
    for (let i = 0; i < 4; i++) {
      if (Math.abs(P[i]) < 1e-9) { if (Q[i] < 0) return false; continue; }
      const t = Q[i] / P[i];
      if (P[i] < 0) { if (t > t1) return false; if (t > t0) t0 = t; }
      else { if (t < t0) return false; if (t < t1) t1 = t; }
    }
    return t1 - t0 > 0.02;
  }

  function polyBlocked(pts, rects, pad) {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      for (let j = 0; j < rects.length; j++) if (segHitsRect(a, b, rects[j], pad)) return true;
    }
    return false;
  }

  /** Build the simple orthogonal candidates between two points. */
  function candidates(a, b, lanes) {
    const list = [];
    const push = (...p) => list.push(simplify(p));
    if (Math.abs(a.x - b.x) < 1.5 || Math.abs(a.y - b.y) < 1.5) push(a, b);
    push(a, { x: b.x, y: a.y }, b);                       // horizontal first
    push(a, { x: a.x, y: b.y }, b);                       // vertical first
    (lanes.x || []).forEach((mx) => push(a, { x: mx, y: a.y }, { x: mx, y: b.y }, b));
    (lanes.y || []).forEach((my) => push(a, { x: a.x, y: my }, { x: b.x, y: my }, b));
    const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
    push(a, { x: mx, y: a.y }, { x: mx, y: b.y }, b);
    push(a, { x: a.x, y: my }, { x: b.x, y: my }, b);
    return list;
  }

  const polyLen = (p) => { let l = 0; for (let i = 0; i < p.length - 1; i++) l += Math.abs(p[i + 1].x - p[i].x) + Math.abs(p[i + 1].y - p[i].y); return l; };

  /**
   * How badly a candidate route conflicts with the ones already placed.
   * All segments are axis-aligned, so this only has to consider a vertical
   * meeting a horizontal (a crossing) and two parallels sharing a line
   * (an overlap, which looks like a single merged wire on screen).
   *
   * Endpoints are ignored: many links legitimately meet at the house or on a
   * bus bar, and those junctions are meant to touch.
   */
  function conflictScore(pts, placed, ends) {
    const near = (p, q) => Math.abs(p.x - q.x) < 3 && Math.abs(p.y - q.y) < 3;
    const atJunction = (x, y) => ends.some((e) => Math.abs(e.x - x) < 12 && Math.abs(e.y - y) < 12);
    let cross = 0, overlap = 0;

    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const aVert = Math.abs(a.x - b.x) < 1;
      const [aLo, aHi] = aVert ? [Math.min(a.y, b.y), Math.max(a.y, b.y)]
                               : [Math.min(a.x, b.x), Math.max(a.x, b.x)];
      const aFix = aVert ? a.x : a.y;

      for (const poly of placed) {
        for (let j = 0; j < poly.length - 1; j++) {
          const c = poly[j], d = poly[j + 1];
          if (near(a, c) || near(a, d) || near(b, c) || near(b, d)) continue;
          const cVert = Math.abs(c.x - d.x) < 1;
          const [cLo, cHi] = cVert ? [Math.min(c.y, d.y), Math.max(c.y, d.y)]
                                   : [Math.min(c.x, d.x), Math.max(c.x, d.x)];
          const cFix = cVert ? c.x : c.y;

          if (aVert !== cVert) {
            // perpendicular: they cross if each spans the other's fixed line
            const px = aVert ? aFix : cFix;
            const py = aVert ? cFix : aFix;
            const inA = px >= (aVert ? aFix - 1 : aLo - 1) && px <= (aVert ? aFix + 1 : aHi + 1);
            const inB = py >= (aVert ? aLo - 1 : aFix - 1) && py <= (aVert ? aHi + 1 : aFix + 1);
            const inC = aVert ? (px >= cLo - 1 && px <= cHi + 1) : (py >= cLo - 1 && py <= cHi + 1);
            if (inA && inB && inC && !atJunction(px, py)) cross++;
          } else if (Math.abs(aFix - cFix) < 6) {
            // parallel and on top of each other
            const len = Math.min(aHi, cHi) - Math.max(aLo, cLo);
            if (len > 12) overlap += len;
          }
        }
      }
    }
    return cross * 240 + overlap * 1.2;
  }

  /** Drop collinear intermediate points. */
  function simplify(pts) {
    if (pts.length < 3) return pts;
    const out = [pts[0]];
    for (let i = 1; i < pts.length - 1; i++) {
      const p = out[out.length - 1], q = pts[i], r = pts[i + 1];
      const cross = (q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x);
      if (Math.abs(cross) > 0.5) out.push(q);
    }
    out.push(pts[pts.length - 1]);
    return out;
  }

  /** Polyline -> SVG path with rounded corners. */
  function toPath(pts, radius) {
    if (!pts || pts.length < 2) return "";
    if (pts.length === 2) return `M ${pts[0].x} ${pts[0].y} L ${pts[1].x} ${pts[1].y}`;
    const R = radius == null ? 16 : radius;
    let d = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < pts.length - 1; i++) {
      const p = pts[i - 1], q = pts[i], r = pts[i + 1];
      const d1 = Math.hypot(q.x - p.x, q.y - p.y), d2 = Math.hypot(r.x - q.x, r.y - q.y);
      const t = Math.min(R, d1 / 2, d2 / 2);
      if (t < 1) { d += ` L ${q.x} ${q.y}`; continue; }
      const a = { x: q.x + ((p.x - q.x) / d1) * t, y: q.y + ((p.y - q.y) / d1) * t };
      const b = { x: q.x + ((r.x - q.x) / d2) * t, y: q.y + ((r.y - q.y) / d2) * t };
      d += ` L ${a.x} ${a.y} Q ${q.x} ${q.y} ${b.x} ${b.y}`;
    }
    const e = pts[pts.length - 1];
    d += ` L ${e.x} ${e.y}`;
    return d;
  }

  // ---------------------------------------------------------------- layouts
  // A layout returns { vbw, vbh, nodes, links }. Each link carries the two
  // port points; the router turns them into an obstacle-free path afterwards.

  const housePort = (h, side, offset) => {
    const o = offset || 0;
    switch (side) {
      case "n": return { x: h.x + o, y: h.y - h.r };
      case "s": return { x: h.x + o, y: h.y + h.r };
      case "w": return { x: h.x - h.r, y: h.y + o };
      default:  return { x: h.x + h.r, y: h.y + o };
    }
  };
  const fan = (i, n, spread) => (n <= 1 ? 0 : (i - (n - 1) / 2) * spread);

  function pvSpacing(d, compact, width) {
    const summaryStacked = !!d.pvEnergy.entity && width < 350;
    return {
      headH: (compact ? 42 : 46) + (d.pvForecast.length ? 78 : 0) + (summaryStacked ? 22 : 0),
      cellH: (compact ? 108 : 120) + (d.solar.some(s => s.energy_today) ? 26 : 0),
      summaryStacked,
    };
  }

  /**
   * Ring layout for desktop and tablet.
   * @param split.right  number of consumers placed in the right-hand column
   * @param split.cols   columns used by the consumer rows underneath
   */
  function layoutRing(P, d, split) {
    const { vbw, pad, tileW, tileH, gap, houseR, lane } = P;
    const nodes = [], links = [];
    const distribution = { right: null, rows: [], gap };

    // layout.consumers: "bottom" (default) keeps every consumer in the rows
    // under the house, "group" frames them in the right column like the
    // storage, "auto" fills the right column with tiles first. Unless it is
    // "auto", both side columns share one, slightly wider, width.
    const where = P.consumers || "bottom";
    const sym = where !== "auto";
    const leftW = sym ? Math.round(P.leftW * 1.1) : P.leftW;
    const climW = sym ? leftW : tileW + 26;
    const climX = vbw - pad - climW;
    const leftX = pad;
    const centerX = Math.round((leftX + leftW + climX) / 2);

    // With the storage at the top of the left column its feeds run down a
    // lane between the column and the PV band, so that gap is widened.
    const storageFirst = !(P.climate === "left" && d.climate.length) && d.batteries.length > 0;
    const laneBase = leftX + leftW + 14;
    const pvGap = 17 + (storageFirst ? d.batteries.length * 14 + 8 : 0);

    // ---- PV band (top, centred) ---------------------------------------
    const nS = d.solar.length;
    let pvBottom = pad, pvNode = null;
    if (nS) {
      const maxPvW = climX - (leftX + leftW) - 2 * pvGap;
      const cellGap = 12, minCell = 110, maxCell = 172;
      const perRow = Math.max(1, Math.min(nS, Math.floor((maxPvW - 36 + cellGap) / (minCell + cellGap))));
      const cellW = clamp((maxPvW - 36 - (perRow - 1) * cellGap) / perRow, minCell, maxCell);
      const rows = Math.ceil(nS / perRow);
      const pvW = Math.round(perRow * cellW + (perRow - 1) * cellGap + 36);
      const spacing = pvSpacing(d, false, pvW);
      const { cellH, headH } = spacing;
      const pvH = headH + rows * cellH + (rows - 1) * 8 + 26;
      pvNode = { t: "pvgroup", x: Math.round(centerX - pvW / 2), y: pad, w: pvW, h: pvH, cellW, ...spacing, cellGap, perRow, rows, total: d.pvTotal };
      nodes.push(pvNode);
      pvBottom = pad + pvH;
    }

    // The side panels start a little below the PV band, so the band reads as
    // the top of the drawing where the power comes from.
    const sideTop = pad + (pvNode ? Math.round(clamp(pvNode.h * 0.3, 30, 70)) : 0);

    // ---- house ---------------------------------------------------------
    const houseY = pvBottom + (nS ? lane + 62 : 70) + houseR;
    const house = { t: "house", x: centerX, y: houseY, r: houseR };
    nodes.push(house);
    if (pvNode) {
      links.push({
        from: { x: pvNode.x + pvNode.w / 2, y: pvNode.y + pvNode.h },
        to: housePort(house, "n"), flow: { type: "pv" },
        label: { text: fmtW(d.pvTotal), x: pvNode.x + pvNode.w / 2,
                 // Centred in the run between the PV frame and the house, so it
                 // crowds neither; 16 px is the floor when the run is short.
                 y: labelY(pvBottom, houseY - houseR, 20, 16),
                 cls: "pv-total", size: 20, knockout: true },
      });
    }

    // ---- climate, grid + storage on the left ------------------------------
    const gridW = leftW, gridH = 168;
    // Climate sits under the vehicle on the right unless layout.climate is
    // "left", where it goes above the grid.
    const climLeft = P.climate === "left" && d.climate.length > 0;
    const climCellH = 86;
    let gridY = houseY - Math.round(gridH / 2) - 26;
    let leftBottom = gridY;
    if (climLeft) {
      const climH = 42 + d.climate.length * (climCellH + 10) - 10 + 10;
      // Top-aligned with the right-hand column (vehicle panel or first tile),
      // so both sides start on one line.
      const climY = sideTop;
      nodes.push({ t: "climate", x: leftX, y: climY, w: leftW, h: climH, cellH: climCellH });
      // One feed leaves the house high on its left flank, clear of the grid
      // wire, and climbs a lane in the gap beside the column, so it never has
      // to cross the PV band. Each unit branches off that lane.
      const off = Math.round(houseR * 0.8);
      const gapW = pvNode ? pvNode.x - (leftX + leftW) : 40;
      const laneX = leftX + leftW + Math.min(20, Math.round(gapW / 2));
      const all = d.climate.map((c, i) => ["climate", i]);
      const cellY = (i) => climY + 42 + i * (climCellH + 10) + climCellH / 2;
      let from = { x: laneX, y: houseY - off };
      let parent = links.length;
      links.push({ from: { x: Math.round(centerX - Math.sqrt(houseR * houseR - off * off)), y: houseY - off },
                   to: from, straight: true, flow: { type: "consumer", refs: all } });
      for (let i = d.climate.length - 1; i >= 0; i--) {
        const j = { x: laneX, y: cellY(i) };
        if (j.y !== from.y) {
          links.push({ from, to: j, straight: true, parent, flow: { type: "consumer", refs: all.slice(0, i + 1) } });
          parent = links.length - 1;
        }
        links.push({ from: j, to: { x: leftX + leftW, y: j.y }, straight: true, parent,
                     flow: { type: "consumer", refs: [all[i]] } });
        from = j;
      }
      gridY = Math.max(gridY, climY + climH + 16);
      leftBottom = climY + climH;
    }
    const nB = d.batteries.length, batH = P.batH + batteryMetricH(d, false);
    const stH = 42 + nB * (batH + 10) - 10 + 12;
    // Storage on top (level with the vehicle) and the grid below it, unless
    // the climate group has taken the top of the column.
    const onHouse = (off) => ({ x: Math.round(centerX - Math.sqrt(houseR * houseR - off * off)), y: houseY + off });
    const placeGrid = (y, port) => {
      nodes.push({ t: "grid", x: leftX, y, w: gridW, h: gridH });
      const mid = y + gridH / 2;
      if (storageFirst && Math.abs(mid - houseY) < houseR * 0.75) {
        // level with the house: one straight run
        links.push({ from: { x: leftX + gridW, y: mid }, to: onHouse(mid - houseY),
                     straight: true, flow: { type: "grid" } });
      } else {
        links.push({
          from: { x: leftX + gridW, y: mid }, to: storageFirst ? onHouse(port) : housePort(house, "w", port),
          viaX: storageFirst ? laneBase + nB * 14 : centerX - houseR - 18 - nB * 16,
          flow: { type: "grid" }, fixed: storageFirst,
        });
      }
      return y + gridH;
    };
    const placeStorage = (stY, above) => {
      nodes.push({ t: "storage", x: leftX, y: stY, w: leftW, h: stH, batH });
      d.batteries.forEach((b, i) => {
        links.push({
          from: { x: leftX + leftW, y: stY + 42 + i * (batH + 10) + batH / 2 },
          // From the top the first battery takes the highest port and the
          // outermost lane, the next ones nest inside it, so no lines cross.
          to: above ? onHouse(-Math.round(houseR * 0.3) - (nB - 1 - i) * 16) : housePort(house, "w", 20 + i * 16),
          viaX: above ? laneBase + (nB - 1 - i) * 14 : centerX - houseR - 18 - i * 16,
          flow: { type: "battery", index: i }, fixed: above,
        });
      });
      return stY + stH;
    };
    if (storageFirst) {
      leftBottom = placeStorage(sideTop, true);
      // the grid line enters a little below the centre, clear of the batteries
      if (d.grid.entity) leftBottom = placeGrid(Math.max(leftBottom + 20, houseY + 14 - gridH / 2), 18);
    } else {
      if (d.grid.entity) leftBottom = placeGrid(gridY, -18);
      if (nB) leftBottom = placeStorage(leftBottom + 20, false);
    }

    // ---- right-hand side: climate group + consumer column ------------------
    // Everything on the right is fed from one vertical trunk, mirroring the bus
    // bar used underneath, so the wiring stays readable as items are added.
    const vis = d.consumers;
    const capRight = where === "bottom" ? 0 : where === "group" ? P.rightMax * 2 : P.rightMax;
    const nRight = clamp(split?.right ?? Math.min(capRight, vis.length), 0, vis.length);
    const groupW = leftW, groupX = vbw - pad - groupW;
    const tileX = climX + Math.round((climW - tileW) / 2);
    const stubs = [];

    let rightY = sideTop, rightEdgeX = climX;
    // ---- electric vehicles, top right above the climate group -----------
    // Wider than the column when the PV band leaves room, so the car stays legible.
    if (d.vehicles.length) {
      const room = vbw - pad - (pvNode ? pvNode.x + pvNode.w : leftX + leftW) - lane - 14;
      const evW = sym ? climW : Math.round(clamp(room, climW, 280));
      const evX = vbw - pad - evW;
      const vehH = vehicleArtH(d.vehicles, evW - 34) + 104 + vehicleExtraH(d.vehicles, evW - 18);
      const evH = 42 + d.vehicles.length * (vehH + 10) - 10 + 12;
      nodes.push({ t: "vehicles", x: evX, y: rightY, w: evW, h: evH, vehH });
      d.vehicles.forEach((v, i) => {
        stubs.push({ y: rightY + 42 + i * (vehH + 10) + vehH / 2, x: evX, ref: ["vehicles", i] });
      });
      rightEdgeX = Math.min(climX, evX);
      rightY += evH + 16;
    }
    if (d.climate.length && !climLeft) {
      const cellH = climCellH;
      const climH = 42 + d.climate.length * (cellH + 10) - 10 + 10;
      nodes.push({ t: "climate", x: climX, y: rightY, w: climW, h: climH, cellH });
      d.climate.forEach((c, i) => {
        stubs.push({ y: rightY + 42 + i * (cellH + 10) + cellH / 2, x: climX, ref: ["climate", i] });
      });
      rightY += climH + 16;
    }
    if (where === "group" && nRight) rightEdgeX = Math.min(rightEdgeX, groupX);
    const trunkX = Math.round(Math.max(rightEdgeX - lane / 2 - 6,
      pvNode ? (pvNode.x + pvNode.w + rightEdgeX) / 2 : 0));
    let rightBottom;
    if (where === "group" && nRight) {
      // Two tiles per row inside one frame; each row gets one feed.
      const cols = Math.min(2, nRight), rows = Math.ceil(nRight / cols);
      const cw = Math.floor((groupW - 18 - (cols - 1) * 10) / cols), ch = tileH;
      const gH = 42 + rows * (ch + 10) - 10 + 12;
      nodes.push({ t: "loadgroup", x: groupX, y: rightY, w: groupW, h: gH });
      for (let r = 0; r < rows; r++) {
        const y = rightY + 42 + r * (ch + 10), refs = [];
        for (let c = 0; c < cols && r * cols + c < nRight; c++) {
          const i = r * cols + c;
          nodes.push({ t: "load", i, x: groupX + 9 + c * (cw + 10), y, w: cw, h: ch });
          refs.push(["consumers", i]);
        }
        stubs.push({ y: y + ch / 2, x: groupX, ref: refs[0], refs });
      }
      rightBottom = rightY + gH;
    } else {
      for (let i = 0; i < nRight; i++) {
        const y = rightY + i * (tileH + gap);
        nodes.push({ t: "load", i, x: tileX, y, w: tileW, h: tileH });
        stubs.push({ y: y + tileH / 2, x: tileX, ref: ["consumers", i] });
      }
      rightBottom = nRight ? rightY + nRight * (tileH + gap) - gap : (rightY > sideTop ? rightY - 16 : pad);
    }

    if (stubs.length) {
      distribution.right = { x: trunkX, targets: stubs };
    }

    const rest = vis.length - nRight;
    let vbh = Math.max(leftBottom, rightBottom, houseY + houseR + 40) + pad;
    if (rest > 0) {
      const maxCols = Math.max(1, Math.floor((vbw - 2 * pad + gap) / (tileW + gap)));
      const cols = clamp(split?.cols ?? Math.min(rest, maxCols), 1, maxCols);
      const rows = Math.ceil(rest / cols);
      const top = Math.max(leftBottom, rightBottom, houseY + houseR) + lane + 26;
      const busY = top - 24;
      // A short single row has room to spare, so its tiles grow (up to 35 %).
      const grow = rows === 1 ? clamp((vbw - 2 * pad - 280) / (cols * (tileW + gap)), 1, 1.35) : 1;
      const tw = Math.round(tileW * grow), th = Math.round(tileH * grow), tg = Math.round(gap * grow);
      for (let r = 0; r < rows; r++) {
        const n = Math.min(cols, rest - r * cols);
        const rowW = n * tw + (n - 1) * tg;
        const x0 = Math.round((vbw - rowW) / 2);
        const y = top + r * (th + tg + 26);
        const bY = r === 0 ? busY : y - 24;
        const row = { y: bY, targets: [] };
        for (let c = 0; c < n; c++) {
          const idx = nRight + r * cols + c;
          const x = x0 + c * (tw + tg);
          nodes.push({ t: "load", i: idx, x, y, w: tw, h: th, k: grow });
          row.targets.push({ x: x + tw / 2, y, left: x, width: tw, ref: ["consumers", idx] });
        }
        distribution.rows.push(row);
        vbh = y + th + pad;
      }
    }
    return { vbw, vbh: Math.round(vbh), nodes, links, centerX, houseY, distribution };
  }

  /**
   * Try all sensible canvas widths, tile scales and column splits, and keep the
   * variant whose aspect ratio comes closest to the target. Widening the canvas
   * is what makes a very flat target reachable at all: with a fixed width the
   * tiles can only stack downwards once a row is full.
   */
  function layoutRingFitted(P, d, targetAspect) {
    const nC = d.consumers.length;
    // Progressively shrink the tiles so wide screens fill sideways instead of
    // growing tall. Icon and text sizes scale with the tile via `scale`.
    const scales = [1, 0.94, 0.88, 0.82, 0.76, 0.7];

    const search = (widths) => {
      let best = null;
      for (const wf of widths) {
        for (const sc of scales) {
          const Q = Object.assign({}, P, {
            vbw: Math.round(P.vbw * wf),
            tileW: Math.round(P.tileW * sc),
            tileH: Math.round(P.tileH * sc),
            gap: Math.max(8, Math.round(P.gap * sc)),
            scale: sc,
            rightMax: sc < 1 ? P.rightMax + 2 : P.rightMax,
          });
          const maxCols = Math.max(1, Math.floor((Q.vbw - 2 * Q.pad + Q.gap) / (Q.tileW + Q.gap)));
          const maxRight = Math.min(P.consumers === "group" ? Q.rightMax * 2
            : P.consumers === "auto" ? Q.rightMax : 0, nC);
          for (let right = maxRight; right >= 0; right--) {
            const rest = nC - right;
            // With the consumers underneath, a few of them stay on one row
            // (where they grow) rather than being stacked to save width.
            const colOptions = rest > 0 && P.consumers !== "auto" && rest <= maxCols ? [rest]
              : rest > 0
              ? Array.from(new Set([maxCols, Math.min(rest, maxCols), Math.ceil(rest / 2),
                                    Math.ceil(rest / 3), Math.ceil(rest / 4)]))
                  .filter((c) => c >= 1 && c <= maxCols)
              : [1];
            for (const cols of colOptions) {
              const L = layoutRing(Q, d, { right, cols });
              const aspect = L.vbw / L.vbh;
              // Being taller than the target is the harmful case (it gets cut
              // off or shrunk away), so punish it far harder than being wider.
              // Prefer bigger tiles and the unwidened canvas on a tie.
              const err = (aspect >= targetAspect ? (aspect - targetAspect) * 0.55
                                                  : (targetAspect - aspect) * 1.7)
                          + (1 - sc) * 0.45
                          + (wf - 1) * 0.30;
              if (!best || err < best.err) { best = { err, L, scale: sc, aspect }; }
            }
          }
        }
        if (best && best.scale === 1 && best.err < 0.16) break;  // good at full size
      }
      return best;
    };

    // First pass at the natural canvas width. Only if the result stays clearly
    // taller than asked for is it worth widening the canvas, which lets more
    // tiles sit side by side but makes everything smaller on screen.
    let best = search([1]);
    if (best && best.aspect < targetAspect * 0.93) {
      // Kept modest on purpose: a much wider canvas only spreads the same
      // boxes apart and shrinks them on screen, so on a big or full-screen
      // view the drawing grows as a whole instead and keeps its layout.
      const wide = search([1.1, 1.2]);
      if (wide && wide.err < best.err) best = wide;
    }
    best.L.scale = best.scale;
    return best.L;
  }

  /** Stacked layout for phones: everything centred in one column. */
  function layoutStack(P, d) {
    const { vbw, pad, gap, houseR, cols, lane } = P;
    const nodes = [], links = [];
    const distribution = { right: null, rows: [], gap };
    const tileW = Math.floor((vbw - 2 * pad - (cols - 1) * gap) / cols);
    const tileH = P.tileH;
    const centerX = Math.round(vbw / 2);

    const nS = d.solar.length;
    let pvBottom = pad, pvNode = null;
    if (nS) {
      const cellGap = 8;
      const perRow = Math.min(nS, nS <= 2 ? nS : nS === 4 ? 2 : 3);
      const cellW = Math.floor((vbw - 2 * pad - 28 - (perRow - 1) * cellGap) / perRow);
      const rows = Math.ceil(nS / perRow);
      const spacing = pvSpacing(d, true, vbw - 2 * pad);
      const { cellH, headH } = spacing;
      const pvH = headH + rows * cellH + (rows - 1) * 8 + 24;
      pvNode = { t: "pvgroup", x: pad, y: pad, w: vbw - 2 * pad, h: pvH, cellW, ...spacing, cellGap, perRow, rows, total: d.pvTotal, compact: true };
      nodes.push(pvNode);
      pvBottom = pad + pvH;
    }

    const sideW = Math.floor((vbw - 2 * pad - 2 * houseR - 76) / 2);
    const gridH = 122, batH = P.batH + batteryMetricH(d, true);
    const batsH = d.batteries.length ? d.batteries.length * (batH + 8) - 8 : 0;
    const sideH = Math.max(d.grid.entity ? gridH : 0, batsH, houseR * 2);
    const rowTop = pvBottom + (nS ? lane + 18 : 10);
    const houseY = rowTop + Math.round(sideH / 2);
    const house = { t: "house", x: centerX, y: houseY, r: houseR };

    if (pvNode) {
      links.push({
        from: { x: centerX, y: pvBottom }, to: housePort(house, "n"),
        flow: { type: "pv" }, straight: true,
        label: { text: fmtW(d.pvTotal), x: centerX,
                 y: labelY(pvBottom, houseY - houseR, 15, 12),
                 cls: "pv-total-sm", size: 15, knockout: true },
      });
    }
    if (d.grid.entity) {
      const gy = houseY - gridH / 2;
      nodes.push({ t: "grid", x: pad, y: gy, w: sideW, h: gridH, compact: true });
      links.push({
        from: { x: pad + sideW, y: houseY }, to: housePort(house, "w"),
        flow: { type: "grid" }, straight: true,
      });
    }
    const batX = vbw - pad - sideW;
    d.batteries.forEach((b, i) => {
      const by = houseY - batsH / 2 + i * (batH + 8);
      nodes.push({ t: "battery", i, x: batX, y: by, w: sideW, h: batH, compact: true });
      links.push({
        from: { x: batX, y: by + batH / 2 },
        to: housePort(house, "e", fan(i, d.batteries.length, 14)),
        flow: { type: "battery", index: i },
      });
    });
    nodes.push(house);
    const rowBottom = rowTop + sideH;

    const items = d.stackTiles;
    let vbh = rowBottom + pad;
    if (items.length) {
      const busY = rowBottom + lane;
      const rows = Math.ceil(items.length / cols);
      for (let r = 0; r < rows; r++) {
        const n = Math.min(cols, items.length - r * cols);
        const rowW = n * tileW + (n - 1) * gap;
        const x0 = Math.round((vbw - rowW) / 2);
        const y = busY + 22 + r * (tileH + gap + 22);
        const bY = r === 0 ? busY : y - 22;
        const row = { y: bY, targets: [] };
        for (let c = 0; c < n; c++) {
          const idx = r * cols + c;
          const x = x0 + c * (tileW + gap);
          nodes.push({ t: "stacktile", i: idx, x, y, w: tileW, h: tileH });
          row.targets.push({ x: x + tileW / 2, y, left: x, width: tileW, ref: ["stackTiles", idx] });
        }
        distribution.rows.push(row);
        vbh = y + tileH + pad;
      }
    }
    // Vehicles hang off the same feed as the tiles, one full-width panel each.
    d.vehicles.forEach((v, i) => {
      const h = (vehiclePhoto(v) ? vehicleArtH([v], vbw - 2 * pad - 16) + 96 : P.vehStackH || 210)
        + vehicleExtraH([v], vbw - 2 * pad);
      const bY = distribution.rows.length ? vbh - pad + gap : rowBottom + lane;
      const y = bY + 22;
      nodes.push({ t: "vehicle", i, x: pad, y, w: vbw - 2 * pad, h });
      distribution.rows.push({ y: bY, targets: [{ x: centerX, y, left: pad, width: vbw - 2 * pad, ref: ["vehicles", i] }] });
      vbh = y + h + pad;
    });
    return { vbw, vbh: Math.round(vbh), nodes, links, centerX, houseY, distribution };
  }

  // Each edge points away from the house and owns only its downstream loads.
  // The same tree supplies both live activation and cumulative animation distance.
  function consumerNetwork(L) {
    const house = L.nodes.find(n => n.t === "house");
    const { right, rows, gap } = L.distribution;
    const refs = targets => targets.flatMap(t => t.refs || [t.ref]);
    const edge = (from, to, targets, parent, straight = true) => {
      if (from.x === to.x && from.y === to.y) return parent;
      const index = L.links.length;
      L.links.push({ from, to, parent, straight, flow: { type: "consumer", refs: targets } });
      return index;
    };
    const branch = (origin, targets, axis, parent) => {
      const sides = [
        targets.filter(t => t[axis] < origin[axis]).sort((a, b) => b[axis] - a[axis]),
        targets.filter(t => t[axis] >= origin[axis]).sort((a, b) => a[axis] - b[axis]),
      ];
      for (const side of sides) {
        let from = origin, previous = parent;
        side.forEach((target, i) => {
          const junction = { ...origin, [axis]: target[axis] };
          const feed = edge(from, junction, refs(side.slice(i)), previous);
          edge(junction, { x: target.x, y: target.y }, target.refs || [target.ref], feed);
          from = junction;
          previous = feed;
        });
      }
    };
    if (right) {
      const origin = { x: right.x, y: house.y };
      const feed = edge(housePort(house, "e"), origin, refs(right.targets), null, false);
      branch(origin, right.targets, "y", feed);
    }
    if (rows.length) {
      const first = rows[0].targets;
      // A shared down-feed must use a tile gap, never pass through an appliance.
      const gaps = first.slice(1).map((t, i) => (first[i].left + first[i].width + t.left) / 2);
      const choices = gaps.length ? gaps : [first[0].left - gap / 2];
      const x = rows.length === 1 ? house.x
        : choices.reduce((a, b) => Math.abs(a - house.x) <= Math.abs(b - house.x) ? a : b);
      let from = housePort(house, "s"), parent = null;
      rows.forEach((row, i) => {
        const junction = { x, y: row.y };
        const feed = edge(from, junction, refs(rows.slice(i).flatMap(r => r.targets)), parent, i > 0);
        branch(junction, row.targets, "x", feed);
        from = junction;
        parent = feed;
      });
    }
    return L;
  }

  // A consumer that just switched off stays on screen for a minute, so devices
  // that cycle (fridge, pump) don't make the whole layout jump back and forth.
  const IDLE_HOLD_MS = 60000;
  function idleFor(seen, entity, idle, now) {
    if (!idle) { seen.set(entity, now); return false; }
    const last = seen.get(entity);
    return last == null || now - last > IDLE_HOLD_MS;
  }

  function liveFlow(link, data) {
    switch (link.flow.type) {
      case "pv":
        return { cls: "prod", on: data.pvTotal > 5, rev: false };
      case "grid":
        return { cls: data.gridImport ? "cons" : "prod",
          on: data.gridImport || data.gridExport, rev: data.gridExport };
      case "battery": {
        const battery = data.batteries[link.flow.index];
        return { cls: battery.charging ? "prod" : "disch",
          on: battery.active, rev: battery.charging };
      }
      case "consumer":
        return { cls: "cons", on: link.flow.refs.some(([collection, i]) => data[collection][i].active), rev: false };
      default:
        throw new Error("Unknown energy flow connection: " + link.flow.type);
    }
  }

  /**
   * Run the router over a finished layout. Every node becomes an obstacle;
   * source and target boxes are exempted so ports stay reachable.
   */
  function routeLinks(L, cell) {
    const R = new Router(L.vbw, L.vbh, cell);
    const rects = [];
    L.nodes.forEach((n) => {
      if (n.t === "house") {
        // treat the house as a square so lines keep a clean distance
        const r = { x: n.x - n.r, y: n.y - n.r, w: 2 * n.r, h: 2 * n.r, t: "house" };
        R.addBox(r.x, r.y, r.w, r.h, 6);
        rects.push(r);
        return;
      }
      if (n.t === "bus" || n.t === "vbus") return;
      R.addBox(n.x, n.y, n.w, n.h, 8);
      rects.push({ x: n.x, y: n.y, w: n.w, h: n.h, t: n.t });
    });

    // free vertical / horizontal corridors used as preferred routing lanes
    const lanes = { x: [], y: [] };
    const xs = rects.map((r) => [r.x, r.x + r.w]).flat().sort((p, q) => p - q);
    for (let i = 0; i < xs.length - 1; i++) {
      const gapW = xs[i + 1] - xs[i];
      if (gapW > 46) lanes.x.push(Math.round((xs[i] + xs[i + 1]) / 2));
    }
    const ys = rects.map((r) => [r.y, r.y + r.h]).flat().sort((p, q) => p - q);
    for (let i = 0; i < ys.length - 1; i++) {
      const gapH = ys[i + 1] - ys[i];
      if (gapH > 46) lanes.y.push(Math.round((ys[i] + ys[i + 1]) / 2));
    }

    const touching = (p) => rects.filter((r) =>
      p.x >= r.x - 14 && p.x <= r.x + r.w + 14 && p.y >= r.y - 14 && p.y <= r.y + r.h + 14);

    // Routes are laid one after another and each finished one becomes an
    // obstacle for the next, so wires no longer cross or run on top of each
    // other. Longer links go first: they have the least freedom, and letting
    // them claim their corridor early keeps the short ones out of their way.
    const placed = [];
    const ends = [];
    L.links.forEach((k) => { ends.push(k.from, k.to); });
    const order = L.links.map((k, i) => ({ k, i }))
      .sort((a, b) => (Math.abs(b.k.to.x - b.k.from.x) + Math.abs(b.k.to.y - b.k.from.y))
                    - (Math.abs(a.k.to.x - a.k.from.x) + Math.abs(a.k.to.y - a.k.from.y)));

    order.forEach(({ k }) => {
      if (k.fixed) {
        // hand-placed lanes that are known to be clear (left column feeds)
        const pts = simplify([k.from, { x: k.viaX, y: k.from.y }, { x: k.viaX, y: k.to.y }, k.to]);
        k.d = toPath(pts, Math.max(9, cell));
        placed.push(pts);
        return;
      }
      if (k.straight) {
        k.d = `M ${k.from.x} ${k.from.y} L ${k.to.x} ${k.to.y}`;
        placed.push([k.from, k.to]);
        return;
      }
      const skip = new Set(touching(k.from).concat(touching(k.to)));
      const obstacles = rects.filter((r) => !skip.has(r));

      // Score every clear shape by length, corner count and — decisively —
      // how much it conflicts with what has already been drawn.
      let best = null;
      const consider = (pts, bonus) => {
        if (polyBlocked(pts, obstacles, 5)) return;
        const cost = polyLen(pts) + (pts.length - 2) * 26
                   + conflictScore(pts, placed, ends) - (bonus || 0);
        if (!best || cost < best.cost) best = { cost, pts };
      };

      // The hand-placed viaX/viaY lanes still get a head start, but they no
      // longer win unconditionally — previously a preferred lane was taken even
      // when it ran straight through another wire.
      if (k.viaX != null) {
        consider(simplify([k.from, { x: k.viaX, y: k.from.y }, { x: k.viaX, y: k.to.y }, k.to]), 150);
      }
      if (k.viaY != null) {
        consider(simplify([k.from, { x: k.from.x, y: k.viaY }, { x: k.to.x, y: k.viaY }, k.to]), 150);
      }
      // Nudged variants of those lanes, so a blocked corridor can shift aside
      // instead of forcing the route into a completely different shape.
      if (k.viaX != null) {
        [-34, -22, -12, 12, 22, 34].forEach((dx) => {
          consider(simplify([k.from, { x: k.viaX + dx, y: k.from.y },
                             { x: k.viaX + dx, y: k.to.y }, k.to]), 60);
        });
      }
      candidates(k.from, k.to, lanes).forEach((pts) => consider(pts, 0));

      // Fall back to A* when every shape is blocked by a tile.
      const pts = best ? best.pts : R.route(k.from, k.to, [...skip]);
      k.d = toPath(pts, Math.max(9, cell));
      placed.push(pts);
    });
    const measure = document.createElementNS("http://www.w3.org/2000/svg", "path");
    L.links.forEach(k => {
      measure.setAttribute("d", k.d);
      k.length = measure.getTotalLength();
      const parent = k.parent == null ? null : L.links[k.parent];
      k.distance = parent ? parent.distance + parent.length : 0;
    });
    return L;
  }

  // ------------------------------------------------------------------ styles
  const CARD_CSS = `
    :host { display:block; }
    /* Colours come from custom properties so the theme can be changed from the
       card configuration without rebuilding this stylesheet. */
    :host {
      --sc-bg-center: #1a2655;
      --sc-bg-edge: #05070f;
      --sc-bg-hold: 33%;
      --sc-tile: rgba(255,255,255,.055);
      --sc-tile-line: rgba(150,195,255,.22);
      /* Everything below is swapped wholesale by _applyTheme() when the light
         scheme is picked, so a single stylesheet serves both looks. */
      --sc-ink: #fff;
      --sc-ink-soft: #a9ddff;
      --sc-ink-body: #dbe6f5;
      --sc-accent: #7fd4ff;
      --sc-halo: rgba(5,12,24,.95);
      --sc-text-stroke: rgba(0,0,0,.28);
      --sc-chip-bg: rgba(255,255,255,.07);
      --sc-chip-line: rgba(150,190,230,.28);
      --sc-chip-shadow: inset 0 0 14px rgba(90,160,220,.08), 0 3px 12px rgba(0,0,0,.18);
      --sc-frame-fill: rgba(255,255,255,.045);
      --sc-frame-line: rgba(96,184,255,.5);
      --sc-frame-glow: drop-shadow(0 0 12px rgba(55,160,255,.14));
      --sc-cell-fill: rgba(255,255,255,.055);
      --sc-cell-line: rgba(135,200,255,.22);
      --sc-wrap-line: rgba(120,180,255,0.16);
      --sc-wrap-shadow: 0 0 60px rgba(0,120,255,0.08), inset 0 0 90px rgba(0,0,0,0.42);
      --sc-bar-bg: rgba(255,255,255,0.08);
      --sc-prod: #22e6a4;
      --sc-cons: #ff5f6d;
      --sc-disch: #ffb028;
      --sc-idle: rgba(125,155,195,.16);
      --sc-pv-fill: rgba(34,230,164,0.055);
      --sc-pv-line: rgba(34,230,164,0.38);
      --sc-pv-glow: drop-shadow(0 0 12px rgba(34,230,164,.12));
      --sc-title-glow: 0 0 12px rgba(0,190,255,.55);
      --sc-center-glow: drop-shadow(0 0 16px rgba(0,170,255,.35));
      --sc-glow-prod: rgba(34,230,164,.95);
      --sc-glow-cons: rgba(255,95,109,.95);
      --sc-glow-disch: rgba(255,176,40,.9);
    }
    .wrap {
      position:relative; border-radius:22px; overflow:hidden;
      /* Radial wash: the accent colour holds across the middle of the card and
         only gives way to the darker edge colour towards the rim, so the
         corners stay calm without the whole panel looking washed out. The
         ellipse is wider than tall to match a 16:9 stage. */
      background:
        radial-gradient(ellipse 128% 150% at 50% 45%,
          var(--sc-bg-center) 0%,
          var(--sc-bg-center) var(--sc-bg-hold),
          var(--sc-bg-edge) 100%);
      background-color: var(--sc-bg-edge);
      border:1px solid var(--sc-wrap-line);
      box-shadow: var(--sc-wrap-shadow);
      padding:14px 12px 10px; color:var(--sc-ink-body);
      font-family: "Segoe UI", Roboto, system-ui, sans-serif;
      container-type: inline-size;
    }
    /* The light scheme uses a different construction: a diagonal drift from the
       near-white core colour into the saturated rim colour, with a soft white
       bloom sitting behind the house. A purely radial wash left the card almost
       entirely white, because the stage is far wider than it is tall. */
    :host([data-light]) .wrap {
      background:
        radial-gradient(ellipse 62% 88% at 46% 44%,
          rgba(255,255,255,.88) 0%,
          rgba(255,255,255,.40) var(--sc-bg-hold),
          rgba(255,255,255,0) 72%),
        linear-gradient(132deg,
          var(--sc-bg-center) 0%,
          var(--sc-bg-edge) 72%,
          var(--sc-bg-edge) 100%);
      background-color: var(--sc-bg-edge);
    }
    .hdr { display:flex; align-items:flex-start; justify-content:space-between; gap:10px; padding:2px 8px 10px; flex-wrap:wrap; }
    .hdr-left { display:flex; flex-direction:column; gap:3px; min-width:0; }
    .hdr .t { font-size:16px; letter-spacing:.14em; text-transform:uppercase; color:var(--sc-ink);
              text-shadow:var(--sc-title-glow); font-weight:600; }
    .hdr .meter { font-size:12px; line-height:1.35; color:var(--sc-ink); font-weight:550; }
    .hdr .meter strong { color:var(--sc-accent); font-weight:650; }
    .status-chips { display:flex; justify-content:flex-end; gap:7px; flex-wrap:wrap; }
    .status-chip {
      display:flex; align-items:center; gap:6px; min-height:30px; padding:0 11px;
      border:1px solid var(--sc-chip-line); border-radius:17px;
      background:var(--sc-chip-bg); color:var(--sc-ink); font-size:13px; font-weight:600;
      box-shadow:var(--sc-chip-shadow);
    }
    .status-chip ha-icon { --mdc-icon-size:17px; color:var(--sc-accent); }
    :host([data-mode="narrow"]) .hdr { justify-content:flex-start; }
    :host([data-mode="narrow"]) .status-chips { justify-content:flex-start; }
    :host([data-mode="narrow"]) .status-chip { font-size:12px; min-height:27px; padding:0 9px; }
    svg { width:100%; height:auto; display:block; overflow:visible; }
    .glass { fill: var(--sc-tile); stroke: var(--sc-tile-line); stroke-width:1; }
    .pv-group { fill: var(--sc-pv-fill); stroke: var(--sc-pv-line); stroke-width:1.3;
                filter: var(--sc-pv-glow); }
    /* While the panels produce, the PV band glows warm like sunlight. */
    .pv-group.producing { stroke: rgba(255,176,64,.75);
      filter: drop-shadow(0 0 10px rgba(255,150,40,.45)) drop-shadow(0 0 26px rgba(255,140,30,.22));
      animation: pvSun 4s ease-in-out infinite; }
    @keyframes pvSun { 50% { filter: drop-shadow(0 0 14px rgba(255,160,50,.6)) drop-shadow(0 0 34px rgba(255,140,30,.3)); } }
    .pv-cell { fill: var(--sc-cell-fill); stroke: var(--sc-pv-line); stroke-width:1; opacity:.8; }
    .pv-title { fill:var(--sc-ink); font-size:14px; font-weight:650; letter-spacing:.13em; }
    .pv-total { fill:var(--sc-ink); font-size:20px; font-weight:750; stroke:var(--sc-halo); stroke-width:4px; }
    .pv-total-sm { fill:var(--sc-ink); font-size:15px; font-weight:750; stroke:var(--sc-halo); stroke-width:4px; }
    /* Frame around a value that sits on its own wire. It carries the colour of
       the flow it belongs to, so it reads as part of the cable run. */
    .label-chip { fill:none; stroke:var(--sc-prod); stroke-width:1.5;
                  filter:drop-shadow(0 0 6px var(--sc-glow-prod, rgba(34,230,164,.5))); }
    .pv-bus { fill:none; stroke:var(--sc-prod); stroke-width:1.7; stroke-linecap:round;
              filter:drop-shadow(0 0 4px var(--sc-glow-prod, rgba(34,230,164,.65))); }
    .group-frame { fill:var(--sc-frame-fill); stroke:var(--sc-frame-line); stroke-width:1.4;
                   filter: var(--sc-frame-glow); }
    .group-cell { fill:var(--sc-cell-fill); stroke:var(--sc-cell-line); stroke-width:1; }
    .group-title { fill:var(--sc-ink); font-size:14px; font-weight:700; letter-spacing:.13em; }
    .cell-name { fill:var(--sc-ink); font-size:13px; font-weight:700; }
    .cell-state { fill:var(--sc-ink-soft); font-size:12px; font-weight:650; }
    .cell-metric { fill:var(--sc-ink); font-size:11px; font-weight:600; }
    .tileLabel { fill:var(--sc-ink); font-size:13px; font-weight:600; }
    .tileVal { fill:var(--sc-ink); font-size:17px; font-weight:650; }
    .tileSub { fill:var(--sc-ink); font-size:12px; font-weight:550; }
    text { font-family:inherit; fill:var(--sc-ink); paint-order:stroke;
           stroke:var(--sc-text-stroke); stroke-width:.35px; }
    /* A wire is drawn in three layers so it reads as a real conductor rather
       than a moving dashed line:
         .wire-halo  a wide, very soft bloom around energised cable
         .wire-core  the cable itself, always visible, dim when nothing flows
         .wire-tail  a travelling capsule of light
         .wire-head  a short bright crest riding at the front of that capsule
       The two moving layers share one period, so they stay locked together and
       read as a single pulse with a trailing glow. */
    .flow { fill:none; stroke-linecap:round; stroke-linejoin:round; }

    .wire-core { stroke-width:2.6; opacity:.30; }
    .wire-halo { stroke-width:10; opacity:.07; }
    /* A 30 % line vanishes on pale paper, so the resting cable is drawn a
       little firmer and its bloom a little wider in the light scheme. */
    :host([data-light]) .wire-core { stroke-width:2.8; opacity:.48; }
    :host([data-light]) .wire-halo { stroke-width:11; opacity:.11; }
    :host([data-light]) .wire-core.live { animation:none; opacity:.5; }

    .flow.prod  { stroke:var(--sc-prod); }
    .flow.cons  { stroke:var(--sc-cons); }
    .flow.disch { stroke:var(--sc-disch); }
    .flow.idle  { stroke:var(--sc-idle); opacity:1; }

    /* A surge is built from stacked segments that all end at the same leading
       edge but reach progressively further back, each dimmer and thinner than
       the one in front. That yields a comet with a genuinely fading tail
       instead of the hard-edged capsule a single dash pattern produces — the
       hard edges were what made the old version read as a repeating pattern
       rather than as something flowing. */
    /* Fixed SVG-unit spacing and distance from the house keep a pulse continuous
       through every junction. Reverse flow shares the opposite leading edge. */
    .cm1 { stroke-width:4.2; opacity:1.0; stroke-dasharray:5 95; stroke-dashoffset:5; }
    .cm1.run { animation: cm1f var(--sp,3s) linear infinite; animation-delay:var(--dl,0s); }
    @keyframes cm1f { from { stroke-dashoffset:calc(5px + var(--fo,0px)); } to { stroke-dashoffset:calc(-95px + var(--fo,0px)); } }
    .cm2 { stroke-width:3.9; opacity:0.55; stroke-dasharray:12 88; stroke-dashoffset:12; }
    .cm2.run { animation: cm2f var(--sp,3s) linear infinite; animation-delay:var(--dl,0s); }
    @keyframes cm2f { from { stroke-dashoffset:calc(12px + var(--fo,0px)); } to { stroke-dashoffset:calc(-88px + var(--fo,0px)); } }
    .cm3 { stroke-width:3.5; opacity:0.33; stroke-dasharray:22 78; stroke-dashoffset:22; }
    .cm3.run { animation: cm3f var(--sp,3s) linear infinite; animation-delay:var(--dl,0s); }
    @keyframes cm3f { from { stroke-dashoffset:calc(22px + var(--fo,0px)); } to { stroke-dashoffset:calc(-78px + var(--fo,0px)); } }
    .cm4 { stroke-width:3.1; opacity:0.19; stroke-dasharray:35 65; stroke-dashoffset:35; }
    .cm4.run { animation: cm4f var(--sp,3s) linear infinite; animation-delay:var(--dl,0s); }
    @keyframes cm4f { from { stroke-dashoffset:calc(35px + var(--fo,0px)); } to { stroke-dashoffset:calc(-65px + var(--fo,0px)); } }
    .cm5 { stroke-width:2.7; opacity:0.1; stroke-dasharray:50 50; stroke-dashoffset:50; }
    .cm5.run { animation: cm5f var(--sp,3s) linear infinite; animation-delay:var(--dl,0s); }
    @keyframes cm5f { from { stroke-dashoffset:calc(50px + var(--fo,0px)); } to { stroke-dashoffset:calc(-50px + var(--fo,0px)); } }
    .cm6 { stroke-width:2.3; opacity:0.045; stroke-dasharray:68 32; stroke-dashoffset:68; }
    .cm6.run { animation: cm6f var(--sp,3s) linear infinite; animation-delay:var(--dl,0s); }
    @keyframes cm6f { from { stroke-dashoffset:calc(68px + var(--fo,0px)); } to { stroke-dashoffset:calc(-32px + var(--fo,0px)); } }
    /* Shared leading edge on the left; identical for every layer. */
    .cm1.run.rev, .cm2.run.rev, .cm3.run.rev,
    .cm4.run.rev, .cm5.run.rev, .cm6.run.rev { animation-name: cm-rev; }
    @keyframes cm-rev { from { stroke-dashoffset:calc(-100px + var(--fo,0px)); } to { stroke-dashoffset:var(--fo,0px); } }

    .cm1.prod  { filter:drop-shadow(0 0 7px var(--sc-glow-prod, rgba(34,230,164,.95))); }
    .cm1.cons  { filter:drop-shadow(0 0 7px var(--sc-glow-cons, rgba(255,95,109,.95))); }
    .cm1.disch { filter:drop-shadow(0 0 7px var(--sc-glow-disch, rgba(255,176,40,.9))); }

    .wire-core.live { animation: core-breathe calc(var(--sp,3s) * 1.3) ease-in-out infinite;
                      animation-delay:var(--dl,0s); }
    @keyframes core-breathe { 0%,100% { opacity:.28; } 50% { opacity:.46; } }

    /* Legacy look, still selectable from the configuration. */
    .dash { stroke-width:2.4; opacity:.9; stroke-dasharray: 6 12;
      animation: dashmove .216s linear infinite; animation-delay:var(--dl,0s); }
    @keyframes dashmove { from { stroke-dashoffset:var(--fo,0px); } to { stroke-dashoffset:calc(-18px + var(--fo,0px)); } }
    .dash.rev { animation-name:dashrev; }
    @keyframes dashrev { from { stroke-dashoffset:var(--fo,0px); } to { stroke-dashoffset:calc(18px + var(--fo,0px)); } }
    .flow-hidden { visibility:hidden; }
    .ev-badge { fill:var(--sc-panel, rgba(16,28,52,.9)); stroke-width:2; }
    .ev-photo-frame { fill:none; stroke:var(--sc-bar-bg); stroke-width:1.5; }
    .wire-steady { stroke-width:3; opacity:.8; }
    .center { filter: var(--sc-center-glow, drop-shadow(0 0 16px rgba(0,170,255,.35))); }
    .socbar-bg { fill: var(--sc-bar-bg); }
    /* Tiles used to breathe between 85% and 100% opacity permanently. It
       carried no information, and because a re-render restarted it at a random
       point the whole card appeared to shimmer. Tiles are now simply steady. */
    .pulse { opacity:1; }
    .clickable { cursor:pointer; }
    @media (prefers-reduced-motion: reduce) {
      .dash, .run, .wire-core.live, .pulse, .pv-group.producing { animation:none; }
    }`;

  // -------------------------------------------------------------- svg pieces
  // Icons are drawn as native <path>, never <foreignObject>. WebKit/Safari
  // does not apply the viewBox scale to foreignObject content the way Blink
  // does, so an <ha-icon> parked inside one lands at the wrong place and size
  // — which is exactly what made the icons scatter across the card in Safari.
  // A native path is laid out by the same transform as everything else and is
  // therefore identical in Safari, Edge/Chromium and Brave.
  const ICONS = (window.__glassEnergyFlowIconCache = window.__glassEnergyFlowIconCache || {});

  /**
   * Resolve an "mdi:name" to its raw path data by asking Home Assistant's own
   * <ha-icon> once and caching the result. Returns null until it is known;
   * callers redraw when the promise settles.
   */
  function iconPath(name, onReady) {
    const key = name || "mdi:flash";
    if (ICONS[key] !== undefined) return ICONS[key];
    if (ICONS["__p_" + key]) return null;             // already in flight
    ICONS["__p_" + key] = true;
    const probe = document.createElement("ha-icon");
    probe.setAttribute("icon", key);
    probe.style.cssText = "position:fixed;left:-9999px;top:-9999px;opacity:0;pointer-events:none";
    document.body.appendChild(probe);
    let tries = 0;
    const look = () => {
      const inner = probe.shadowRoot && probe.shadowRoot.querySelector("ha-svg-icon");
      const p = inner && inner.shadowRoot && inner.shadowRoot.querySelector("path");
      const d = p && p.getAttribute("d");
      if (d) {
        ICONS[key] = d;
        probe.remove();
        if (onReady) onReady();
        return;
      }
      if (++tries > 60) { ICONS[key] = null; probe.remove(); return; }
      setTimeout(look, 50);
    };
    setTimeout(look, 0);
    return null;
  }

  const icon = (x, y, size, name, color, glow, onReady) => {
    const d = iconPath(name, onReady);
    const col = inkify(color || "#7fd4ff", LIGHT);
    // A neon bloom is invisible on a pale card, so the light scheme trades it
    // for a small cast shadow that lifts the symbol off the panel instead.
    const sh = LIGHT
      ? `filter:drop-shadow(0 0 7px ${col}55) drop-shadow(0 2px 3px rgba(40,70,150,.22))`
      : `filter:drop-shadow(0 0 6px ${glow || "rgba(0,180,255,.5)"})`;
    if (!d) {
      // Placeholder while the path is being resolved; replaced on redraw.
      return `<circle cx="${x + size / 2}" cy="${y + size / 2}" r="${size * 0.30}"
               fill="none" stroke="${col}" stroke-width="${Math.max(1, size * 0.08)}"
               opacity=".45"/>`;
    }
    // mdi paths live in a 24x24 box.
    const k = size / 24;
    return `<g transform="translate(${x} ${y}) scale(${k})" style="${sh}">
              <path d="${d}" fill="${col}"/>
            </g>`;
  };
  const artworkSvg = (x, y, size, img, name, color, glow, boxW) =>
    img
      ? `<image href="${esc(img)}" x="${x}" y="${y}" width="${boxW || size}" height="${size}" preserveAspectRatio="xMidYMid meet" style="filter:drop-shadow(${LIGHT ? "0 3px 8px rgba(64,96,190,.30)" : `0 0 6px ${glow || "rgba(0,180,255,.5)"}`})"/>`
      : icon(x, y, size, name, color, glow, REDRAW);

  // Bundled artwork: `image: builtin:<name>` loads <name>.png from next to
  // this module, switching to <name>-light.png in the light scheme where one exists.
  // `image: none` forces the icon.
  const BUILTIN_BASE = new URL("./", import.meta.url).href;
  const BUILTIN_LIGHT = new Set(["home", "grid", "battery", "battery-stack", "ev", "ev-plugged",
    "solar-roof", "solar-balcony", "solar-garage", "solar-ground"]);
  const resolveImage = (img) => {
    if (!img || img === "none") return null;
    if (!String(img).startsWith("builtin:")) return img;
    const name = String(img).slice(8);
    return BUILTIN_BASE + (LIGHT && BUILTIN_LIGHT.has(name) ? name + "-light" : name) + ".png";
  };
  const artwork = (x, y, size, img, ...rest) => artworkSvg(x, y, size, resolveImage(img), ...rest);

  // Set by the card while it renders, so a late-arriving icon path can trigger
  // exactly one repaint instead of every pending icon triggering its own.
  let REDRAW = null;
  // Whether the light scheme is active. Read by icon()/artwork(), which are
  // plain functions outside the element and so cannot reach the config.
  let LIGHT = false;
  // Text boost for the current frame. The drawing is scaled to the card width,
  // so on a tablet or a narrow column every font shrinks with it; the key
  // figures are drawn larger in drawing units to stay readable on screen.
  let TB = 1;
  const fz = (px, cap) => Math.round(px * Math.min(TB, cap || 9) * 10) / 10;

  /** Fit a label to the tile width by shrinking the font, then ellipsising. */
  function fitText(txt, maxW, fontSize) {
    const t = String(txt == null ? "" : txt);
    const avg = fontSize * 0.55;
    const max = Math.max(3, Math.floor(maxW / avg));
    return t.length <= max ? t : t.slice(0, max - 1) + "…";
  }

  // One clock for all branches; animation shows activity, not source percentages.
  const T0 = (typeof performance !== "undefined" ? performance.now() : Date.now()) / 1000;
  const nowSec = () => (typeof performance !== "undefined" ? performance.now() : Date.now()) / 1000 - T0;

  function wireDelay(duration = 1.2) {
    return (-(nowSec() % duration)).toFixed(3) + "s";
  }

  /**
   * Draw one wire. `style` picks the look:
   *   puls   layered conductor with a travelling crest (default)
   *   strich the original moving dashes
   *   ruhig  no motion at all
   */
  function wireSvg(dAttr, cls, on, rev, distance, style) {
    if (!dAttr) return "";
    const c = on ? cls : "idle";
    const hidden = on ? "" : " flow-hidden";
    const r = rev ? " rev" : "";
    const period = style === "strich" ? 18 : 100;
    const sp = ` style="--sp:1.2s;--fo:${((distance || 0) % period).toFixed(3)}px"`;
    if (style === "strich") {
      return `<path class="flow wire-core ${c}" d="${dAttr}"/>
        <path class="flow ${c} dash${r}${hidden}" d="${dAttr}"${sp}/>`;
    }
    if (style === "ruhig") {
      return `<path class="flow wire-core ${c}${on ? " wire-steady" : ""}" d="${dAttr}"/>`;
    }
    // Keep the same DOM nodes when a load turns on/off; hidden pulses keep time.
    let out = `<path class="flow wire-halo ${c}${hidden}" d="${dAttr}"/>
      <path class="flow wire-core ${c}${on ? " live" : ""}" d="${dAttr}"${sp}/>`;
    for (let i = 6; i >= 1; i--) {
      out += `<path class="flow cm${i} ${c} run${r}${hidden}" d="${dAttr}"${sp}/>`;
    }
    return out;
  }

  /**
   * Update `live` so it matches `next`, touching only what actually differs.
   * Returns false when the two trees are shaped differently, in which case the
   * caller falls back to a full rebuild.
   *
   * Patching matters because the card re-renders several times a second: a
   * wholesale replacement restarts every CSS animation and forces every icon to
   * be looked up again, which shows up as the whole card flickering.
   */
  function patchSvg(live, next) {
    if (!live || !next) return false;
    if (live.tagName !== next.tagName) return false;
    if (live.childElementCount !== next.childElementCount) return false;

    // Attributes: apply differences, remove what is gone. `style` is skipped
    // when the incoming element carries none, so the phase offsets written
    // afterwards by _syncPhases survive.
    const seen = new Set();
    for (const a of next.attributes) {
      seen.add(a.name);
      if (a.name === "style") {
        const delay = live.style.getPropertyValue("--dl");
        if (live.getAttribute("style") !== a.value) live.setAttribute("style", a.value);
        if (delay) live.style.setProperty("--dl", delay);
        continue;
      }
      if (a.name === "class" && live.classList.contains("rev") !== next.classList.contains("rev")) {
        live.style.setProperty("--dl", wireDelay(next.classList.contains("dash") ? .216 : 1.2));
      }
      if (live.getAttribute(a.name) !== a.value) live.setAttribute(a.name, a.value);
    }
    for (const a of [...live.attributes]) {
      if (!seen.has(a.name) && a.name !== "style") live.removeAttribute(a.name);
    }

    // Leaf text (values, labels) is the part that genuinely changes.
    if (!next.childElementCount) {
      if (live.textContent !== next.textContent) live.textContent = next.textContent;
      return true;
    }
    const lc = live.children, nc = next.children;
    for (let i = 0; i < nc.length; i++) {
      if (!patchSvg(lc[i], nc[i])) return false;
    }
    return true;
  }

  function tileSvg(n, o) {
    const cx = n.x + n.w / 2;
    const k = o.scale == null ? 1 : o.scale;             // tile scale factor
    const size = Math.round((o.iconSize || 28) * k);
    const fLabel = fz(Math.max(9, Math.round(14 * k)), 1.3);
    const fVal = fz(Math.max(11, Math.round(20 * k)));
    const fSub = fz(Math.max(8, Math.round(13 * k)), 1.3);
    const padTop = Math.round(8 * k);
    const inner = n.w - 12;
    const subY = n.y + n.h - Math.round(8 * k);
    // Stacked from the bottom edge by the actual font sizes, so boosted text
    // never runs into the line above it.
    const valueY = o.sub ? subY - fSub - 3 : n.y + n.h - Math.round(10 * k);
    const labelY = valueY - Math.round(fVal * 0.95) - 3;
    // photos read poorly at glyph size, so grow them into the free space above
    // the label while keeping a small breathing gap
    const artMax = labelY - fLabel - (n.y + padTop) - 4;
    const art = o.image ? Math.round(clamp(size * 1.5, size, Math.max(size, Math.min(artMax, inner)))) : size;
    const artY = n.y + padTop + Math.max(0, Math.round((artMax - art) / 2));
    return `<g class="pulse${o.entity ? " clickable" : ""}"${o.entity ? ` data-entity="${esc(o.entity)}"` : ""}>
      <rect class="glass" x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="${Math.round(14 * k)}"/>
      ${artwork(cx - art / 2, artY, art, o.image, o.icon, o.color, o.glow)}
      <text class="tileLabel" x="${cx}" y="${labelY}" text-anchor="middle" font-size="${fLabel}">${esc(fitText(o.label, inner, fLabel))}</text>
      <text class="tileVal" x="${cx}" y="${valueY}" text-anchor="middle" font-size="${fVal}">${esc(fitText(o.value, inner, fVal))}</text>
      ${o.sub ? `<text class="tileSub" x="${cx}" y="${subY}" text-anchor="middle" font-size="${fSub}">${esc(fitText(o.sub, inner, fSub))}</text>` : ""}
    </g>`;
  }

  /**
   * Width of a piece of text in the card's own font, measured rather than
   * estimated. A per-character average is fine for shrinking a value until it
   * fits a tile, but not for drawing a frame around it: "1,70 kW" is far wider
   * than seven average characters because the space and the capital W are, and
   * the frame ended up cutting through its own text.
   */
  const TEXTW = new Map();
  function measureText(txt, size, weight) {
    const key = size + "/" + weight + "/" + txt;
    const hit = TEXTW.get(key);
    if (hit !== undefined) return hit;
    let w;
    try {
      const g = (measureText._c || (measureText._c =
        document.createElement("canvas").getContext("2d")));
      g.font = `${weight} ${size}px "Segoe UI", Roboto, system-ui, sans-serif`;
      w = g.measureText(txt).width;
    } catch (e) {
      w = txt.length * size * 0.55;               // canvas unavailable
    }
    TEXTW.set(key, w);
    return w;
  }

  /** Height of the frame drawn around a label of this size. */
  function labelH(size) {
    return size * 0.92 + size * 0.26 + 2 * (2 + size * 0.24);
  }

  /**
   * Baseline for a label that should sit midway down a vertical wire, keeping
   * at least `minGap` between its frame and whatever the wire starts at.
   */
  function labelY(top, bottom, size, minGap) {
    const h = labelH(size);
    const free = Math.max(0, bottom - top - h);
    const off = Math.max(minGap, free / 2);
    return top + off + size * 0.92 + 2 + size * 0.24;
  }

  function labelBox(l) {
    const size = l.size || 18;
    // The label is painted with a 4 px halo stroke under the fill, so its ink
    // reaches 2 px past the glyphs on every side.
    const HALO = 2;
    // Measured against the rendered text: digits reach 0.92 em above the
    // baseline and the comma 0.26 em below it. Deriving the height from a
    // single line-height factor put the box off centre and clipped the tops.
    const asc = size * 0.92, desc = size * 0.26, pad = size * 0.24;
    const w = measureText(String(l.text || ""), size, l.weight || 750)
              + 2 * HALO + size * 0.85;
    const h = asc + desc + 2 * (HALO + pad);
    return { x: +(l.x - w / 2).toFixed(1), y: +(l.y - asc - HALO - pad).toFixed(1),
             w: +w.toFixed(1), h: +h.toFixed(1) };
  }

function step1Image(config, light) {
  return light && config.image_light ? config.image_light : config.image;
}

function step1Fit(text, width, size, weight) {
  let result=size;
  while(result>8 && measureText(String(text),result,weight)>width)result--;
  return result;
}

function step1Grid(n,d,config) {
  const compact=n.compact;
  const size=fz(compact?16:26,1.3), labelSize=fz(compact?11:16,1.25);
  const value=fmtW(d.gridDisplayValue);
  const name=d.gridDisplayValue == null ? T("Netz nicht verfügbar")
    : d.gridDisplayValue > 0 ? T("Netzbezug")
    : d.gridDisplayValue < 0 ? T("Einspeisung") : config.name || T("Netz");
  const image=step1Image(config,LIGHT) || "builtin:grid";
  // a wider box spends its extra room on a larger pylon
  const art=compact?1:clamp(n.w/252,1,1.25);
  const left=n.x+Math.round((compact?61:111)*art), room=n.x+n.w-left-12;
  const imgW=Math.round((compact?45:86)*art), imgH=Math.round((compact?60:102)*art);
  const body=`<g class="clickable step1-grid" data-entity="${esc(config.entity)}">
    <rect class="glass" x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="16"/>
    ${artwork(n.x+12,n.y+9,imgH,image,config.icon||"mdi:transmission-tower", "#7fd4ff",undefined,imgW)}
    <text class="step1-grid-label" x="${left}" y="${n.y+Math.round(labelSize*(compact?1.9:1.85))}"
      style="font-size:${step1Fit(name,room,labelSize,600)}px;font-weight:600;fill:var(--sc-ink-soft)">${esc(name)}</text>
    <text class="step1-grid-value" x="${left}" y="${n.y+Math.round(labelSize*(compact?1.9:1.85)+size*(compact?1.3:1.25))}"
      style="font-size:${step1Fit(value,room,size,700)}px;font-weight:700">${esc(value)}</text>
    ${!compact?`<path d="M ${n.x+16} ${n.y+113} H ${n.x+n.w-16}" stroke="var(--sc-tile-line)" stroke-width="1"/>`:""}
    ${config.import_today?`<text class="step1-grid-daily" x="${n.x+14}" y="${n.y+(compact?90:134)}" style="font-size:${(compact?9:fz(14,1.2))}px;fill:var(--sc-ink-soft)">${T("Bezug heute")}</text>
      <text x="${n.x+n.w-14}" y="${n.y+(compact?90:134)}" text-anchor="end"
       style="font-size:${(compact?10:fz(15,1.2))}px">${esc(fmtKWh(d.gridImportToday))}</text>`:""}
    ${config.export_today?`<text class="step1-grid-daily" x="${n.x+14}" y="${n.y+(compact?109:155)}" style="font-size:${(compact?9:fz(14,1.2))}px;fill:var(--sc-ink-soft)">${T("Einspeisung")}</text>
      <text x="${n.x+n.w-14}" y="${n.y+(compact?109:155)}" text-anchor="end"
       style="font-size:${(compact?10:fz(15,1.2))}px">${esc(fmtKWh(d.gridExportToday))}</text>`:""}
  </g>`;
  return body;
}

// Optional day values (e.g. charged / discharged today) sit as extra lines at
// the bottom of a battery tile; every tile in a layout gets the same height.
const BAT_METRIC_LINE = { full: 17, compact: 14 };
function batteryMetricH(d, compact) {
  const n = Math.max(0, ...d.batteries.map((b) => (b.metricValues || []).length));
  return n * (compact ? BAT_METRIC_LINE.compact : BAT_METRIC_LINE.full);
}

function step1Battery(x,y,w,h,b,compact) {
  const metrics=(b.metricValues||[]).slice(0,2);
  const lineH=compact?BAT_METRIC_LINE.compact:BAT_METRIC_LINE.full, fM=compact?10:fz(11,1.2);
  const boxH=h;
  h=h-metrics.length*lineH;
  const level=b.socValue==null?0:clamp(b.socValue,0,100);
  const accent=level<=15?"#ff5d6c":level>=95?"#22e6a4":"#37c8ff";
  const label=b.name||"";
  const state=b.powerValue==null?"":T(b.charging?"lädt":b.active?"entlädt":"hält");
  const power=`${fmtW(b.powerValue)}${state?" · "+state:""}`;
  const image=step1Image(b,LIGHT) || "builtin:battery";
  const art=compact?1:clamp(w/234,1,1.2);
  const artW=Math.round((compact?31:57)*art), artH=Math.min(h-10,Math.round((compact?44:59)*art));
  const artX=x+w-artW-10, textX=x+(compact?29:36);
  const room=artX-textX-7;
  const soc=b.socValue==null?"–":Math.round(level)+" %";
  // charge level in green while charging, red while discharging, neutral at rest
  // The three lines share the box height; larger text is only taken as far
  // as it still fits between the top edge and the power line at the bottom.
  const fit=Math.min(1,(h-20)/(fz(compact?17:26,1.25)*0.95+fz(compact?11:15,1.25)*2.1+6));
  const fSoc=Math.max(compact?17:23,fz(compact?17:26,1.25)*fit);
  const fName=Math.max(compact?11:14,fz(compact?11:15,1.25)*fit), fPow=fName;
  const socY=y+Math.round(5+fSoc*0.95), nameY=Math.min(socY+Math.round(fName*1.25), y+h-12-fPow);
  const socFill=b.charging?inkify("#22e6a4",LIGHT):b.active?inkify("#ff5d6c",LIGHT):"currentColor";
  const barW=compact?8:11,barH=compact?36:45,barX=x+12,barY=y+10;
  return `<g class="step1-battery clickable" data-entity="${esc(b.soc||b.power)}">
    <rect class="glass" x="${x}" y="${y}" width="${w}" height="${boxH}" rx="14"/>
    <rect class="socbar-bg" x="${barX}" y="${barY}" width="${barW}" height="${barH}" rx="4"/>
    <rect x="${barX}" y="${barY+barH*(1-level/100)}" width="${barW}" height="${barH*level/100}" rx="4" fill="${inkify(accent,LIGHT)}"/>
    ${artwork(artX,y+5,artH,image,b.icon||"mdi:battery",accent,undefined,artW)}
    <text class="step1-battery-soc" x="${textX}" y="${socY}"
      style="font-size:${step1Fit(soc,room,fSoc,700)}px;font-weight:700;fill:${socFill}">${esc(soc)}</text>
    <text class="step1-battery-name" x="${textX}" y="${nameY}"
      style="font-size:${step1Fit(label,room,fName,600)}px;font-weight:600;fill:var(--sc-ink-soft)">${esc(label)}</text>
    <text class="step1-battery-power" x="${textX}" y="${y+h-11}"
      style="font-size:${step1Fit(power,x+w-10-textX,fPow,650)}px;font-weight:650">${esc(power)}</text>
    ${metrics.map((m,j)=>{
      const t=`${m.label||""} ${fmtBy(m.unit||"kWh",m.value)}`.trim();
      return `<text class="step1-battery-metric" x="${textX}" y="${y+h-10+(j+1)*lineH}"
        style="font-size:${step1Fit(t,x+w-10-textX,fM,600)}px;font-weight:600;fill:var(--sc-ink-soft)">${esc(t)}</text>`;
    }).join("")}
  </g>`;
}

  function batterySvg(x,y,w,h,b,compact) { return step1Battery(x,y,w,h,b,compact); }

  const fmtDuration = (min) => {
    if (min == null || min <= 0) return null;
    const m = Math.round(min);
    return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")} h`;
  };

  // Extra values of a vehicle (service, odometer, …) sit in a quiet icon row;
  // the row wraps when the panel is too narrow for all of them.
  const vehicleMetricRows = (v, w) => {
    const n = (v.metricValues || []).length;
    return n ? Math.ceil(n / Math.max(1, Math.min(n, Math.floor((w - 16) / 56)))) : 0;
  };
  const vehicleExtraH = (vehicles, w) => Math.max(0, ...vehicles.map((v) => vehicleMetricRows(v, w) * 40));
  // Own photos are shown as a rounded, filled picture, which needs a taller box
  // than the wide drawn artwork.
  const vehiclePhoto = (v) => !!v.image && v.image !== "none" && !String(v.image).startsWith("builtin:");
  const vehicleArtH = (vehicles, artW) =>
    Math.round(artW / (vehicles.some(vehiclePhoto) ? 1.9 : 3.5));
  let photoSeq = 0;

  /**
   * One vehicle: the car (at the charging pillar while plugged in, with the
   * cable coiled up otherwise) across the top; charge level and charging power
   * as the two big values underneath, then name/status, the optional icon row
   * and the charge bar along the bottom. Custom photos get a plug badge
   * instead of the drawn pillar, so the connection state stays visible.
   */
  function vehicleSvg(x, y, w, h, v, compact) {
    const level = v.socValue == null ? 0 : clamp(v.socValue, 0, 100);
    const accent = v.charging ? "#22e6a4" : level <= 15 ? "#ff5d6c" : "#37c8ff";
    const green = inkify("#22e6a4", LIGHT);
    const full = v.plugged && !v.charging && v.socValue != null
      && level >= (v.targetSoc ?? 100) - 1;
    const status = T(v.charging ? "Lädt" : full ? "Voll" : v.plugged ? "Verbunden" : "Nicht verbunden");
    const custom = vehiclePhoto(v);
    const image = custom ? (v.plugged && v.image_plugged ? v.image_plugged : v.image)
      : v.image === "none" ? "none"
      : v.image ? v.image
      : v.plugged ? "builtin:ev-plugged" : "builtin:ev";
    const tv = Math.min(TB, 1.25);
    const big = fz(compact ? 30 : 28, 1.25), kpi = fz(compact ? 20 : 18, 1.25), mid = fz(15, 1.25), small = fz(13, 1.2);
    const metrics = v.metricValues || [];
    const mRows = vehicleMetricRows(v, w);
    // The text block grows with tv, so the icon row below it starts where
    // the text ends instead of at a fixed offset.
    const textTop = y + h - 20 - mRows * 40 - Math.round(62 * tv);
    const artX = x + 8, artY = y + 8, artW = w - 16, artH = textTop - artY - 6;
    const soc = v.socValue == null ? "–" : Math.round(level) + " %";
    const dur = v.charging ? fmtDuration(v.timeToFull) : null;
    const range = v.rangeValue != null ? `${Math.round(v.rangeValue)} km` : "";
    const lx = x + 12, rx = x + w - 12, half = (w - 24) / 2;
    const barX = x + 10, barW = w - 20, barY = y + h - 12;
    let badge = "";
    if (custom && v.plugged && !v.image_plugged) {
      const bx = artX + artW - 18, by = artY + artH - 16;
      badge = `<g${v.charging ? ' class="pulse"' : ""}><circle cx="${bx}" cy="${by}" r="14" class="ev-badge"
        style="stroke:${inkify(accent, LIGHT)}"/>${icon(bx - 10, by - 10, 20, "mdi:ev-plug-type-2", accent, accent + "aa")}</g>`;
    }
    // the two key figures: charge level left, charging power (or status) right
    // A narrow panel can't hold the charge level and the status side by side
    // at a readable size, so the status joins the bottom line instead.
    const tight = half < 90;
    const right1 = tight ? "" : v.charging ? fmtW(v.powerValue) : status;
    const right2 = tight ? "" : v.charging ? [status, dur].filter(Boolean).join(" · ") : "";
    const line3 = tight ? [v.charging ? fmtW(v.powerValue) : range, status].filter(Boolean).join(" · ") : range;
    let row = "";
    if (metrics.length) {
      const cols = Math.ceil(metrics.length / mRows), cw = (w - 16) / cols, mTop = textTop + Math.round(62 * tv) + 4;
      row = metrics.map((m, j) => {
        const cx = x + 8 + cw * ((j % cols) + 0.5), iy = mTop + Math.floor(j / cols) * 40;
        return `<g class="clickable" data-entity="${esc(m.entity)}">
          <rect x="${(cx - cw / 2).toFixed(1)}" y="${iy - 2}" width="${cw.toFixed(1)}" height="38" fill="transparent"/>
          ${icon(cx - 8, iy, 16, m.icon, "#37c8ff")}
          <text x="${cx.toFixed(1)}" y="${iy + 30}" text-anchor="middle"
            style="font-size:${step1Fit(m.text, cw - 4, small, 600)}px;font-weight:600;fill:var(--sc-ink-soft)">${esc(m.text)}</text></g>`;
      }).join("");
    }
    return `<g class="ev clickable" data-entity="${esc(v.soc || v.power)}">
      <rect class="glass" x="${x}" y="${y}" width="${w}" height="${h}" rx="14"/>
      ${custom ? (() => {
        const id = "ev-photo-" + (++photoSeq), fit = v.image_fit === "contain" ? "meet" : "slice";
        return `<clipPath id="${id}"><rect x="${artX}" y="${artY}" width="${artW}" height="${artH}" rx="10"/></clipPath>
        <image href="${esc(image)}" x="${artX}" y="${artY}" width="${artW}" height="${artH}"
          preserveAspectRatio="xMidYMid ${fit}" clip-path="url(#${id})"/>
        <rect class="ev-photo-frame" x="${artX}" y="${artY}" width="${artW}" height="${artH}" rx="10"/>`;
      })() : artwork(artX, artY, artH, image, v.icon || "mdi:car-electric", accent, undefined, artW)}${badge}
      <text class="ev-soc" x="${lx}" y="${textTop + Math.round(24 * tv)}"
        style="font-size:${step1Fit(soc, tight ? w - 24 : half, big, 700)}px;font-weight:700">${esc(soc)}</text>
      <text x="${rx}" y="${textTop + Math.round(24 * tv)}" text-anchor="end"
        style="font-size:${step1Fit(right1, half + 6, v.charging ? kpi : fz(16, 1.25), 700)}px;font-weight:700;fill:${v.charging ? green : "currentColor"}">${esc(right1)}</text>
      <text x="${lx}" y="${textTop + Math.round(44 * tv)}"
        style="font-size:${step1Fit(v.name || "", tight ? w - 24 : half, mid, 600)}px;font-weight:600;fill:var(--sc-ink-soft)">${esc(v.name || "")}</text>
      ${right2 ? `<text x="${rx}" y="${textTop + Math.round(44 * tv)}" text-anchor="end"
        style="font-size:${step1Fit(right2, half + 6, mid, 650)}px;font-weight:650;fill:${green}">${esc(right2)}</text>` : ""}
      ${line3 ? `<text x="${lx}" y="${textTop + Math.round(60 * tv)}"
        style="font-size:${step1Fit(line3, w - 24, small, 600)}px;font-weight:600;fill:${tight && v.charging ? green : "var(--sc-ink-soft)"}">${esc(line3)}</text>` : ""}
      ${row}
      <rect class="socbar-bg" x="${barX}" y="${barY}" width="${barW}" height="5" rx="2.5"/>
      <rect x="${barX}" y="${barY}" width="${(barW * level / 100).toFixed(1)}" height="5" rx="2.5" fill="${inkify(accent, LIGHT)}"/>
      ${v.targetSoc != null ? `<rect x="${(barX + barW * clamp(v.targetSoc, 0, 100) / 100 - 1).toFixed(1)}" y="${barY - 3}" width="2" height="11" rx="1" fill="var(--sc-ink-soft)"/>` : ""}
    </g>`;
  }

  // ------------------------------------------------------------------- card
  // =================================================================== app style
  // A second look for the card: a light, app-like page with a photo of the
  // property, the live values pinned around it with thin leader lines, compact
  // rows below and the consumers as tiles. Picked with `theme.style: app`; the
  // glass look stays the default. The scene photo is in the 1024 x 568 space
  // that every anchor below uses.
  const APP_VB = [1024, 568];
  const APP_SCENE = {
    image: "scene-house.jpg",
    anchors: {
      pv_house: [505, 210], pv_balcony: [400, 322], pv_garage: [690, 360], pv_shed: [866, 238],
      home: [645, 235], grid: [972, 300], car: [470, 470], climate: [410, 255],
    },
    // Battery cabinets stand in a row in front of the garage side wall: the
    // wall runs along `along`, `out` points away from it, both from `origin`.
    batteries: { origin: [678, 500], along: [1, -0.5], out: [0.95, 0.42], max: 4 },
    // Lit windows for the night view, in percent of the scene.
    windows: [[37, 40, 7], [48, 48, 6], [37, 59, 6], [47, 65, 5], [56, 74, 3]],
  };
  const APP_BUILDINGS = { house: "Wohnhaus", balcony: "Balkon", garage: "Garage", shed: "Gartenhaus" };
  // Where each label sits on a wide card and on a phone. x/y are the label
  // position in scene units, side is the text alignment, below flips it under
  // its anchor.
  const APP_SPOTS = {
    wide: {
      pv_house: { x: 335, y: 150, side: "l" }, pv_all: { x: 500, y: 150, side: "l" }, pv_garage: { x: 745, y: 255, side: "r" }, pv_shed: { x: 866, y: 135 },
      home: { x: 655, y: 112, side: "l" }, grid: { x: 1012, y: 420, side: "l", below: 1 },
      pv_balcony: { x: 245, y: 352, side: "l" },
      climate: { x: 225, y: 238, side: "l" }, car: { x: 330, y: 500, side: "l", below: 1 },
      bat0: { x: 690, y: 478, side: "l", below: 1 }, bat1: { x: 790, y: 478, side: "r", below: 1 },
      bats: { x: 790, y: 478, side: "r", below: 1 },
    },
    narrow: {
      pv_house: { x: 430, y: 90, side: "l" }, home: { x: 660, y: 110, side: "r" },
      grid: { x: 1015, y: 470, side: "l", below: 1 }, car: { x: 300, y: 470, side: "l", below: 1 },
      bats: { x: 735, y: 490, side: "l", below: 1 },
    },
  };

  /** Map the weather entity (and the outdoor temperature) to a scene mood. */
  function appWeather(hass, c) {
    const app = c.app || {};
    if (app.weather === false || app.weather === "off") return { kind: "none", frost: false };
    let kind = typeof app.weather === "string" && app.weather !== "auto" ? app.weather : null, partlyNight = false;
    const temp = num(hass, c.header && c.header.temp);
    if (!kind) {
      const w = c.header && c.header.weather ? hass.states[c.header.weather] : null;
      const s = w ? String(w.state) : "";
      kind = ({
        sunny: "sunny", "clear-night": "night", partlycloudy: "partly", cloudy: "cloudy",
        fog: "fog", windy: "cloudy", "windy-variant": "cloudy", exceptional: "cloudy",
        rainy: "rainy", pouring: "rainy", lightning: "rainy", "lightning-rainy": "rainy",
        snowy: "snowy", "snowy-rainy": "snowy", hail: "snowy",
      })[s] || (w ? "cloudy" : "sunny");
      const sun = hass.states["sun.sun"];
    }
    const sunObj = hass.states["sun.sun"];
    const night = kind === "night" || (!!sunObj && sunObj.state === "below_horizon");
    if (night && (kind === "sunny" || kind === "partly")) { if (kind === "partly") partlyNight = true; kind = "night"; }
    const frost = app.weather === "frost" || (temp != null && temp <= 0 && kind !== "rainy" && kind !== "snowy");
    if (kind === "frost") kind = "sunny";
    // Sun position: azimuth east → west runs left → right, elevation sets the height (rounded so
    // the sky only redraws every few minutes).
    const sa = (hass.states["sun.sun"] || {}).attributes || {};
    const el = Number(sa.elevation), az = Number(sa.azimuth);
    const sun = Number.isFinite(el) && Number.isFinite(az)
      ? { u: Math.round(Math.max(0, Math.min(1, (az - 60) / 240)) * 100) / 100, v: Math.round(Math.max(0, Math.min(1, el / 35)) * 50) / 50, low: el < 7 }
      : { u: 0.3, v: 0.6, low: false };
    // Moon: real phase and position for the home location (hass.config), shown at night
    const lat = Number(hass.config && hass.config.latitude), lng = Number(hass.config && hass.config.longitude);
    const mo = appMoon(new Date(), Number.isFinite(lat) ? lat : null, Number.isFinite(lng) ? lng : null);
    return { kind, frost, sun, night, partlyNight, moon: mo };
  }

  /** Moon phase, lit fraction, bright-limb tilt and (with a location) position. Low-precision
   *  astronomical formulas (accuracy about a degree), enough for a picture. */
  function appMoon(date, lat, lng) {
    const rad = Math.PI / 180, e = rad * 23.4397;
    const d = date.valueOf() / 86400000 - 0.5 + 2440588 - 2451545;
    const ra = (l, b) => Math.atan2(Math.sin(l) * Math.cos(e) - Math.tan(b) * Math.sin(e), Math.cos(l));
    const dec = (l, b) => Math.asin(Math.sin(b) * Math.cos(e) + Math.cos(b) * Math.sin(e) * Math.sin(l));
    const M = rad * (357.5291 + 0.98560028 * d);
    const Ls = M + rad * (1.9148 * Math.sin(M) + 0.02 * Math.sin(2 * M) + 0.0003 * Math.sin(3 * M)) + rad * 102.9372 + Math.PI;
    const s = { ra: ra(Ls, 0), dec: dec(Ls, 0), dist: 149598000 };
    const L = rad * (218.316 + 13.176396 * d), Mm = rad * (134.963 + 13.064993 * d), F = rad * (93.272 + 13.229350 * d);
    const l = L + rad * 6.289 * Math.sin(Mm), b = rad * 5.128 * Math.sin(F);
    const m = { ra: ra(l, b), dec: dec(l, b), dist: 385001 - 20905 * Math.cos(Mm) };
    const phi = Math.acos(Math.sin(s.dec) * Math.sin(m.dec) + Math.cos(s.dec) * Math.cos(m.dec) * Math.cos(s.ra - m.ra));
    const inc = Math.atan2(s.dist * Math.sin(phi), m.dist - s.dist * Math.cos(phi));
    const ang = Math.atan2(Math.cos(s.dec) * Math.sin(s.ra - m.ra), Math.sin(s.dec) * Math.cos(m.dec) - Math.cos(s.dec) * Math.sin(m.dec) * Math.cos(s.ra - m.ra));
    const out = { frac: (1 + Math.cos(inc)) / 2, phase: 0.5 + 0.5 * inc * (ang < 0 ? -1 : 1) / Math.PI, alt: null, az: null, limb: ang < 0 ? -90 : 90 };
    if (lat != null && lng != null) {
      const p = rad * lat, H = rad * (280.16 + 360.9856235 * d) + rad * lng - m.ra;
      out.alt = Math.asin(Math.sin(p) * Math.sin(m.dec) + Math.cos(p) * Math.cos(m.dec) * Math.cos(H)) / rad;
      out.az = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(p) - Math.tan(m.dec) * Math.cos(p)) / rad + 180;
      // bright limb measured anticlockwise from the top of the disk, as seen from this place
      const pa = Math.atan2(Math.sin(H), Math.tan(p) * Math.cos(m.dec) - Math.sin(m.dec) * Math.cos(H));
      out.limb = (ang - pa) / rad;
    }
    return out;
  }

  /** The moon as SVG: lit part (crescent or gibbous) turned to the bright limb, dark part faint. */
  function appMoonSvg(mo) {
    const r = 20, f = Math.max(0, Math.min(1, mo.frac)), rx = Math.abs(1 - 2 * f) * r;
    // drawn with the light on the right, then turned so the light points at the bright limb
    const lit = f > 0.985 ? `<circle cx="0" cy="0" r="${r}"/>` : f < 0.015 ? ""
      : `<path d="M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${rx.toFixed(2)} ${r} 0 0 ${f < 0.5 ? 0 : 1} 0 ${-r}z"/>`;
    const rot = Math.round(-(mo.limb + 90) / 5) * 5;
    return `<svg viewBox="-24 -24 48 48"><defs><radialGradient id="app-moonlit" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#e9e2c9"/></radialGradient></defs>
      <circle r="${r}" fill="rgba(190,205,230,.16)"/><g transform="rotate(${rot})" fill="url(#app-moonlit)">${lit}</g>
      <g fill="rgba(160,150,120,.18)"><circle cx="-6" cy="-5" r="4"/><circle cx="5" cy="6" r="3"/><circle cx="7" cy="-8" r="2.2"/></g></svg>`;
  }

  /** Easter Sunday (Gregorian, anonymous algorithm) as [month, day]. */
  function appEaster(y) {
    const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
    return [Math.floor((h + l - 7 * m + 114) / 31), ((h + l - 7 * m + 114) % 31) + 1];
  }

  /** Seasonal theme for the sky: birthdays, New Year's Eve, Christmas, Advent, Halloween, St. Martin, Easter. */
  function appTheme(c, now = new Date(), hass = null) {
    const app = c.app || {};
    if (app.themes === false || app.themes === "off") return null;
    const y = now.getFullYear(), day = (m, d) => new Date(y, m - 1, d).getTime();
    const t = new Date(y, now.getMonth(), now.getDate()).getTime(), D = 86400000;
    const birthdays = (Array.isArray(app.birthdays) ? app.birthdays : []).filter((b) => b && b.date)
      .filter((b) => { const [m, d] = String(b.date).split("-").slice(-2).map(Number); return day(m, d) === t; });
    // Birthdays from a Home Assistant calendar (e.g. a Local Calendar with yearly all-day events,
    // title = name): the calendar is "on" during the event and its message is the name.
    for (const id of [].concat(app.birthday_calendar || [])) {
      const st = hass && hass.states[id];
      if (st && st.state === "on" && st.attributes && st.attributes.all_day !== false) birthdays.push({ name: String(st.attributes.message || "").trim() });
    }
    const xmas = day(12, 24), adv4 = xmas - new Date(xmas).getDay() * D, adv1 = adv4 - 21 * D;
    const [em, ed] = appEaster(y), easter = day(em, ed);
    const forced = typeof app.themes === "string" && app.themes !== "auto" ? app.themes : null;
    const pick = forced || (birthdays.length ? "birthday"
      : t === day(12, 31) || t === day(1, 1) ? "newyear"
      : t >= xmas && t <= day(12, 26) ? "christmas"
      : t >= adv1 && t < xmas ? "advent"
      : t > day(12, 26) || t <= day(1, 6) ? "winter"
      : t === day(10, 31) ? "halloween"
      : t === day(11, 11) ? "martin"
      : t >= easter - 2 * D && t <= easter + D ? "easter" : null);
    if (!pick) return null;
    const week = Math.max(1, Math.min(4, Math.floor((t - adv1) / (7 * D)) + 1));
    const names = birthdays.map((b) => b.name).filter(Boolean);
    const label = {
      birthday: names.length ? `${T("Alles Gute")}, ${names.join(" & ")}!` : T("Alles Gute zum Geburtstag!"),
      newyear: now.getMonth() === 0 ? T("Frohes neues Jahr!") : T("Guten Rutsch!"),
      christmas: T("Frohe Weihnachten"), advent: `${forced ? 1 : week}. Advent`, winter: "",
      halloween: "Halloween", martin: "St. Martin", easter: T("Frohe Ostern"),
    }[pick];
    return { key: pick, label: label == null ? "" : label, candles: pick === "advent" ? (forced ? 1 : week) : pick === "christmas" ? 4 : 0 };
  }

  /** Header chip for the theme (small Advent wreath with the lit candles, or an icon). */
  function appThemeChip(th) {
    if (!th || !th.label) return "";
    const icon = { birthday: "mdi:cake-variant", newyear: "mdi:firework", christmas: "mdi:pine-tree", halloween: "mdi:halloween", easter: "mdi:egg-easter" }[th.key];
    const wreath = th.key === "advent" ? `<svg class="wreath" viewBox="0 0 34 20"><ellipse cx="17" cy="15.5" rx="15" ry="3.6" fill="#2f7d4f"/><ellipse cx="17" cy="15" rx="10" ry="1.8" fill="#1d5434"/>${
      [7, 13.5, 20.5, 27].map((x, i) => `<rect x="${x - 1.6}" y="${i % 2 ? 7.5 : 8.5}" width="3.2" height="${i % 2 ? 7.5 : 6.5}" rx=".8" fill="#e8dcc0"/>${i < th.candles
        ? `<path class="flame" d="M${x} ${i % 2 ? 2.4 : 3.4}c1.5 1.7 1.7 3 0 4.4c-1.7-1.4-1.5-2.7 0-4.4z" fill="#ffc25a"/>` : ""}`).join("")}<circle cx="11" cy="16" r="1" fill="#d23b3b"/><circle cx="24" cy="16.4" r="1" fill="#d23b3b"/></svg>`
      : th.key === "martin" ? `<svg class="wreath" viewBox="0 0 20 20"><path d="M10 1v4" stroke="#c9d4e3" stroke-width="1.2"/><circle cx="10" cy="12" r="6.5" fill="#ff9d3b"/><circle cx="10" cy="12" r="3.6" fill="#ffd77a"/></svg>`
      : `<ha-icon icon="${icon}"></ha-icon>`;
    return `<div class="chip theme th-${th.key}">${wreath}<span>${esc(th.label)}</span></div>`;
  }

  /** Decorations for the theme on the sky (lights, fireworks, bats, lanterns, eggs, balloons). */
  function appThemeFx(th) {
    if (!th) return "";
    const R = (s) => { const x = Math.sin(s * 91.7) * 10000; return x - Math.floor(x); };
    // A garland of three swags along the top edge with bulbs (colors cycle through `cols`).
    const garland = (cols, kind = "bulb") => {
      const sw = 3, n = 9, sag = 16; let wire = "", bulbs = "";
      for (let k = 0; k < sw; k++) {
        const x0 = (k * 100) / sw, x1 = ((k + 1) * 100) / sw;
        wire += `M${x0} 1Q${(x0 + x1) / 2} ${1 + sag * 2} ${x1} 1`;
        for (let i = 1; i < n; i++) {
          const u = i / n, x = x0 + (x1 - x0) * u, y = 1 + sag * 4 * u * (1 - u);
          const col = cols[(k * n + i) % cols.length];
          bulbs += `<i class="${kind}" style="left:${x.toFixed(2)}%;top:${(y + 1).toFixed(1)}px;--c:${col};animation-delay:${(-R(k * n + i) * 3).toFixed(2)}s"></i>`;
        }
      }
      return `<div class="garland"><svg viewBox="0 0 100 40" preserveAspectRatio="none"><path d="${wire}" vector-effect="non-scaling-stroke"/></svg>${bulbs}</div>`;
    };
    const warm = ["#ffd98a", "#ffe9b8", "#ffc56b"], color = ["#ff5d5d", "#ffd35a", "#5ee08a", "#6cb6ff", "#ff8de1"];
    switch (th.key) {
      case "advent": case "winter": return garland(warm) + `<div class="sparkles"></div>`;
      case "christmas": return garland(color) + `<div class="sparkles gold"></div><i class="comet"></i>`;
      case "newyear": return [[12, 30, "#ffcf5a"], [24, 19, "#6cd6ff"], [40, 16, "#ff6fb1"], [53, 20, "#9dff8a"], [8, 42, "#c58bff"]].map(([x, y, col], i) =>
        `<i class="burst" style="left:${x}%;top:${y}%;--c:${col};animation-delay:${-i * 0.9}s">${Array.from({ length: 12 }, (_, k) => `<b style="transform:rotate(${k * 30}deg)"></b>`).join("")}</i>`).join("");
      case "halloween": return `<div class="hglow"></div><div class="hmoon"></div>` + [[10, 22, 1.1], [19, 30, .8], [24, 21, .65], [7, 34, .7], [36, 15, .6]].map(([x, y, s], i) =>
        `<i class="bat" style="left:${x}%;top:${y}%;--s:${s};animation-delay:${-i * 2.3}s"><svg viewBox="0 0 40 16"><path d="M20 6c-1-2-2-3-2-3s0 2-1 3c-3-3-8-4-13-3c3 1 4 3 4 5c2-1 5-1 6 1c1-1 3-1 4 1c1-2 3-2 4-1c1-2 4-2 6-1c0-2 1-4 4-5c-5-1-10 0-13 3c-1-1-1-3-1-3s-1 1-2 3z"/></svg></i>`).join("");
      case "martin": return [[5, 24], [10, 30], [15, 25], [20, 31], [25, 26]].map(([x, y], i) =>
        `<i class="lantern" style="left:${x}%;top:${y}%;--c:${["#ff9d3b", "#ffd35a", "#ff6f6f", "#7fd0ff", "#b98cff"][i]};animation-delay:${-i * 0.7}s"><b></b></i>`).join("");
      case "easter": return garland(["#ffb3c7", "#b8e6ff", "#fff1a6", "#c8f5c0", "#e0c8ff"], "egg");
      case "birthday": return garland(color, "flag") + [[6, 40, "#ff5d8a"], [12, 46, "#5ec8ff"], [18, 42, "#ffd35a"]].map(([x, y, col], i) =>
        `<i class="balloon" style="left:${x}%;top:${y}%;--c:${col};animation-delay:${-i * 1.3}s"></i>`).join("");
      default: return "";
    }
  }

  /** Effect layer (sun, clouds, rain, snow, frost, night) as plain markup. */
  function appWeatherFx(w, scene, box = [6, 88, 6, 52]) {
    const [VW, VH] = scene.size;
    // box = [x left, x right, y highest, y at the horizon] in % of the layer
    const sn = w.sun || { u: 0.3, v: 0.6 }, sx = box[0] + (box[1] - box[0]) * sn.u, sy = box[3] - (box[3] - box[2]) * Math.pow(sn.v, 0.8);
    const pos = `--sx:${sx.toFixed(1)}%;--sy:${sy.toFixed(1)}%`;
    const sun = (cls, rays) => `${rays ? `<div class="rays" style="${pos}"></div>` : ""}<div class="sun${sn.low ? " low" : ""} ${cls}" style="${pos}"></div><div class="disc${sn.low ? " low" : ""} ${cls}" style="${pos}"></div>`;
    const cloud = (cls, l, t, wd, dly = 0) =>
      `<div class="cloud ${cls}" style="left:${l}%;top:${t}%;width:${wd}%;animation-delay:${dly}s"></div>`;
    const crystals = (n) => {
      const R = (s) => { const x = Math.sin(s) * 10000; return x - Math.floor(x); };
      let g = "";
      for (let i = 0; i < n; i++) {
        const cx = (R(i * 3.1) < 0.5 ? R(i * 1.7) * 18 : 82 + R(i * 1.7) * 18) * VW / 100;
        const cy = R(i * 5.3) * VH, s = 4 + R(i * 7.9) * 9;
        g += `<g transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) rotate(${(R(i) * 60).toFixed(0)})" opacity="${(0.5 + R(i * 2.2) * 0.5).toFixed(2)}">${
          [0, 60, 120].map((a) => `<g transform="rotate(${a})"><line x1="${-s}" x2="${s}" y1="0" y2="0"/><line x1="${s * 0.5}" y1="0" x2="${s * 0.75}" y2="${s * 0.22}"/><line x1="${s * 0.5}" y1="0" x2="${s * 0.75}" y2="${-s * 0.22}"/></g>`).join("")}</g>`;
      }
      return `<svg class="crystals" viewBox="0 0 ${VW} ${VH}" preserveAspectRatio="none">${g}</svg>`;
    };
    let fx = "";
    switch (w.kind) {
      case "sunny": fx = `<div class="warm"></div>${sun("", true)}${cloud("", Math.min(70, sx + 26), Math.max(0, sy - 14), 14, -20)}`; break;
      // Partly cloudy: no rays, a weaker sun and a cloud drifting across it
      case "partly": fx = `${sun("veiled", false)}${cloud("grey", sx - 12, sy - 9, 22, -10)}${cloud("grey", Math.min(64, sx + 18), Math.max(0, sy - 18), 24, -40)}${cloud("grey", Math.max(0, sx - 34), Math.max(0, sy - 22), 18, -60)}`; break;
      case "cloudy": fx = `${cloud("grey", 4, 0, 30)}${cloud("grey", 40, -3, 32, -30)}${cloud("grey", 72, 2, 28, -55)}`; break;
      case "fog": fx = `${cloud("grey", 10, 0, 30)}<div class="fog"></div>`; break;
      case "rainy": fx = `${cloud("dark", 2, 0, 30)}${cloud("dark", 34, -4, 34, -30)}${cloud("dark", 70, 2, 30, -50)}<div class="puddle"></div><div class="rain"></div><div class="rain b"></div>`; break;
      case "snowy": fx = `${cloud("grey", 6, 0, 28)}${cloud("grey", 60, -2, 32, -40)}<div class="snowcap"></div>${crystals(10)}<div class="snow"></div>`; break;
      case "night": {
        const mo = w.moon;
        let mpos = null;
        if (mo && mo.alt != null) {
          if (mo.alt > -1) {
            const u = Math.max(0, Math.min(1, (mo.az - 60) / 240)), v = Math.max(0, Math.min(1, mo.alt / 35));
            mpos = [box[0] + (box[1] - box[0]) * Math.round(u * 100) / 100, box[3] - (box[3] - box[2]) * Math.pow(Math.round(v * 50) / 50, 0.8)];
          }
        } else mpos = Array.isArray(scene.moon) ? [+scene.moon[0] + 2, +scene.moon[1] + 3] : [78, 8];
        const moonEl = mo && mpos && mo.frac > 0.015 ? `<div class="moon" style="left:${mpos[0].toFixed(1)}%;top:${mpos[1].toFixed(1)}%">${appMoonSvg(mo)}</div>` : "";
        fx = `<div class="stars"></div>${moonEl}${w.partlyNight && mpos ? cloud("grey", mpos[0] - 6, mpos[1] - 4, 16, -10) : w.partlyNight ? cloud("grey", 30, 4, 18, -10) : ""}`;
        break;
      }
      default: break;
    }
    if (w.frost) fx += `<div class="frost"></div>${w.kind === "snowy" ? "" : crystals(26)}`;
    if (w.night && scene.windows) fx += scene.windows.map(([l, t, s]) => `<div class="glow" style="left:${l}%;top:${t}%;width:${s}%"></div>`).join("");
    return fx;
  }

  /** Battery cabinets (gray stacked modules, dark cap, green charge LED). */
  function appBatteriesSvg(bats, spec) {
    if (!bats.length) return "";
    // draw: false – the storage is part of the picture; led = [x1, y1, x2, y2] then shows the
    // average charge as a glowing bar (green while charging or idle, amber while discharging).
    if (spec.draw === false) {
      const L = spec.led;
      if (!Array.isArray(L) || L.length < 4) return "";
      const socs = bats.map((b) => b.socValue).filter((v) => v != null);
      const soc = clamp((socs.length ? socs.reduce((a, v) => a + v, 0) / socs.length : 0) / 100, 0.04, 1);
      const pw = bats.reduce((a, b) => a + (b.powerValue || 0), 0), active = Math.abs(pw) > 5;
      const led = active && pw > 0 ? "#ffb028" : "#46f0a6";
      const xe = L[0] + (L[2] - L[0]) * soc, ye = L[1] + (L[3] - L[1]) * soc;
      return `<g data-entity="${esc(bats[0].soc || bats[0].power)}" class="clickable">
        <line x1="${L[0]}" y1="${L[1]}" x2="${L[2]}" y2="${L[3]}" stroke="#14181d" stroke-width="2.6" stroke-linecap="round"/>
        <line class="${active ? "led-on" : ""}" x1="${L[0]}" y1="${L[1]}" x2="${xe.toFixed(1)}" y2="${ye.toFixed(1)}" stroke="${led}" stroke-width="2.4" stroke-linecap="round" filter="url(#app-ledglow)"/>
        <line x1="${L[0]}" y1="${L[1]}" x2="${xe.toFixed(1)}" y2="${ye.toFixed(1)}" stroke="#eafff5" stroke-width=".8" stroke-linecap="round" opacity=".8"/></g>`;
    }
    const { origin: O, along: A, out: B } = spec, k = spec.scale || 1;
    const G = (a, b, z = 0) => [O[0] + k * (a * A[0] + b * B[0]), O[1] + k * (a * A[1] + b * B[1] - z)];
    const P = (...q) => q.map((v) => v[0].toFixed(1) + "," + v[1].toFixed(1)).join(" ");
    const W = 26, GAP = 5, D = 11, H = 54, shown = Math.min(bats.length, spec.max || 4);
    const slot = (i) => 10 + i * (W + GAP);
    let s = "";
    for (let i = shown - 1; i >= 0; i--) {
      const a0 = slot(i), a1 = a0 + W, cap = H * 0.8;
      s += `<polygon points="${P(G(a0 - 2, 0), G(a1 + 4, 0), G(a1 + 10, D + 8), G(a0 + 2, D + 8))}" fill="#5d6d80" opacity=".28" filter="url(#app-bshadow)"/>`;
      s += `<polygon points="${P(G(a0, 0), G(a0, D), G(a0, D, H), G(a0, 0, H))}" fill="url(#app-bside)"/>`;
      s += `<polygon points="${P(G(a0, D), G(a1, D), G(a1, D, H), G(a0, D, H))}" fill="url(#app-bfront)"/>`;
      s += `<polygon points="${P(G(a0, D, cap), G(a1, D, cap), G(a1, D, H), G(a0, D, H))}" fill="#3b4148"/>`;
      s += `<polygon points="${P(G(a0, 0, cap), G(a0, D, cap), G(a0, D, H), G(a0, 0, H))}" fill="#2b3036"/>`;
      s += `<polygon points="${P(G(a0, 0, H), G(a1, 0, H), G(a1, D, H), G(a0, D, H))}" fill="#4a5058"/>`;
      [0.2, 0.4, 0.6].forEach((t) => {
        s += `<polyline points="${P(G(a0, 0, H * t), G(a0, D, H * t), G(a1, D, H * t))}" fill="none" stroke="#7d848c" stroke-width=".7" opacity=".8"/>`;
      });
      s += `<polygon points="${P(G(a1 - 3, D), G(a1, D), G(a1, D, cap), G(a1 - 3, D, cap))}" fill="#30363c" opacity=".85"/>`;
      const b = bats[i], soc = clamp((b.socValue == null ? 0 : b.socValue) / 100, 0.04, 1);
      const l0 = G(a0 + 4, D, H * 0.9), lb = G(a1 - 5, D, H * 0.9), l1 = G(a0 + 4 + (W - 9) * soc, D, H * 0.9);
      const led = b.active ? (b.charging ? "#46f0a6" : "#ffb028") : "#46f0a6";
      s += `<g data-entity="${esc(b.soc || b.power)}" class="clickable">
        <line x1="${l0[0]}" y1="${l0[1]}" x2="${lb[0]}" y2="${lb[1]}" stroke="#596068" stroke-width="1.6" stroke-linecap="round"/>
        <line class="${b.active ? "led-on" : ""}" x1="${l0[0]}" y1="${l0[1]}" x2="${l1[0]}" y2="${l1[1]}" stroke="${led}" stroke-width="2.6" stroke-linecap="round" filter="url(#app-ledglow)"/>
        <line x1="${l0[0]}" y1="${l0[1]}" x2="${l1[0]}" y2="${l1[1]}" stroke="#eafff5" stroke-width="1" stroke-linecap="round" opacity=".8"/></g>`;
    }
    if (bats.length > shown) {
      const t = G(slot(shown) + 4, D, 26);
      s += `<text x="${t[0]}" y="${t[1]}" font-size="13" font-weight="700" fill="#3b4148">+${bats.length - shown}</text>`;
    }
    const c0 = G(slot(0) - 2, 4, 2);
    s += `<path d="M${c0[0]},${c0[1]} l-26,-11" stroke="#e8c341" stroke-width="2" stroke-linecap="round" opacity=".9"/>`;
    return s;
  }
  const appBatAnchor = (spec, i) => {
    if (Array.isArray(spec.anchor)) return spec.anchor;
    const { origin: O, along: A, out: B } = spec, k = spec.scale || 1;
    const a = 10 + i * 31 + 13;
    return [O[0] + k * (a * A[0] + 11 * B[0]), O[1] + k * (a * A[1] + 11 * B[1] - 30)];
  };

  // Climate modes: state word and its colour class in the labels
  const APP_MODE = { heat: ["heizt", "o"], cool: ["kühlt", "b"], dry: ["entfeuchtet", "b"], fan: ["lüftet", ""] };

  /** Air effect at the outdoor units: warm puffs when heating, frost sparks when cooling. */
  function appClimateFx(units, sc) {
    const pct = (v, i) => (v / sc.size[i] * 100).toFixed(2) + "%";
    return units.filter((u) => u.at && ["heat", "cool", "dry", "fan"].includes(u.mode)).map((u) =>
      `<div class="ac ${u.mode}${u.running ? "" : " idle"}" style="left:${pct(u.at[0], 0)};top:${pct(u.at[1], 1)}"><b></b><i></i><i></i><i></i><i></i></div>`).join("");
  }

  const APP_CHEV = `<svg viewBox="0 0 24 24"><path d="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z"/></svg>`;

  const APP_CSS = `
    :host { display:block; }
    .app { --ink:#0f1a2a; --soft:#66768b; --prod:#14a86f; --disch:#d9860f; --gridc:#2f86de;
      position:relative; border-radius:var(--ha-card-border-radius, 24px); overflow:hidden; padding:18px 18px 16px;
      font-family: var(--ha-font-family-body, Inter, "Segoe UI", Roboto, system-ui, sans-serif); color:var(--ink);
      container-type:inline-size;
      background: radial-gradient(ellipse 50% 40% at 0% 0%, #f6f9fb, rgba(246,249,251,0) 70%),
                  linear-gradient(180deg,#cde4f4 0%,#dcebf5 35%,#e8eff4 60%,#eef2f5 100%); }
    .hdr { display:flex; justify-content:space-between; align-items:flex-start; gap:10px; position:relative; z-index:6; }
    .t { font-size:clamp(20px, 2.2cqw, 28px); font-weight:700; letter-spacing:-.01em; }
    .meters { font-size:13px; color:var(--soft); margin-top:3px; display:flex; flex-wrap:wrap; gap:2px 14px; }
    .meters span { white-space:nowrap; } .meters b { color:var(--ink); font-weight:600; }
    .chips { display:flex; flex-wrap:wrap; justify-content:flex-end; gap:8px; }
    .chip { white-space:nowrap; display:flex; align-items:center; gap:6px; background:rgba(255,255,255,.72);
      backdrop-filter:blur(6px); -webkit-backdrop-filter:blur(6px); border-radius:999px; padding:6px 12px;
      font-size:13px; font-weight:500; box-shadow:0 1px 2px rgba(20,40,70,.05); }
    .chip ha-icon { --mdc-icon-size:16px; color:#5b6b80; }
    .scene { position:relative; margin:-26px -18px 0; }
    .narrow .scene { margin-top:20px; padding-bottom:42px; }
    .narrow .chip.opt { display:none; } .narrow .chip { padding:5px 10px; }
    .narrow .meters { flex-direction:column; }
    .photo { width:100%; display:block; aspect-ratio:var(--ar, 1024/568); object-fit:cover; transition:filter .8s;
      -webkit-mask-image:linear-gradient(180deg, transparent 0%, #000 9%, #000 84%, transparent 100%);
              mask-image:linear-gradient(180deg, transparent 0%, #000 9%, #000 84%, transparent 100%); }
    .over, .fx, .leaders { position:absolute; left:0; top:0; width:100%; aspect-ratio:var(--ar, 1024/568); height:auto; pointer-events:none; }
    .over { pointer-events:none; transition:filter .8s; } .over .clickable { pointer-events:auto; cursor:pointer; }
    .fx { overflow:hidden;
      -webkit-mask-image:linear-gradient(180deg, transparent 0%, #000 9%, #000 84%, transparent 100%);
              mask-image:linear-gradient(180deg, transparent 0%, #000 9%, #000 84%, transparent 100%); }
    .labels { position:absolute; left:0; top:0; width:100%; aspect-ratio:var(--ar, 1024/568); }
    .nofade .photo, .nofade .fx { -webkit-mask-image:none; mask-image:none; }
    .app > .sky { position:absolute; inset:0; width:auto; height:auto; aspect-ratio:auto; z-index:0; border-radius:inherit; pointer-events:none;
      -webkit-mask-image:none; mask-image:none; }
    .app > .sky:empty { display:none; }
    .dark > .sky .frost { opacity:.35; } .dark > .sky .crystals { opacity:.5; }
    /* Dark page: keep the house crisp – the weather shows in the sky, the picture only shifts a little */
    .app.dark .photo, .app.dark .over { filter:contrast(1.06) saturate(1.04); }
    /* Contrast on the dark page: opaque panels so sky and clouds never show through text */
    .app.dark .row, .app.dark .tile, .app.dark.narrow .rows { background:rgba(16,27,52,.92); box-shadow:0 6px 18px rgba(0,0,0,.25); }
    .app.dark.narrow .row { background:none; box-shadow:none; }
    .app.dark .box { background:rgba(10,17,34,.8); box-shadow:0 2px 10px rgba(0,0,0,.35); }
    .app.dark .lbl .n, .app.dark .row .tx small, .app.dark .tile .tt, .app.dark .meters { color:#b9c6d8; }
    .app.dark.w-night .photo, .app.dark.w-night .over { filter:brightness(.78) saturate(.95) contrast(1.1); }
    .app.dark.w-rainy .photo, .app.dark.w-rainy .over { filter:brightness(.92) saturate(.9) contrast(1.06); }
    .app.dark.w-cloudy .photo, .app.dark.w-cloudy .over, .app.dark.w-fog .photo, .app.dark.w-fog .over { filter:saturate(.95) contrast(1.05); }
    .lbl { position:absolute; white-space:nowrap; transform:translate(-50%,-100%); padding-bottom:6px; z-index:5; cursor:pointer; }
    .lbl.r { transform:translate(0,-100%); padding-left:8px; }
    .lbl.l { transform:translate(-100%,-100%); padding-right:8px; text-align:right; }
    .lbl.below { transform:translate(-50%,0); padding:6px 0 0; }
    .lbl .n ha-icon { --mdc-icon-size:15px; width:15px; height:15px; margin:-2px 4px 0 0; vertical-align:middle; color:var(--ink); opacity:.85; }
    .lbl.pill { padding:0; transform:translate(-50%,-50%); }
    .lbl.pill .box { display:inline-flex; align-items:center; gap:5px; padding:4px 10px 4px 7px; border-radius:999px; }
    .lbl.pill ha-icon { --mdc-icon-size:15px; width:15px; height:15px; color:var(--soft); flex:none; }
    .lbl.pill .v { font-size:14px; gap:0; } .lbl.pill .v.g { color:var(--prod); } .lbl.pill .v.o { color:var(--disch); } .lbl.pill .v.b { color:var(--gridc); }
    .lbl.free { padding:0; } .lbl.free .box { text-align:center; } .lbl.free .v { justify-content:center; }
    .lbl.r.below { transform:translate(0,0); padding-left:8px; } .lbl.l.below { transform:translate(-100%,0); padding-right:8px; }
    .box { display:inline-block; padding:5px 10px 6px; border-radius:14px; background:rgba(255,255,255,.62);
      backdrop-filter:blur(8px); -webkit-backdrop-filter:blur(8px); box-shadow:0 2px 10px rgba(30,60,100,.08); }
    .lbl .n { display:block; font-size:clamp(12px, 0.9cqw, 13.5px); color:var(--soft); }
    .lbl .v { display:inline-flex; align-items:center; gap:6px; font-size:clamp(15px, 1.4cqw, 21px); font-weight:700; letter-spacing:-.01em; }
    .lbl .s { display:block; font-size:clamp(12px, 0.86cqw, 13px); color:var(--soft); margin-top:1px; }
    .s.g { color:var(--prod); font-weight:600; } .s.o { color:var(--disch); font-weight:600; } .s.b { color:var(--gridc); font-weight:600; }
    .lbl.big .box { padding:8px 14px 9px; border-radius:18px; background:rgba(255,255,255,.78); }
    .lbl.big .n { font-weight:600; letter-spacing:.02em; }
    .lbl.big .v { font-size:clamp(20px, 2.1cqw, 32px); }
    .lbl.big .v::before { content:""; width:.62em; height:.62em; border-radius:50%; flex:none;
      background:radial-gradient(circle, #ffd56b 0 45%, rgba(255,190,60,.35) 46% 70%, transparent 72%); }
    .chev { width:17px; height:17px; border-radius:50%; background:rgba(255,255,255,.88); display:inline-flex; align-items:center; justify-content:center; box-shadow:0 1px 3px rgba(20,40,70,.14); flex:none; }
    .chev svg { width:13px; height:13px; fill:#6b7a8f; }
    .narrow .chev { width:14px; height:14px; } .narrow .box { padding:3px 7px 4px; border-radius:10px; }
    .rows { display:grid; grid-template-columns:repeat(auto-fit, minmax(330px, 1fr)); gap:12px; position:relative; z-index:6; margin-top:6px; }
    .narrow .rows { grid-template-columns:1fr; gap:0; background:rgba(255,255,255,.88); border-radius:20px; padding:4px 14px; box-shadow:0 8px 28px rgba(30,60,100,.07); }
    .row { display:flex; align-items:center; gap:10px; background:rgba(255,255,255,.88); border-radius:20px; padding:12px 14px;
      box-shadow:0 8px 28px rgba(30,60,100,.07), 0 1px 2px rgba(30,60,100,.05); cursor:pointer; min-width:0; }
    .narrow .row { background:none; box-shadow:none; border-radius:0; padding:10px 0; border-top:1px solid #edf1f5; }
    .narrow .row:first-child { border-top:0; }
    .ic { width:30px; height:30px; border-radius:10px; background:#eef3f8; display:flex; align-items:center; justify-content:center; flex:none; }
    .ic ha-icon { --mdc-icon-size:18px; color:#40526a; }
    .row .tx { flex:1; min-width:0; font-size:15px; font-weight:600; }
    .row .tx small { display:block; color:var(--soft); font-size:12.5px; font-weight:400; margin-top:2px; }
    .narrow .row .tx small { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .row .val { font-weight:700; white-space:nowrap; } .row > svg { width:18px; height:18px; fill:#9aa7b8; flex:none; }
    .cons { display:grid; grid-template-columns:repeat(auto-fit, minmax(160px, 1fr)); gap:12px; margin-top:12px; position:relative; z-index:6; }
    .narrow .cons { grid-template-columns:1fr 1fr; }
    .tile { background:rgba(255,255,255,.88); border-radius:18px; padding:12px; display:flex; align-items:center; gap:10px; box-shadow:0 6px 20px rgba(30,60,100,.06); cursor:pointer; min-width:0; }
    .tile .im { width:40px; height:40px; border-radius:12px; background:#f1f5f9; display:flex; align-items:center; justify-content:center; flex:none; }
    .tile .im img { width:36px; height:36px; object-fit:contain; } .tile .im ha-icon { --mdc-icon-size:22px; }
    .tile .tt { font-size:13px; color:var(--soft); min-width:0; } .tile .tt b { display:block; color:var(--ink); font-size:16px; margin-top:1px; }
    .tile .tt small { display:block; font-size:12px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .tile.idle { opacity:.6; }
    .lbl .s + .s { margin-top:0; }
    /* PV total under the title when every array has its own label at the producer */
    .tl { display:flex; align-items:center; gap:14px; flex-wrap:wrap; }
    .pvsum { display:inline-flex; align-items:center; gap:10px; padding:4px 14px 5px 10px; margin:-4px 0; border-radius:16px;
      background:rgba(255,255,255,.74); backdrop-filter:blur(8px); -webkit-backdrop-filter:blur(8px);
      box-shadow:0 2px 10px rgba(30,60,100,.08); cursor:pointer; white-space:nowrap; }
    .pvsum:empty { display:none; }
    .pvsum::before { content:""; width:20px; height:20px; border-radius:50%; flex:none;
      background:radial-gradient(circle, #ffd56b 0 45%, rgba(255,190,60,.35) 46% 70%, transparent 72%); }
    .pvsum .n { font-size:13px; color:var(--soft); font-weight:600; }
    .pvsum b { font-size:clamp(19px, 1.9cqw, 26px); font-weight:700; letter-spacing:-.01em; }
    .pvsum .s { font-size:13.5px; color:var(--prod); font-weight:600; }
    .w-night .pvsum { background:rgba(12,20,38,.55); box-shadow:none; }

    /* Landscape: when the card has to fit a wide, short space (a wall tablet,
       a panel view), the scene sits on the left at the height that is left,
       the summary rows stack beside it and the consumer tiles run below. */
    .app.land { display:grid; grid-template-columns:var(--sw, 62%) minmax(0, 1fr); column-gap:16px;
      grid-template-areas:"hdr hdr" "scene rows" "cons cons"; align-items:start; }
    .land .hdr { grid-area:hdr; } .land .scene { grid-area:scene; margin:-26px 0 0 -18px; }
    .land .rows { grid-area:rows; grid-template-columns:1fr; gap:9px; margin-top:0; align-self:center; }
    .land .row { padding:11px 14px; } .land .row .tx { font-size:16px; } .land .row .val { font-size:16px; }
    .land .cons { grid-area:cons; grid-template-columns:repeat(auto-fill, minmax(150px, 1fr)); gap:10px; margin-top:10px; }
    .land .tile { padding:9px 11px; }
    /* app.tall: the scene takes the full height on the left, rows and consumer
       tiles share a narrow column on the right */
    .app.land.tall { grid-template-areas:"hdr hdr" "scene rows" "scene cons"; grid-template-rows:auto auto 1fr; }
    .land.tall .rows { align-self:start; gap:6px; } .land.tall .row { padding:7px 12px; border-radius:16px; }
    .land.tall .row .tx { font-size:14px; } .land.tall .row .val { font-size:15px; } .land.tall .row .tx small { font-size:12px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .land.tall .ic { width:26px; height:26px; }
    .land.tall .cons { grid-template-columns:repeat(2, minmax(0, 1fr)); gap:6px; margin-top:8px; align-self:start; }
    .land.tall .tile { padding:6px 9px; border-radius:14px; gap:8px; } .land.tall .tile .im { width:30px; height:30px; border-radius:9px; }
    .land.tall .tile .im img { width:26px; height:26px; } .land.tall .tile .tt { font-size:12px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .land.tall .tile .tt b { font-size:14px; }

    /* weather moods */
    .w-sunny .photo, .w-sunny .over { filter:saturate(1.08) brightness(1.03); }
    .w-cloudy .photo, .w-cloudy .over, .w-fog .photo, .w-fog .over { filter:saturate(.8) brightness(.96); }
    .w-rainy .photo, .w-rainy .over { filter:saturate(.7) brightness(.86) contrast(1.02) hue-rotate(-6deg); }
    .w-snowy .photo, .w-snowy .over { filter:saturate(.65) brightness(1.02) contrast(.92); }
    .frost .photo, .frost .over { filter:saturate(.7) brightness(1.04) hue-rotate(8deg); }
    .w-night .photo, .w-night .over { filter:brightness(.42) saturate(.75) hue-rotate(12deg); }
    .w-rainy.app { background:linear-gradient(180deg,#a9b8c6 0%,#c5cfd8 40%,#dfe4e9 100%); }
    .w-cloudy.app, .w-fog.app { background:linear-gradient(180deg,#d3dce4 0%,#e1e7ec 45%,#edf0f3 100%); }
    .w-snowy.app { background:linear-gradient(180deg,#d6dee6 0%,#e7ecf1 45%,#f4f6f8 100%); }
    .frost.app { background:linear-gradient(180deg,#d4e7f5 0%,#e4f0f8 45%,#f1f6f9 100%); }
    .w-night.app, .dark.app { --ink:#fff; --soft:#a8b6c9; --prod:#3fe0a0; --disch:#ffb84a; --gridc:#7cbcff; background:linear-gradient(180deg,#0e1830 0%,#17223d 45%,#1e2840 100%); }
    .w-night .box, .dark .box { background:rgba(12,20,38,.55); box-shadow:none; }
    .w-night .chip, .dark .chip { background:rgba(255,255,255,.12); } .w-night .chip ha-icon, .dark .chip ha-icon { color:#c9d4e3; }
    .w-night .row, .w-night .tile, .w-night.narrow .rows, .dark .row, .dark .tile, .dark.narrow .rows { background:rgba(255,255,255,.08); box-shadow:none; }
    .w-night.narrow .row, .dark.narrow .row { background:none; border-color:rgba(255,255,255,.08); }
    .w-night .ic, .w-night .tile .im, .dark .ic, .dark .tile .im { background:rgba(255,255,255,.1); } .w-night .ic ha-icon, .dark .ic ha-icon { color:#c9d4e3; }
    .w-night .chev, .dark .chev { background:rgba(255,255,255,.16); } .w-night .chev svg, .dark .chev svg { fill:#dfe7f1; }
    .dark .pvsum { background:rgba(12,20,38,.55); box-shadow:none; }
    .dark .lbl.big .box { background:rgba(12,20,38,.62); }
    /* Dark page: the sky effects stay subtle so a cut-out scene keeps its edges */
    .dark.app { background:var(--app-bg, radial-gradient(ellipse 70% 60% at 40% 40%, #13244a 0%, #0b1530 55%, #050913 100%)); }
    .dark .fx .warm, .dark .fx .fog, .dark .fx .puddle, .dark .fx .snowcap { opacity:.35; }
    .dark .fx .cloud { opacity:.35; } .dark .fx .rain { opacity:.22; } .dark .fx .rain.b { opacity:.14; } .dark .fx .snow { opacity:.6; } .dark .fx .rays { opacity:.12; } .dark .fx .sun { opacity:.55; } .dark .fx .sun.veiled { opacity:.35; }
    .dark .fx .cloud.grey { opacity:.5; } .dark.w-cloudy .fx .cloud.grey { opacity:.5; }
    .dark.w-sunny .photo, .dark.w-sunny .over { filter:none; }
    .fx .sun { position:absolute; left:var(--sx, 20%); top:var(--sy, 18%); width:30%; aspect-ratio:1; border-radius:50%; translate:-50% -50%;
      background:radial-gradient(circle, rgba(255,246,214,.75) 0 7%, rgba(255,238,190,.38) 16%, rgba(255,236,200,.12) 36%, rgba(255,240,215,0) 62%);
      animation:app-pulse 6s ease-in-out infinite; }
    .fx .disc { position:absolute; left:var(--sx, 20%); top:var(--sy, 18%); width:3.4%; min-width:22px; aspect-ratio:1; border-radius:50%; translate:-50% -50%;
      background:radial-gradient(circle at 42% 40%, #fffdf2, #fff3c8 55%, #ffe39a); box-shadow:0 0 18px 6px rgba(255,236,170,.55); }
    .fx .sun.low { background:radial-gradient(circle, rgba(255,200,130,.8) 0 7%, rgba(255,160,90,.4) 18%, rgba(255,140,80,.12) 38%, rgba(255,140,80,0) 62%); }
    .fx .disc.low { background:radial-gradient(circle at 42% 40%, #fff1d6, #ffc27a 60%, #ff9a52); box-shadow:0 0 22px 8px rgba(255,150,80,.5); }
    .fx .sun.veiled { opacity:.55; } .fx .disc.veiled { opacity:.7; box-shadow:0 0 26px 12px rgba(255,236,190,.3); }
    .fx .rays { position:absolute; left:var(--sx, 20%); top:var(--sy, 18%); translate:-50% -50%; width:58%; aspect-ratio:1; opacity:.35;
      background:repeating-conic-gradient(from 0deg, rgba(255,246,214,.55) 0 4deg, rgba(255,246,214,0) 4deg 18deg);
      -webkit-mask-image:radial-gradient(circle, #000 10%, transparent 62%); mask-image:radial-gradient(circle, #000 10%, transparent 62%);
      animation:app-spin 90s linear infinite; }
    .fx .warm { position:absolute; inset:0; background:linear-gradient(125deg, rgba(255,214,140,.16), rgba(255,214,140,0) 45%); mix-blend-mode:soft-light; }
    .fx .cloud { position:absolute; aspect-ratio:2.4; filter:blur(2px); opacity:.92; animation:app-drift 80s linear infinite;
      background:radial-gradient(ellipse 36% 60% at 32% 62%, #fff 60%, transparent 62%), radial-gradient(ellipse 30% 70% at 56% 45%, #fff 60%, transparent 62%), radial-gradient(ellipse 30% 52% at 76% 64%, #fff 60%, transparent 62%); }
    .fx .cloud.grey { filter:blur(3px); background:radial-gradient(ellipse 36% 60% at 32% 62%, #d5dce3 60%, transparent 62%), radial-gradient(ellipse 30% 70% at 56% 45%, #e1e6eb 60%, transparent 62%), radial-gradient(ellipse 30% 52% at 76% 64%, #cfd7df 60%, transparent 62%); }
    .fx .cloud.dark { opacity:.55; filter:blur(14px); background:radial-gradient(ellipse 36% 60% at 32% 62%, #8b98a7 60%, transparent 62%), radial-gradient(ellipse 30% 70% at 56% 45%, #96a3b1 60%, transparent 62%), radial-gradient(ellipse 30% 52% at 76% 64%, #8592a1 60%, transparent 62%); }
    .fx .fog { position:absolute; inset:0; background:linear-gradient(180deg, rgba(240,244,247,.55), rgba(240,244,247,.25) 50%, rgba(240,244,247,.6)); }
    .fx .rain { position:absolute; inset:0; opacity:.55; background-image:linear-gradient(105deg, transparent 0 48%, rgba(214,228,242,.9) 49% 51%, transparent 52%);
      background-size:22px 46px; animation:app-rain .45s linear infinite; }
    .fx .rain.b { background-size:31px 70px; opacity:.35; animation-duration:.6s; background-position:11px 20px; }
    .fx .puddle { position:absolute; left:0; right:0; bottom:0; height:30%; background:linear-gradient(180deg, transparent, rgba(120,140,160,.18)); }
    .fx .snow { position:absolute; inset:0; filter:drop-shadow(0 0 1px rgba(120,140,170,.4)); animation:app-snow 9s linear infinite;
      background-image:radial-gradient(circle, #fff 0 1.6px, transparent 2.4px), radial-gradient(circle, #fff 0 2.4px, transparent 3.2px), radial-gradient(circle, rgba(255,255,255,.8) 0 1.2px, transparent 2px);
      background-size:80px 80px, 140px 140px, 55px 55px; background-position:0 0, 40px 60px, 20px 30px; }
    .fx .snowcap { position:absolute; inset:0; background:linear-gradient(180deg, rgba(255,255,255,0) 40%, rgba(255,255,255,.35) 100%); }
    .fx .frost { position:absolute; inset:0; background:
      radial-gradient(ellipse 30% 40% at 0% 0%, rgba(255,255,255,.9), rgba(230,244,255,.4) 40%, transparent 70%),
      radial-gradient(ellipse 30% 40% at 100% 0%, rgba(255,255,255,.85), rgba(230,244,255,.35) 40%, transparent 70%),
      radial-gradient(ellipse 28% 36% at 0% 100%, rgba(255,255,255,.8), transparent 70%),
      radial-gradient(ellipse 28% 36% at 100% 100%, rgba(255,255,255,.8), transparent 70%),
      linear-gradient(180deg, rgba(200,228,255,.18), rgba(200,228,255,.08)); }
    .fx .crystals { position:absolute; inset:0; width:100%; height:100%; stroke:#fff; stroke-width:1; }
    .fx .stars { position:absolute; inset:0 0 55% 0; opacity:.8; animation:app-twinkle 4s ease-in-out infinite;
      background-image:radial-gradient(circle, #fff 0 1px, transparent 1.6px), radial-gradient(circle, rgba(255,255,255,.7) 0 .8px, transparent 1.4px);
      background-size:97px 61px, 53px 89px; background-position:13px 7px, 41px 29px; }
    .fx .moon { position:absolute; width:46px; height:46px; translate:-50% -50%; filter:drop-shadow(0 0 10px rgba(255,246,214,.45)); }
    .fx .moon svg { width:100%; height:100%; display:block; overflow:visible; }
    .w-night .fx .cloud.grey { filter:blur(3px) brightness(.5) saturate(.8); }
    /* header text stays readable over clouds and the sun */
    .app.dark .hdr .t, .app.dark .meters, .app.dark .pvsum { text-shadow:0 1px 8px rgba(4,9,22,.95), 0 0 2px rgba(4,9,22,.8); }
    .fx .glow { position:absolute; aspect-ratio:1; transform:translate(-50%,-50%); border-radius:50%; background:radial-gradient(circle, rgba(255,200,120,.6), rgba(255,200,120,0) 70%); mix-blend-mode:screen; }
    .led-on { animation:app-led 2.4s ease-in-out infinite; }
    .acfx { position:absolute; left:0; top:0; width:100%; aspect-ratio:var(--ar, 1024/568); pointer-events:none; z-index:2; }
    .ac { position:absolute; width:8.5%; aspect-ratio:1; transform:translate(-50%,-50%); --c:255,140,50; }
    .ac.cool, .ac.dry { --c:70,170,255; } .ac.fan { --c:220,230,240; }
    .ac b { position:absolute; inset:-45%; border-radius:50%; mix-blend-mode:screen;
      background:radial-gradient(circle, rgba(var(--c),.8) 0, rgba(var(--c),.35) 34%, rgba(var(--c),0) 66%);
      animation:app-acglow 2.6s ease-in-out infinite; }
    .ac i { position:absolute; left:50%; top:50%; width:28%; aspect-ratio:1; border-radius:50%; opacity:0;
      background:radial-gradient(circle, rgba(var(--c),.95) 0 30%, rgba(var(--c),0) 72%); filter:blur(.5px);
      animation:app-acwarm 2.4s ease-out infinite; }
    .ac i:nth-of-type(2) { animation-delay:-.6s; margin-left:-18%; } .ac i:nth-of-type(3) { animation-delay:-1.2s; margin-left:12%; }
    .ac i:nth-of-type(4) { animation-delay:-1.8s; margin-left:-4%; }
    .ac.cool i, .ac.dry i { width:11%; filter:drop-shadow(0 0 2px rgba(var(--c),.9)); background:radial-gradient(circle, #e6f5ff 0 18%, rgba(var(--c),.95) 34%, rgba(var(--c),0) 76%); animation-name:app-accool; animation-duration:2.8s; }
    .ac.cool b, .ac.dry b { mix-blend-mode:normal; background:radial-gradient(circle, rgba(var(--c),.55) 0, rgba(var(--c),.25) 34%, rgba(var(--c),0) 66%); }
    .ac.idle b { animation:none; opacity:.45; } .ac.idle i { display:none; }
    @keyframes app-acglow { 50% { transform:scale(1.12); opacity:.75; } }
    @keyframes app-acwarm { 0% { opacity:0; transform:translate(-50%,-30%) scale(.6); } 20% { opacity:.9; }
      100% { opacity:0; transform:translate(-50%,-260%) scale(1.5); } }
    @keyframes app-accool { 0% { opacity:0; transform:translate(-50%,-50%) scale(.5); } 25% { opacity:1; }
      100% { opacity:0; transform:translate(-160%,140%) scale(1); } }
    @keyframes app-pulse { 50% { transform:scale(1.05); opacity:.9; } }
    @keyframes app-spin { to { transform:rotate(360deg); } }
    @keyframes app-drift { 0%, 100% { transform:translateX(-6%); } 50% { transform:translateX(6%); } }
    @keyframes app-rain { to { background-position:-10px 46px; } }
    @keyframes app-snow { to { background-position:20px 80px, 60px 200px, 30px 85px; } }
    @keyframes app-twinkle { 50% { opacity:.5; } }
    @keyframes app-led { 50% { opacity:.55; } }
    /* Seasonal themes on the sky */
    .thchip { display:contents; } .chip.theme { font-weight:600; } .chip.theme .wreath { width:26px; height:16px; flex:none; overflow:visible; }
    .chip.theme.th-martin .wreath { width:16px; }
    .chip.theme .flame { transform-box:fill-box; transform-origin:50% 100%; animation:app-flame 1.6s ease-in-out infinite; }
    .chip.theme ha-icon { color:#ffb84a !important; } .th-christmas ha-icon { color:#5ee08a !important; } .th-easter ha-icon { color:#ffb3c7 !important; }
    .fx .garland { position:absolute; left:0; right:0; top:0; height:40px; }
    .fx .garland svg { position:absolute; inset:0; width:100%; height:100%; overflow:visible; }
    .fx .garland path { fill:none; stroke:rgba(40,60,50,.7); stroke-width:1.2; }
    .dark .fx .garland path { stroke:rgba(150,170,160,.45); }
    .fx .garland i { position:absolute; translate:-50% 0; }
    .fx .garland .bulb { width:6px; height:9px; border-radius:50% 50% 45% 45%; background:var(--c); box-shadow:0 0 8px 3px var(--c); animation:app-twinkle 3s ease-in-out infinite; }
    .fx .garland .egg { width:9px; height:12px; border-radius:50% 50% 50% 50% / 60% 60% 40% 40%; background:var(--c); box-shadow:0 1px 3px rgba(0,0,0,.25); }
    .fx .garland .flag { width:0; height:0; border-left:6px solid transparent; border-right:6px solid transparent; border-top:12px solid var(--c); }
    .fx .sparkles { position:absolute; inset:0 0 50% 0; animation:app-twinkle 5s ease-in-out infinite;
      background-image:radial-gradient(circle, rgba(255,250,230,.9) 0 1px, transparent 1.8px), radial-gradient(circle, rgba(255,240,200,.7) 0 .8px, transparent 1.5px);
      background-size:131px 83px, 71px 113px; background-position:23px 31px, 57px 12px; }
    .fx .sparkles.gold { background-image:radial-gradient(circle, rgba(255,215,120,.95) 0 1.4px, transparent 2.2px), radial-gradient(circle, rgba(255,240,200,.8) 0 .9px, transparent 1.6px); }
    .fx .comet { position:absolute; left:10%; top:8%; width:90px; height:2px; border-radius:2px; rotate:-18deg; opacity:0;
      background:linear-gradient(90deg, rgba(255,240,200,0), rgba(255,240,200,.9)); animation:app-comet 9s ease-in infinite; }
    .fx .burst { position:absolute; width:160px; height:160px; translate:-50% -50%; animation:app-burst 3.6s ease-out infinite; }
    .fx .burst b { position:absolute; left:50%; top:50%; width:2px; height:46%; margin-left:-1px; transform-origin:50% 0;
      background:linear-gradient(180deg, transparent 0 30%, var(--c) 92%, #fff); border-radius:2px; box-shadow:0 0 6px var(--c); }
    .fx .hglow { position:absolute; inset:0; background:radial-gradient(ellipse 70% 45% at 30% 100%, rgba(255,130,40,.22), transparent 70%),
      radial-gradient(ellipse 60% 40% at 50% 0%, rgba(140,70,200,.28), transparent 70%); }
    .fx .hmoon { position:absolute; left:15%; top:27%; width:84px; aspect-ratio:1; translate:-50% -50%; border-radius:50%;
      background:radial-gradient(circle at 40% 38%, #ffe2a8, #ffb04a 58%, #f08a2a); box-shadow:0 0 40px 14px rgba(255,140,50,.45); }
    .fx .bat { position:absolute; width:calc(54px * var(--s)); animation:app-bat 14s ease-in-out infinite; }
    .fx .bat svg { width:100%; display:block; fill:#14101c; filter:drop-shadow(0 0 4px rgba(255,150,60,.55)); animation:app-flap .35s ease-in-out infinite alternate; transform-origin:50% 40%; }
    .fx .lantern { position:absolute; width:28px; height:28px; translate:-50% 0; transform-origin:50% -24px; animation:app-sway 3.2s ease-in-out infinite; }
    .fx .lantern::before { content:""; position:absolute; left:50%; top:-24px; width:1px; height:24px; background:rgba(200,210,225,.6); }
    .fx .lantern b { position:absolute; inset:0; border-radius:50%; background:radial-gradient(circle at 45% 40%, #fff3c2, var(--c) 60%);
      box-shadow:0 0 14px 6px color-mix(in srgb, var(--c) 55%, transparent); animation:app-twinkle 2.2s ease-in-out infinite; }
    .fx .balloon { position:absolute; width:22px; height:28px; border-radius:50% 50% 48% 48%; translate:-50% 0;
      background:radial-gradient(circle at 35% 30%, rgba(255,255,255,.75) 0 10%, var(--c) 36%); animation:app-float 6s ease-in-out infinite; }
    .fx .balloon::after { content:""; position:absolute; left:50%; top:100%; width:1px; height:36px; background:rgba(220,230,240,.55); }
    @keyframes app-flame { 50% { transform:scaleY(.82) scaleX(1.1); opacity:.85; } }
    @keyframes app-comet { 0%, 70% { opacity:0; transform:translate(0, 0); } 74% { opacity:1; } 86% { opacity:0; transform:translate(260px, 84px); } 100% { opacity:0; } }
    @keyframes app-burst { 0% { transform:scale(.15); opacity:0; } 12% { opacity:1; } 60% { transform:scale(1); opacity:.9; } 100% { transform:scale(1.15) translateY(12px); opacity:0; } }
    @keyframes app-bat { 0%, 100% { transform:translate(0, 0); } 25% { transform:translate(60px, -14px); } 50% { transform:translate(120px, 6px); } 75% { transform:translate(50px, 18px); } }
    @keyframes app-flap { to { transform:scaleY(.55); } }
    @keyframes app-sway { 0%, 100% { rotate:-6deg; } 50% { rotate:6deg; } }
    @keyframes app-float { 0%, 100% { transform:translateY(0) rotate(-3deg); } 50% { transform:translateY(-12px) rotate(3deg); } }
    @media (prefers-reduced-motion: reduce) { .fx *, .led-on, .acfx * { animation:none !important; } .ac i { display:none; } }
  `;

  const APP_METHODS = {
    _appScene() {
      const app = this._config.app || {};
      // app.scene: a whole picture of your own with its size, anchors, label
      // spots, battery placement and lit windows. app.image / app.anchors (only
      // a picture in the built-in 1024 x 568 layout) keep working.
      const own = app.scene && typeof app.scene === "object" ? app.scene : {};
      const image = own.image || app.image;
      const size = Array.isArray(own.size) && own.size[0] > 0 && own.size[1] > 0 ? own.size.map(Number) : APP_VB;
      const custom = size !== APP_VB;
      const spots = (k) => ({ ...(custom ? {} : APP_SPOTS[k]), ...((own.spots || {})[k] || {}) });
      return {
        image: image || BUILTIN_BASE + APP_SCENE.image,
        size,
        anchors: { ...(custom ? {} : APP_SCENE.anchors), ...(app.anchors || {}), ...(own.anchors || {}) },
        batteries: { ...APP_SCENE.batteries, ...(own.batteries || {}) },
        windows: own.windows || (image ? null : APP_SCENE.windows),
        spots: { wide: spots("wide"), narrow: spots("narrow") },
        fade: own.fade !== false,
        compact: !!own.compact,
        moon: own.moon || null,
        climateFx: Array.isArray(own.climate_fx) ? own.climate_fx : null,
      };
    },

    _buildApp() {
      const c = this._config, h = c.header || {};
      const chip = (id, ic, opt) => `<div class="chip${opt ? " opt" : ""}"><ha-icon id="${id}Icon" icon="${ic}"></ha-icon><span id="${id}">–</span></div>`;
      const sc = this._appScene();
      this.shadowRoot.innerHTML = `<style>${APP_CSS}</style>
        <div class="app" id="app"><div class="sky fx" id="sky"></div>
          <div class="hdr">
            <div><div class="tl"><div class="t">${esc(c.title || T("Energie"))}</div><div class="pvsum" id="pvsum"></div></div><div class="meters" id="meters"></div></div>
            <div class="chips"><div id="themeChip" class="thchip"></div>${[
              h.temp ? chip("headerTemp", "mdi:thermometer") : "",
              h.humidity ? chip("headerHumidity", "mdi:water-percent", 1) : "",
              h.weather ? chip("headerWeather", "mdi:weather-cloudy") : "",
              h.uv ? chip("headerUv", "mdi:weather-sunny-alert", 1) : "",
            ].join("")}</div>
          </div>
          <div class="scene${sc.fade ? "" : " nofade"}" style="--ar:${sc.size[0]}/${sc.size[1]}">
            <img class="photo" src="${esc(sc.image)}" alt="">
            <svg class="over" viewBox="0 0 ${sc.size[0]} ${sc.size[1]}"><defs>
              <linearGradient id="app-bfront" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c9cdd2"/><stop offset="1" stop-color="#9ea4ab"/></linearGradient>
              <linearGradient id="app-bside" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6f767e"/><stop offset="1" stop-color="#868d95"/></linearGradient>
              <filter id="app-bshadow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>
              <filter id="app-ledglow" x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation="1.2"/></filter>
            </defs><g id="bats"></g></svg>
            <div class="fx" id="fx"></div>
            <div class="acfx" id="acfx"></div>
            <svg class="leaders" id="leaders" viewBox="0 0 ${sc.size[0]} ${sc.size[1]}"></svg>
            <div class="labels" id="labels"></div>
          </div>
          <div class="rows" id="rows"></div>
          <div class="cons" id="cons"></div>
        </div>`;
      const root = this.shadowRoot.getElementById("app");
      root.addEventListener("click", (ev) => {
        const g = ev.composedPath().find((n) => n.dataset && n.dataset.entity);
        if (!g) return;
        this.dispatchEvent(new CustomEvent("hass-more-info", {
          detail: { entityId: g.dataset.entity }, bubbles: true, composed: true,
        }));
      });
      this._appSig = {};
      this._built = true;
    },

    /** Replace a section only when its markup really changed. */
    _appSet(id, html) {
      if (this._appSig[id] === html) return;
      this._appSig[id] = html;
      const el = this.shadowRoot.getElementById(id);
      if (el) el.innerHTML = html;
    },

    _appLabels(d, narrow, sc) {
      const c = this._config, A = sc.anchors, S = sc.spots[narrow ? "narrow" : "wide"];
      const out = [];
      // compact: name and value only (plus the state line); today's yields stay in the header
      // (the car keeps only name and value: its state is in the rows)
      const add = (key, at, o) => { const spot = S[key]; if (spot && at) out.push({ key, at, ...spot, ...o, ...(sc.compact ? { s2: null, ...(key === "car" ? { s: null } : {}) } : {}) }); };
      // Solar: per building when the strings say where they sit, otherwise one total.
      const night = (v) => fmtW(v);
      const byB = {};
      d.solar.forEach((s) => { if (s.building && APP_BUILDINGS[s.building]) (byB[s.building] = byB[s.building] || []).push(s); });
      const sum = (arr) => arr.reduce((a, s) => a + (s.value || 0), 0);
      if (d.solar.length) {
        // per building also on the phone when the scene has a phone spot for each building
        if (Object.keys(byB).length && (!narrow || Object.keys(byB).every((b) => S["pv_" + b]))) {
          const unplaced = d.solar.filter((s) => !s.building || !APP_BUILDINGS[s.building]);
          if (unplaced.length) byB.house = (byB.house || []).concat(unplaced);
          // One array on a building: its own name and today's yield, like the
          // glass style shows it at the producer. Several: the list of arrays.
          Object.entries(byB).forEach(([b, arr]) => {
            const one = arr.length === 1 ? arr[0] : null;
            const today = arr.some((s) => s.energy_today) ? arr.reduce((a, s) => a + (s.energyToday || 0), 0) : null;
            add("pv_" + b, A["pv_" + b], {
              n: one && one.name ? `PV ${one.name}` : `${T("Solar")} ${T(APP_BUILDINGS[b])}`, v: night(sum(arr)),
              s: arr.length > 1 ? arr.map((s) => `${s.name || ""} ${fmtW(s.value).replace(/ (k?W)$/, "")}`.trim()).join(" · ") : null,
              s2: today != null ? `${T("Heute")} ${fmtPvEnergy(today)}` : null, sc2: "g",
              entity: arr[0].entity,
            });
          });
        } else {
          add(S.pv_all ? "pv_all" : "pv_house", A.pv_house, {
            n: d.solar.length > 1 ? T("PV gesamt") : T("Solar"), v: fmtW(d.pvTotal), entity: d.pvEnergy.entity || d.solar[0].entity,
            big: narrow ? 0 : 1,
            s: !narrow && d.solar.length > 1 && d.solar.length <= 4
              ? d.solar.map((s) => `${s.name || ""} ${fmtW(s.value).replace(/ (k?W)$/, "")}`.trim()).join(" · ") : null,
            s2: !narrow && d.pvEnergy.entity ? `${T("Heute")} ${fmtPvEnergy(d.pvEnergy.value)}` : null, sc2: "g",
          });
        }
      }
      if (c.home.entity) add("home", A.home, { n: narrow || sc.compact ? T("Haus") : T("Hausverbrauch"), v: fmtW(d.home), entity: c.home.entity });
      if (c.grid.entity) {
        const g = d.gridDisplayValue ?? d.gridValue;
        add("grid", A.grid, {
          n: c.grid.name || T("Netz"), v: fmtW(g == null ? null : Math.abs(g)), entity: c.grid.entity,
          s: d.gridExport ? T("Einspeisung") : d.gridImport ? T("Netzbezug") : null, sc: "b",
        });
      }
      const bats = d.batteries;
      const batState = (b) => !b.active ? null : b.charging ? T("lädt") : T("entlädt");
      if (bats.length && (narrow || bats.length > 2)) {
        const socs = bats.map((b) => b.socValue).filter((v) => v != null);
        const avg = socs.length ? socs.reduce((a, v) => a + v, 0) / socs.length : null;
        const pw = bats.reduce((a, b) => a + (b.powerValue || 0), 0);
        const charging = pw < -5, active = Math.abs(pw) > 5;
        add("bats", appBatAnchor(sc.batteries, Math.min(bats.length, sc.batteries.max) - 1), {
          n: bats.length > 1 ? `${T("Speicher")} (${bats.length})` : (bats[0].name || T("Speicher")),
          v: narrow ? fmtBy("%", avg) : `${fmtBy("%", avg)} · ${fmtW(Math.abs(pw))}`,
          s: narrow ? (active ? `${charging ? T("lädt") : T("entlädt")} ${fmtW(Math.abs(pw))}` : null)
            : bats.map((b) => fmtBy("%", b.socValue)).join(" · ") + (active ? ` · ${charging ? T("lädt") : T("entlädt")}` : ""),
          sc: charging ? "g" : "o", entity: bats[0].soc || bats[0].power,
        });
      } else {
        bats.forEach((b, i) => add("bat" + i, appBatAnchor(sc.batteries, i), {
          n: b.name || `${T("Speicher")} ${bats.length > 1 ? i + 1 : ""}`.trim(),
          v: `${fmtBy("%", b.socValue)} · ${fmtW(b.powerValue == null ? null : Math.abs(b.powerValue))}`,
          s: batState(b), sc: b.charging ? "g" : "o", entity: b.soc || b.power,
        }));
      }
      const v = d.vehicles[0];
      if (v) {
        const st = v.charging ? T("lädt") + (v.timeToFull ? " · " + fmtDuration(v.timeToFull) : "") : v.plugged ? T("verbunden") : null;
        add("car", A.car, {
          n: v.name || T("E-Auto"), entity: v.soc || v.power, sc: "g",
          v: narrow ? (v.charging ? fmtW(v.powerValue) : fmtBy("%", v.socValue))
            : [v.socValue != null ? fmtBy("%", v.socValue) : null, v.charging ? fmtW(v.powerValue) : null].filter(Boolean).join(" · ") || "–",
          s: narrow ? [v.charging && v.socValue != null ? fmtBy("%", v.socValue) : null, v.charging ? T("lädt") : null].filter(Boolean).join(" · ") || null : st,
        });
      }
      // One label per unit when the scene has a spot for each (climate0, climate1, …),
      // anchored at its own outdoor unit; otherwise one summed label.
      const perUnit = d.climate.length > 1 && d.climate.every((cl, i) => S["climate" + i] && (A["climate" + i] || A.climate));
      if (perUnit) {
        d.climate.forEach((cl, i) => {
          const m = cl.metricValues[0];
          add("climate" + i, A["climate" + i] || A.climate, {
            n: cl.name || `${T("Klima")} ${i + 1}`, v: cl.value == null ? (cl.stateText || "–") : fmtW(cl.value),
            s: APP_MODE[cl.mode] ? T(APP_MODE[cl.mode][0]) : m && !sc.compact ? `${m.label || ""} ${fmtBy(m.unit || "kWh", m.value)}`.trim() : null,
            sc: APP_MODE[cl.mode] ? APP_MODE[cl.mode][1] : null,
            entity: cl.entity || cl.state_entity || (cl.mode_entities || [])[0],
          });
        });
      } else if (d.climate.length) {
        const p = d.climate.reduce((a, cl) => a + (cl.value || 0), 0);
        const m = d.climate.length === 1 && d.climate[0].metricValues[0];
        add("climate", A.climate, {
          n: d.climate.length === 1 ? (d.climate[0].name || T("Klima")) : T("Klima"), v: fmtW(p),
          s: m ? `${m.label || ""} ${fmtBy(m.unit || "kWh", m.value)}`.trim() : null,
          entity: d.climate[0].entity || d.climate[0].state_entity,
        });
      }
      return out;
    },

    _appRows(d) {
      const c = this._config, hass = this._hass, rows = [];
      const row = (icon, title, sub, val, entity) => rows.push({ icon, title, sub, val, entity });
      if (d.pvForecast.length || d.pvEnergy.entity) {
        row("mdi:solar-power", d.pvForecast.length ? T("PV-Prognose") : T("PV-Ertrag"),
          d.pvForecast.map((f) => `${T(f.label)} ${fmtKWh(f.value).replace(" kWh", "")}`).join(" · ") + (d.pvForecast.length ? " kWh" : ""),
          d.pvEnergy.entity ? fmtPvEnergy(d.pvEnergy.value) : "", d.pvEnergy.entity || d.pvForecast[0].entity);
      }
      if (d.batteries.length) {
        const pw = d.batteries.reduce((a, b) => a + (b.powerValue || 0), 0);
        row("mdi:home-battery", T("Speicher"), d.batteries.map((b, i) => `${b.name || T("Speicher") + " " + (i + 1)} ${fmtBy("%", b.socValue)}`).join(" · "),
          Math.abs(pw) > 5 ? `${pw < 0 ? "↑" : "↓"} ${fmtW(Math.abs(pw))}` : fmtW(0), d.batteries[0].soc || d.batteries[0].power);
      }
      d.vehicles.forEach((v) => {
        const sub = [v.rangeValue != null ? Math.round(v.rangeValue) + " km" : null,
          v.charging && v.timeToFull ? T("voll in") + " " + fmtDuration(v.timeToFull) : v.plugged ? T("verbunden") : null].filter(Boolean).join(" · ");
        row("mdi:car-electric", v.name || T("E-Auto"), sub || (v.charging ? T("lädt") : "–"), fmtBy("%", v.socValue), v.soc || v.power);
      });
      if (c.grid.entity && (c.grid.import_today || c.grid.export_today)) {
        row(c.grid.icon || "mdi:transmission-tower", T("Netz heute"),
          [c.grid.import_today ? `${T("Bezug")} ${fmtKWh(d.gridImportToday)}` : null,
           c.grid.export_today ? `${T("Einspeisung")} ${fmtKWh(d.gridExportToday)}` : null].filter(Boolean).join(" · "),
          fmtW(d.gridDisplayValue ?? d.gridValue), c.grid.import_today || c.grid.export_today);
      }
      if (d.climate.length > 1) {
        row("mdi:air-conditioner", T("Klima"), d.climate.map((cl) => `${cl.name || ""} ${cl.value == null ? (cl.stateText || "–") : fmtW(cl.value)}`.trim()).join(" · "),
          fmtW(d.climate.reduce((a, cl) => a + (cl.value || 0), 0)), d.climate[0].entity || d.climate[0].state_entity);
      }
      void hass;
      return rows;
    },

    _updateApp() {
      const hass = this._hass, c = this._config;
      const d = this._data();
      const root = this.shadowRoot.getElementById("app");
      const w = this.clientWidth || root.clientWidth || 0;
      const narrow = w > 0 && w < 600;
      const sc = this._appScene();
      const wx = appWeather(hass, c);
      const app = c.app || {};
      const dark = app.dark === true || app.dark === "on" || (app.dark === "auto" && !!(hass.themes && hass.themes.darkMode));
      root.className = `app w-${wx.kind}${wx.night && wx.kind !== "night" ? " w-night" : ""}${wx.frost ? " frost" : ""}${narrow ? " narrow" : ""}${dark ? " dark" : ""}`;

      // header
      const h = c.header || {};
      const set = (id, v) => { const el = this.shadowRoot.getElementById(id); if (el && el.textContent !== v) el.textContent = v; };
      const meters = [
        h.real_import ? `<span>${T("Bezug heute")} <b>${esc(fmtMeter(num(hass, h.real_import)))}</b></span>` :
          c.grid.import_today ? `<span>${T("Bezug heute")} <b>${esc(fmtKWh(d.gridImportToday))}</b></span>` : "",
        h.real_export ? `<span>${T("Einspeisung")} <b>${esc(fmtMeter(num(hass, h.real_export)))}</b></span>` :
          c.grid.export_today ? `<span>${T("Einspeisung")} <b>${esc(fmtKWh(d.gridExportToday))}</b></span>` : "",
      ].join("");
      this._appSet("meters", meters);
      // PV total under the title once the arrays are labelled at their buildings
      const placed = !narrow && d.solar.some((s) => s.building && APP_BUILDINGS[s.building]);
      this._appSet("pvsum", placed ? `<span class="n">${esc(T("PV gesamt"))}</span><b>${esc(fmtW(d.pvTotal))}</b>${
        d.pvEnergy.entity ? `<span class="s">${esc(T("Heute"))} ${esc(fmtPvEnergy(d.pvEnergy.value))}</span>` : ""}` : "");
      const pvs = this.shadowRoot.getElementById("pvsum");
      if (pvs) pvs.dataset.entity = placed ? (d.pvEnergy.entity || d.solar[0].entity || "") : "";
      if (h.temp) set("headerTemp", fmtTemp(num(hass, h.temp)));
      if (h.humidity) { const v = num(hass, h.humidity); set("headerHumidity", v == null ? "–" : Math.round(v) + " %"); }
      if (h.uv) { const v = num(hass, h.uv); set("headerUv", v == null ? "–" : "UV " + v.toFixed(1).replace(".", DEC)); }
      if (h.weather) {
        const ws = hass.states[h.weather];
        set("headerWeather", ws ? (narrow ? "" : hass.formatEntityState(ws)) : "–");
        const el = this.shadowRoot.getElementById("headerWeatherIcon");
        const ic = ws ? (WEATHER_ICONS[ws.state] || "mdi:weather-cloudy") : "mdi:weather-cloudy";
        if (el && el.getAttribute("icon") !== ic) el.setAttribute("icon", ic);
      }

      // scene layers
      // Dark page: the sky (sun, clouds, rain, snow, frost, stars, moon) spans the whole card and
      // only the lit windows stay on the house; otherwise all effects sit on the scene.
      const th = appTheme(c, new Date(), hass), thFx = appThemeFx(th);
      // Halloween brings its own big orange moon
      const wfx = (...a) => { const m = appWeatherFx(...a); return th && th.key === "halloween" ? m.replace(/<div class="moon"[^>]*>[\s\S]*?<\/svg><\/div>/, "") : m; };
      this._appSet("themeChip", appThemeChip(th));
      if (dark) {
        // The sun runs over the free sky left of the value column; low sun sits behind the roofs.
        // On the phone the free sky is the strip between the header and the house (measured).
        let box = [5, 58, 14, 31];
        if (narrow) {
          const hd = root.querySelector(".hdr"), scn = root.querySelector(".scene"), H = root.clientHeight;
          const top = H && hd ? (hd.offsetTop + hd.offsetHeight) / H * 100 + 1.5 : 8;
          const bot = H && scn ? (scn.offsetTop + scn.offsetWidth * 0.12) / H * 100 : 14;
          box = [12, 88, Math.round(top * 2) / 2, Math.round(Math.max(top + 2, bot) * 2) / 2];
        }
        this._appSet("sky", wfx(wx, { ...sc, windows: null }, box) + thFx);
        this._appSet("fx", wx.night && sc.windows ? sc.windows.map(([l, t, sz]) =>
          `<div class="glow" style="left:${l}%;top:${t}%;width:${sz}%"></div>`).join("") : "");
      } else {
        this._appSet("sky", "");
        this._appSet("fx", wfx(wx, sc) + thFx);
      }
      this._appSet("bats", appBatteriesSvg(d.batteries, sc.batteries));
      {
        // The effect sits on the unit itself (scene.climate_fx[i]); the leader line starts at its anchor,
        // which can then be an edge of the unit so the line does not cover it.
        const A = sc.anchors, per = d.climate.length > 1 && d.climate.every((cl, i) => A["climate" + i]);
        const any = d.climate.find((cl) => cl.mode), FX = sc.climateFx || [];
        this._appSet("acfx", appClimateFx(per
          ? d.climate.map((cl, i) => ({ at: FX[i] || A["climate" + i], mode: cl.mode, running: cl.active }))
          : any ? [{ at: FX[0] || A.climate, mode: any.mode, running: d.climate.some((cl) => cl.active) }] : [], sc));
      }
      // Phone with a compact scene: small value pills with an icon right at the objects, no lines
      const pills = narrow && sc.compact;
      const PILL_ICON = { home: "mdi:home-lightning-bolt", grid: "mdi:transmission-tower", car: "mdi:car-electric", bats: "mdi:home-battery", bat0: "mdi:home-battery", bat1: "mdi:home-battery" };
      const labels = this._appLabels(d, narrow, sc).map((L) => pills ? { ...L, free: 1, side: "", below: 0, big: 0 } : L);
      const pct = (v, i) => (v / sc.size[i] * 100).toFixed(3) + "%";
      const lc = wx.kind === "night" || dark ? "#c2cddc" : "#8796aa", rs = sc.size[0] / APP_VB[0];
      this._appLead = { labels, sc, lc, r: (narrow ? 5 : 3.3) * rs };
      this._appSet("labels", labels.map((L) => pills ? (() => {
        const icon = L.icon || PILL_ICON[L.key] || (/^pv_/.test(L.key) ? "mdi:solar-power-variant" : /^climate/.test(L.key) ? "mdi:air-conditioner" : "mdi:flash");
        const tone = L.s ? (L.sc || "") : /^pv_/.test(L.key) && !/^0 /.test(L.v) ? "g" : "";
        const arrow = L.key === "grid" && L.s ? (L.s === T("Einspeisung") ? "↑ " : "↓ ") : "";
        return `<div class="lbl pill free" style="left:${pct(L.x, 0)};top:${pct(L.y, 1)}" data-entity="${esc(L.entity || "")}" title="${esc([L.n, L.s].filter(Boolean).join(" · "))}">
          <span class="box"><ha-icon icon="${esc(icon)}"></ha-icon><span class="v ${tone}">${esc(arrow + L.v)}</span></span></div>`;
      })() :
        `<div class="lbl ${L.side || ""}${L.below ? " below" : ""}${L.big ? " big" : ""}${L.free ? " free" : ""}" style="left:${pct(L.x, 0)};top:${pct(L.y, 1)}" data-entity="${esc(L.entity || "")}">
          <span class="box"><span class="n">${L.icon ? `<ha-icon icon="${esc(L.icon)}"></ha-icon>` : ""}${esc(L.n)}</span><span class="v">${esc(L.v)}<span class="chev">${APP_CHEV}</span></span>${
          L.s ? `<span class="s ${L.sc || ""}">${esc(L.s)}</span>` : ""}${
          L.s2 ? `<span class="s ${L.sc2 || ""}">${esc(L.s2)}</span>` : ""}</span></div>`).join(""));

      // rows + consumer tiles
      this._appSet("rows", this._appRows(d).map((r) =>
        `<div class="row" data-entity="${esc(r.entity || "")}"><span class="ic"><ha-icon icon="${esc(r.icon)}"></ha-icon></span>
          <span class="tx">${esc(r.title)}${r.sub ? `<small>${esc(r.sub)}</small>` : ""}</span>${r.val ? `<span class="val">${esc(r.val)}</span>` : ""}${APP_CHEV}</div>`).join(""));
      const tiles = d.stackTiles.filter((t) => t.kind === "load" || d.climate.length === 0);
      this._appSet("cons", tiles.map((t) => {
        const img = resolveImage(t.image);
        return `<div class="tile${t.active || t.unit && t.unit !== "W" ? "" : " idle"}" data-entity="${esc(t.entity || "")}">
          <span class="im">${img ? `<img src="${esc(img)}" alt="">` : `<ha-icon icon="${esc(t.icon || "mdi:flash")}" style="color:${esc(inkify(t.color || "#4a7fd0", true))}"></ha-icon>`}</span>
          <span class="tt">${esc(t.name || t.entity)}<b>${esc(t.text)}</b>${t.secondaryText ? `<small>${esc(t.secondaryText)}</small>` : ""}</span></div>`;
      }).join(""));
      this._appFit(root, w, narrow, sc);
      this._appLeaders();
      cancelAnimationFrame(this._leadRaf);
      this._leadRaf = requestAnimationFrame(() => this._appLeaders());
    },

    /**
     * Leader lines: from the anchor dot to the middle of the label edge that
     * faces it, measured from the rendered boxes so line and value always meet.
     * Labels with `free` sit on their object and get neither line nor dot.
     */
    _appLeaders() {
      const st = this._appLead, wrap = this.shadowRoot.getElementById("labels");
      if (!st || !wrap) return;
      const R = wrap.getBoundingClientRect();
      if (!R.width) return;
      const k = st.sc.size[0] / R.width, els = wrap.querySelectorAll(".lbl");
      const out = st.labels.map((L, i) => {
        if (L.free || !els[i]) return "";
        const b = els[i].querySelector(".box").getBoundingClientRect();
        const x0 = (b.left - R.left) * k, x1 = (b.right - R.left) * k, y0 = (b.top - R.top) * k, y1 = (b.bottom - R.top) * k;
        const [ax, ay] = L.at;
        const end = ax < x0 ? [x0, (y0 + y1) / 2] : ax > x1 ? [x1, (y0 + y1) / 2] : ay < y0 ? [(x0 + x1) / 2, y0] : [(x0 + x1) / 2, y1];
        return `<polyline points="${ax},${ay} ${end[0].toFixed(1)},${end[1].toFixed(1)}" fill="none" stroke="${st.lc}" stroke-width="1" vector-effect="non-scaling-stroke"/>
         <circle cx="${ax}" cy="${ay}" r="${st.r.toFixed(2)}" fill="#fff" stroke="${st.lc}" stroke-width="1.4" vector-effect="non-scaling-stroke"/>`;
      }).join("");
      this._appSet("leaders", out);
    },

    /**
     * Landscape layout for a wide, short space: the scene gets the height that
     * header and consumer tiles leave over, and its width follows from the
     * photo's aspect ratio. The summary rows take the rest of the width.
     */
    _appFit(root, w, narrow, sc) {
      const avail = narrow ? 0 : this._availHeight();
      const land = avail > 0 && w >= 900 && w / avail > 1.45;
      const tall = land && !!(this._config.app || {}).tall;
      root.classList.toggle("land", land);
      root.classList.toggle("tall", tall);
      if (!land) { root.style.removeProperty("--sw"); return; }
      const hdr = root.querySelector(".hdr"), cons = this.shadowRoot.getElementById("cons");
      const pad = 34, overlap = 26, hdrH = hdr ? hdr.offsetHeight : 40;
      const consH = cons && cons.children.length ? cons.offsetHeight + 10 : 0;
      const inner = w - 36;
      const sceneH = avail - pad - hdrH + overlap - (tall ? 0 : consH);
      const sw = Math.round(clamp(sceneH * sc.size[0] / sc.size[1], inner * 0.5, tall ? inner - 310 : inner * 0.7));
      const v = sw - 18 + "px";        // the scene bleeds 18 px into the left padding
      if (root.style.getPropertyValue("--sw") !== v) root.style.setProperty("--sw", v);
    },
  };

  class GlassEnergyFlowCard extends HTMLElement {
    setConfig(config) {
      this._raw = config || {};
      this._config = normalize(this._raw);
      this._built = false;
      this._sig = null;
      // The cached markup belongs to the old configuration; keeping it would
      // make the next update think nothing changed and leave the card empty.
      this._lastSvg = null;
      if (!this.shadowRoot) this.attachShadow({ mode: "open" });
      if (this._built === false && this.shadowRoot.firstChild) { this.shadowRoot.innerHTML = ""; }
    }

    static getConfigElement() { return document.createElement("glass-energy-flow-card-editor"); }

    static getStubConfig(hass) {
      const find = (re) => Object.keys(hass?.states || {}).find((id) => re.test(id)) || "";
      return {
        title: T("Energie"),
        layout: { mode: "auto" },
        solar: [], batteries: [], climate: [], consumers: [],
        grid: { entity: find(/^sensor\..*(grid|netz).*power/i), name: T("Netz"), icon: "mdi:transmission-tower" },
        home: { entity: find(/^sensor\..*(hausverbrauch|home).*(power|gesamt)/i), icon: "mdi:home-lightning-bolt" },
      };
    }

    /**
     * Push the configured colours onto the host as custom properties. Doing it
     * here rather than inside the stylesheet means a colour change never forces
     * the card to be rebuilt.
     */
    _applyTheme() {
      const t = (this._config && this._config.theme) || {};
      const st = this.style;
      const light = t.mode === "hell";
      // Ink first, so the individual overrides below always win.
      const set = INK[light ? "hell" : "dunkel"];
      for (const k in set) st.setProperty(k, set[k]);
      this.toggleAttribute("data-light", light);

      st.setProperty("--sc-bg-center", t.center || (light ? "#fdfdff" : "#1a2655"));
      st.setProperty("--sc-bg-edge", t.edge || (light ? "#b6c4f2" : "#05070f"));
      // `spread` is given as a friendly 0-140 number; it maps to how far the
      // centre colour holds before the fade to the edge colour begins.
      const sp = t.spread == null ? 78 : t.spread;
      st.setProperty("--sc-bg-hold", (sp * 0.42).toFixed(1) + "%");
      const a = (t.tile == null ? (light ? 58 : 5.5) : t.tile) / 100;
      st.setProperty("--sc-tile", `rgba(255,255,255,${a.toFixed(3)})`);
      st.setProperty("--sc-cell-fill", `rgba(255,255,255,${a.toFixed(3)})`);
      st.setProperty("--sc-tile-line", light
        ? `rgba(255,255,255,${Math.min(0.95, a + 0.35).toFixed(3)})`
        : `rgba(150,195,255,${Math.min(0.4, a * 4 + 0.04).toFixed(3)})`);
    }

    getCardSize() { return this._config?.layout?.mode === "narrow" ? 12 : 9; }
    getGridOptions() { return { columns: "full", rows: "auto", min_columns: 6 }; }

    /**
     * Vertical space the card may occupy, or 0 when it should keep its natural
     * height. Panel views give the card the full viewport, so there it has to
     * fit instead of overflowing; scrolling views are left alone.
     */
    _availHeight() {
      const L = (this._config && this._config.layout) || {};
      const want = L.fit_height || "auto";
      if (want === "never") return 0;

      // Walk up through the shadow boundaries looking for the panel wrapper.
      let panel = null;
      let n = this;
      for (let i = 0; i < 26 && n; i++) {
        const t = (n.tagName || "").toLowerCase();
        if (t === "hui-panel-view") { panel = n; break; }
        // A scrolling view means the card is one of many; stop looking.
        if (t === "hui-masonry-view" || t === "hui-sections-view" ||
            t === "hui-view-container") break;
        n = n.parentElement || (n.getRootNode && n.getRootNode().host) || null;
      }
      if (!panel && want !== "always") return 0;

      const vh = window.innerHeight || 0;
      const top = this.getBoundingClientRect().top;
      const bottom = panel ? Math.min(panel.getBoundingClientRect().bottom, vh) : vh;
      return Math.max(0, Math.round(bottom - top - (L.bottom_gap || 0)));
    }

    connectedCallback() {
      if (!this._ro && typeof ResizeObserver !== "undefined") {
        this._ro = new ResizeObserver((entries) => {
          const w = entries[0]?.contentRect?.width || this.clientWidth;
          if (!w) return;
          const mode = pickMode(w, this._config);
          if (mode !== this._mode) {
            this._mode = mode; this._sig = null;
            this.setAttribute("data-mode", mode);
          }
          this._update();
        });
        this._ro.observe(this);
      }
      // Rotating an Echo Show or opening the browser bar changes the room
      // available without resizing the card itself, so watch the window too.
      if (!this._onWinResize) {
        this._onWinResize = () => {
          clearTimeout(this._rzT);
          this._rzT = setTimeout(() => this._update(), 120);
        };
        window.addEventListener("resize", this._onWinResize);
        window.addEventListener("orientationchange", this._onWinResize);
      }
    }
    disconnectedCallback() {
      clearTimeout(this._gridDisplayTimer);
      this._gridDisplayTimer = null;
      if (this._ro) { this._ro.disconnect(); this._ro = null; }
      if (this._onWinResize) {
        window.removeEventListener("resize", this._onWinResize);
        window.removeEventListener("orientationchange", this._onWinResize);
        this._onWinResize = null;
      }
    }

    set hass(hass) {
      this._hass = hass;
      // Static labels are only written by _build, so a language switch rebuilds.
      if (setLang(hass)) { this._built = false; this._lastSvg = null; }
      keepAwake(this._config.keep_awake);
      if (!this._built) this._build();
      this._update();
    }

    _build() {
      if (this._config.theme.style === "app") return this._buildApp();
      const c = this._config;
      const h = c.header || {};
      const chip = (id, ic) => `<div class="status-chip"><ha-icon id="${id}Icon" icon="${ic}"></ha-icon><span id="${id}">–</span></div>`;
      const chips = [
        h.temp ? chip("headerTemp", "mdi:thermometer") : "",
        h.humidity ? chip("headerHumidity", "mdi:water-percent") : "",
        h.weather ? chip("headerWeather", "mdi:weather-cloudy") : "",
        h.uv ? chip("headerUv", "mdi:weather-sunny-alert") : "",
      ].join("");
      const meters = [
        h.real_import ? `<div class="meter">${T("Realer Bezug")}: <strong id="realImport">–</strong></div>` : "",
        h.real_export ? `<div class="meter">${T("Reale Einspeisung")}: <strong id="realExport">–</strong></div>` : "",
      ].join("");
      this.shadowRoot.innerHTML = `<style>${CARD_CSS}</style>
        <div class="wrap">
          <div class="hdr">
            <div class="hdr-left">
              <div class="t">${esc(c.title || T("Energie"))}</div>
              ${meters}
            </div>
            <div class="status-chips">${chips}</div>
          </div>
          <div id="stage"></div>
        </div>`;
      this._applyTheme();
      this._lastSvg = null;   // fresh stage element, nothing cached applies to it
      const stage = this.shadowRoot.getElementById("stage");
      stage.addEventListener("click", (ev) => {
        const g = ev.composedPath().find((n) => n.dataset && n.dataset.entity);
        if (!g) return;
        this.dispatchEvent(new CustomEvent("hass-more-info", {
          detail: { entityId: g.dataset.entity }, bubbles: true, composed: true,
        }));
      });
      this._built = true;
      if (!this._mode) { this._mode = pickMode(this.clientWidth, this._config); this.setAttribute("data-mode", this._mode); }
    }

    _sampleGridDisplay(value) {
      const now = performance.now();
      const due = this._gridDisplayAt == null || now - this._gridDisplayAt >= 5000;
      // Label and signed value share a sample; availability and flow stay live.
      if (value == null) {
        this._gridDisplayValue = null;
        this._gridDisplayAt = null;
      }
      else if (due) {
        this._gridDisplayValue = value;
        this._gridDisplayAt = now;
      }
      if (this.isConnected && !this._gridDisplayTimer) {
        const delay = value == null || this._gridDisplayAt == null ? 5000
          : Math.max(1, 5000 - (now - this._gridDisplayAt));
        this._gridDisplayTimer = setTimeout(() => {
          this._gridDisplayTimer = null;
          this._update();
        }, delay);
      }
      return this._gridDisplayValue ?? null;
    }

    /** Collect all live values once per update. */
    _data() {
      const hass = this._hass, c = this._config;
      const solar = c.solar.map((s) => ({ ...s, value: num(hass, s.entity),
        energyToday: energyKWh(hass, s.energy_today, s.energy_today_unit) }));
      const pvTotal = solar.reduce((a, s) => a + (s.value || 0), 0);
      const pvEnergy = { entity: c.pv.energy_today, value: energyKWh(hass, c.pv.energy_today) };
      const pvForecast = PV_FORECAST.filter(f => c.pv[f.key]).map(f => ({
        ...f, entity: c.pv[f.key], value: energyKWh(hass, c.pv[f.key]),
      }));
      const batteries = c.batteries.map((b) => {
        const p = num(hass, b.power);
        const inv = b.invert ? -1 : 1;
        const pw = p == null ? null : p * inv;
        return { ...b, socValue: num(hass, b.soc), powerValue: pw,
                 active: pw != null && Math.abs(pw) > 5, charging: pw != null && pw < -5,
                 metricValues: (b.metrics || []).filter((m) => m && m.entity).slice(0, 2)
                   .map((m) => ({ ...m, value: num(hass, m.entity) })) };
      });
      const gRaw = num(hass, c.grid.entity);
      const gridValue = gRaw == null ? null : (c.grid.invert ? -gRaw : gRaw);
      const climate = c.climate.map((cl) => {
        const p = num(hass, cl.entity);
        const st = cl.state_entity ? hass.states[cl.state_entity] : null;
        const on = p != null ? p > (cl.threshold ?? 3)
          : !cl.entity && st ? !["off", "unavailable", "unknown"].includes(st.state) : false;
        // heat / cool / dry / fan while a unit is switched on: hvac_action when the
        // integration reports one, otherwise the mode. mode_entities lists every
        // indoor unit of a multi-split (the first one that is on decides).
        const ids = Array.isArray(cl.mode_entities) && cl.mode_entities.length ? cl.mode_entities : cl.state_entity ? [cl.state_entity] : [];
        let mode = null;
        for (const id of ids) {
          const ms = hass.states[id];
          if (!ms || ["off", "unavailable", "unknown"].includes(ms.state)) continue;
          const act = ms.attributes && ms.attributes.hvac_action;
          const k = act && act !== "idle" && act !== "off" ? act : ms.state;
          mode = ({ heating: "heat", heat: "heat", cooling: "cool", cool: "cool", drying: "dry", dry: "dry", fan: "fan", fan_only: "fan" })[k] || "on";
          break;
        }
        return { ...cl, value: p, stateText: st ? hass.formatEntityState(st) : null, active: on, mode,
                 metricValues: (cl.metrics || []).map((m) => ({ ...m, value: num(hass, m.entity) })) };
      });
      const now = Date.now();
      const seen = this._seenActive || (this._seenActive = new Map());
      const consumers = c.consumers.filter((x) => !x.hidden).map((x) => {
        const v = num(hass, x.entity);
        const unit = x.unit || "W";
        // A 3 W default silently hid real consumption (a dryer on standby draws
        // ~1.3 W, an air fryer ~0.4 W), so the tile showed a value while the
        // wire stayed dark. 0.2 W still filters sensor noise around zero.
        // Standby draw is treated as off. One threshold governs both the wire
        // and the number, so a tile can never show a value while its wire sits
        // dark — that mismatch is what made a running device look broken.
        const tol = x.threshold ?? 5;
        const standby = unit === "W" && v != null && Math.abs(v) <= tol;
        return { ...x, value: standby ? 0 : v, text: fmtBy(unit, standby ? 0 : v),
                 standby,
                 active: unit === "W" && v != null && v > tol,
                 hideZero: !x.always_show && (c.consumers_auto_hide !== false || x.hide_when_zero)
                   && idleFor(seen, x.entity, unit === "W" ? v == null || Math.abs(v) <= tol : !v, now),
                 secondaryText: x.secondary?.entity
                   ? `${x.secondary.label || ""} ${fmtBy(x.secondary.unit || "W", num(hass, x.secondary.entity))}`.trim()
                   : null };
      }).filter((x) => !x.hideZero);
      const vehicles = c.vehicles.map((v) => {
        const p = num(hass, v.power);
        const pw = p == null ? null : p * (v.invert ? -1 : 1);
        const charging = pw != null && pw > (v.threshold ?? 50);
        const ps = v.plug ? hass.states[v.plug] : null;
        const s = ps ? String(ps.state).toLowerCase() : "";
        // Integrations disagree on wording ("Connected", "plugged_in", "on",
        // "charging", "EV Disconnected", …), so negatives are ruled out first.
        const plugged = ps
          ? !/(disconnect|unplug|not[_ ]?connected|^off$|^false$|^unavailable$|^unknown$|^none$)/.test(s)
            && /(^on$|^true$|connect|plug|charg|ready|wait|full|complete|finish|paus)/.test(s)
          : charging;
        return { ...v, socValue: num(hass, v.soc), powerValue: pw, charging, active: charging,
                 plugged: plugged || charging, rangeValue: num(hass, v.range),
                 timeToFull: num(hass, v.time_to_full), targetSoc: num(hass, v.target_soc),
                 metricValues: (v.metrics || []).filter((m) => m && m.entity).map((m) => ({
                   entity: m.entity, text: fmtEntity(hass, m),
                   icon: m.icon || hass.states[m.entity]?.attributes.icon || "mdi:information-outline" })) };
      });
      const stackTiles = climate.map((cl) => ({
        kind: "climate", name: cl.name, icon: cl.icon || "mdi:air-conditioner", color: "#7dd3fc",
        text: cl.value == null ? (cl.stateText || "–") : fmtW(cl.value), active: cl.active,
        entity: cl.entity || cl.state_entity,
        secondaryText: cl.metricValues.length ? `${cl.metricValues[0].label} ${fmtBy(cl.metricValues[0].unit || "kWh", cl.metricValues[0].value)}` : null,
      })).concat(consumers.map((x) => ({ kind: "load", ...x })));
      return {
        solar, pvTotal, pvEnergy, pvForecast, batteries, climate, consumers, stackTiles, vehicles,
        grid: c.grid, gridValue, gridDisplayValue: this._sampleGridDisplay(gridValue),
        gridImport: gridValue != null && gridValue > 5,
        gridExport: gridValue != null && gridValue < -5,
        gridImportToday: num(hass, c.grid.import_today), gridExportToday: num(hass, c.grid.export_today),
        home: num(hass, c.home.entity),
      };
    }

    _update() {
      const hass = this._hass;
      if (!hass || !this._built) return;
      if (this._config.theme.style === "app") { LIGHT = true; this._updateApp(); return; }
      // Icon paths resolve asynchronously the first time each one is used;
      // this lets them ask for a single repaint once they arrive.
      REDRAW = () => {
        clearTimeout(this._iconT);
        this._iconT = setTimeout(() => this._update(), 40);
      };
      LIGHT = ((this._config && this._config.theme) || {}).mode === "hell";
      const d = this._data();
      const mode = this._mode || "mid";
      const P = { ...MODES[mode], climate: this._config.layout.climate, consumers: this._config.layout.consumers };

      // Work out how tall the drawing may be, then aim the layout at exactly
      // that shape. Fitting the target instead of scaling down afterwards
      // means the space is actually used rather than left empty at the sides.
      const avail = this._availHeight();
      const stage0 = this.shadowRoot.getElementById("stage");
      const cardW = this.clientWidth || 0;
      let room = 0;
      if (avail) {
        // Everything around the drawing: header, wrapper padding, border.
        // Measured from the previous frame so it stays correct no matter how
        // the header wraps; the estimate is only used on the very first pass.
        const hdr = this.shadowRoot.querySelector(".hdr");
        const hdrH = hdr ? hdr.getBoundingClientRect().height : 0;
        let chrome = hdrH + 26;
        const prev = stage0 && stage0.querySelector("svg");
        if (prev) {
          const ch = this.getBoundingClientRect().height;
          const sh = prev.getBoundingClientRect().height;
          if (ch > sh && ch - sh < ch) chrome = ch - sh;
        }
        room = Math.max(160, Math.round(avail - chrome));
      }
      let target = this._config.layout.aspect || (mode === "wide" ? 16 / 9 : 4 / 3);
      if (room && cardW) target = cardW / room;

      // Layout + routing only need to run when the structure or shape changes.
      const sig = [mode, d.solar.length, d.batteries.map(b => b.metricValues.length).join(","), d.climate.length,
                   d.vehicles.map(v => (v.soc || v.power) + "/" + v.metricValues.length).join(","),
                   d.consumers.map(c => c.entity).join(","),
                   d.climate.map(c => c.entity || c.state_entity).join(","),
                   d.grid.entity ? 1 : 0,
                   d.solar.some(s => s.energy_today) ? 1 : 0,
                   d.pvEnergy.entity ? 1 : 0, d.pvForecast.length,
                   target.toFixed(2)].join("|");
      if (sig !== this._sig) {
        const L = mode === "narrow" ? layoutStack(P, d) : layoutRingFitted(P, d, target);
        this._layout = routeLinks(consumerNetwork(L), mode === "narrow" ? 10 : 13);
        this._sig = sig;
      }
      const L = this._layout;
      this._room = room;
      // How many screen pixels one drawing unit gets; below 1 the text is
      // grown back so it never ends up smaller than designed.
      const px = cardW && L.vbw ? cardW / L.vbw : 1;
      TB = clamp(1.04 / px, 1, 1.45) * clamp(Number(this._config.layout.text_scale) || 1, 0.7, 1.6);
      const PS = Object.assign({}, P, { scale: L.scale == null ? 1 : L.scale });
      const stage = this.shadowRoot.getElementById("stage");

      // Wires are built first because a label that sits ON its own wire needs a
      // hole cut into that wire, and the mask has to be declared in <defs>
      // before it is referenced.
      const labels = [];
      const wireStyle = (this._config.theme && this._config.theme.wires) || "puls";
      let wires = "";
      let knock = "";
      L.links.forEach((link, i) => {
        const k = { ...link, ...liveFlow(link, d) };
        if (k.label) k.label = { ...k.label, text: fmtW(d.pvTotal), size: fz(k.label.size, 1.3) };
        const w = `<g data-flow="${i}" data-flow-kind="${k.flow.type}"
          data-flow-on="${k.on}" data-flow-reverse="${!!k.rev}">${
          wireSvg(k.d, k.cls, k.on, k.rev, k.distance, wireStyle)}</g>`;
        if (k.label && k.label.knockout) {
          const box = labelBox(k.label);
          knock += `<mask id="sc-pv-knock${i}" maskUnits="userSpaceOnUse"
                      x="0" y="0" width="${L.vbw}" height="${L.vbh}">
                      <rect x="0" y="0" width="${L.vbw}" height="${L.vbh}" fill="#fff"/>
                      <rect x="${box.x}" y="${box.y}" width="${box.w}" height="${box.h}"
                            rx="${(box.h / 2).toFixed(1)}" fill="#000"/>
                    </mask>`;
          wires += `<g mask="url(#sc-pv-knock${i})">${w}</g>`;
        } else {
          wires += w;
        }
        if (k.label) labels.push(k.label);
      });

      let s = `<svg viewBox="0 0 ${L.vbw} ${L.vbh}" preserveAspectRatio="xMidYMid meet">
        <defs><radialGradient id="scPvHouseG" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="${LIGHT ? "rgba(47,126,230,0.26)" : "rgba(0,190,255,0.35)"}"/>
          <stop offset="100%" stop-color="${LIGHT ? "rgba(47,126,230,0)" : "rgba(0,190,255,0)"}"/>
        </radialGradient>${knock}</defs>`;
      s += wires;
      L.nodes.forEach((n) => { s += this._node(n, d, PS); });
      labels.forEach((l) => {
        // The chip sits on exactly the box that was cut out of the wire, so the
        // cable ends flush against its outline instead of stopping in mid-air.
        if (l.knockout) {
          const b = labelBox(l);
          s += `<rect class="label-chip" x="${b.x}" y="${b.y}" width="${b.w}"
                      height="${b.h}" rx="${(b.h / 2).toFixed(1)}"/>`;
        }
        s += `<text class="${l.cls}" x="${l.x}" y="${l.y}" text-anchor="middle" style="font-size:${l.size}px">${esc(l.text === undefined ? fmtW(d.pvTotal) : l.text)}</text>`;
      });
      s += `</svg>`;
      // Home Assistant pushes a state update several times a second. Replacing
      // the drawing each time destroys and recreates every node, which restarts
      // the brightness animation on every tile and re-resolves every icon —
      // visible as a constant flicker. Comparing the whole string did not help
      // because a single changed number makes it differ. So the existing nodes
      // are patched in place instead, and only a real structural change (a
      // different number of tiles, a new layout) rebuilds anything.
      if (s !== this._lastSvg) {
        this._lastSvg = s;
        const live = stage.firstElementChild;
        // Parse the full markup, including the root's viewBox — dropping it and
        // re-wrapping would make the patch strip the viewBox off the live SVG.
        const doc = new DOMParser().parseFromString(
          s.replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" '), "image/svg+xml");
        const next = doc.querySelector("parsererror") ? null : doc.documentElement;
        if (live && next && patchSvg(live, next)) {
          // patched in place: animations and icons kept running
        } else {
          stage.innerHTML = s;
          // Safety net: even if the fitted layout is still a touch too tall
          // (very short screens, unusual tile counts), cap the drawing so
          // nothing is cut off. preserveAspectRatio keeps it centred.
          const svgEl = stage.querySelector("svg");
          if (svgEl) svgEl.style.maxHeight = this._room ? this._room + "px" : "";
          this._syncPhases(stage);
        }
      }
      this._header();
    }

    /**
     * Place every freshly created wire at the phase it should be at right now.
     * Without this a rebuild restarts each animation from zero, which reads as
     * the surges stuttering backwards a few times a second.
     */
    _syncPhases(stage) {
      const pulseDelay = wireDelay(), dashDelay = wireDelay(.216);
      stage.querySelectorAll("path.run, path.dash, path.wire-core").forEach((el) => {
        el.style.setProperty("--dl", el.classList.contains("dash") ? dashDelay : pulseDelay);
      });
    }

    _node(n, d, P) {
      const c = this._config;
      switch (n.t) {
        case "pvgroup": return this._pvGroup(n, d);
        case "house": {
          const img = step1Image(c.home,LIGHT) || "builtin:home";
          const size = Math.round(n.r * 1.08);
          return `<circle cx="${n.x}" cy="${n.y}" r="${Math.round(n.r * 1.3)}" fill="url(#scPvHouseG)"/>
            <g class="${c.home.entity ? "clickable" : ""}"${c.home.entity ? ` data-entity="${esc(c.home.entity)}"` : ""}>
            <circle class="center" cx="${n.x}" cy="${n.y}" r="${n.r}" fill="${LIGHT ? "rgba(255,255,255,0.82)" : "rgba(16,28,52,0.85)"}" stroke="${LIGHT ? "rgba(255,255,255,0.95)" : "rgba(120,190,255,0.5)"}" stroke-width="1.5"/>
            ${artwork(n.x - size * .6, n.y - size / 2 - 9, size, img, c.home.icon || "mdi:home-lightning-bolt", "#7fd4ff", "rgba(0,190,255,.6)", size * 1.2)}
            <text x="${n.x}" y="${n.y + n.r - 12}" text-anchor="middle" font-size="${fz(n.r * (d.home == null ? 0.19 : 0.28), 1.3)}" font-weight="700">${d.home == null ? T("Unvollständig") : esc(fmtW(d.home))}</text></g>`;
        }
        case "grid": return step1Grid(n,d,c.grid);
        case "storage": {
          const inner = d.batteries.map((b, i) =>
            batterySvg(n.x + 9, n.y + 42 + i * (n.batH + 10), n.w - 18, n.batH, b, false)).join("");
          return `<g class="pulse"><rect class="group-frame" x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="18"/>
            ${icon(n.x + 12, n.y + 9, 20, "mdi:battery-sync", "#60a5fa", "rgba(96,165,250,.7)")}
            <text class="group-title" x="${n.x + 39}" y="${n.y + 25}">${T("SPEICHER")}</text></g>${inner}`;
        }
        case "battery": return batterySvg(n.x, n.y, n.w, n.h, d.batteries[n.i], true);
        case "vehicles": {
          const inner = d.vehicles.map((v, i) =>
            vehicleSvg(n.x + 9, n.y + 42 + i * (n.vehH + 10), n.w - 18, n.vehH, v, false)).join("");
          return `<g class="pulse"><rect class="group-frame" x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="18"/>
            ${icon(n.x + 12, n.y + 9, 20, "mdi:car-electric", "#60a5fa", "rgba(96,165,250,.7)")}
            <text class="group-title" x="${n.x + 39}" y="${n.y + 25}">${T("E-AUTO")}</text></g>${inner}`;
        }
        case "vehicle": return d.vehicles[n.i] ? vehicleSvg(n.x, n.y, n.w, n.h, d.vehicles[n.i], true) : "";
        case "climate": return this._climateGroup(n, d);
        case "loadgroup":
          return `<g class="pulse"><rect class="group-frame" x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="18"/>
            ${icon(n.x + 12, n.y + 9, 20, "mdi:power-plug", "#60a5fa", "rgba(96,165,250,.7)")}
            <text class="group-title" x="${n.x + 39}" y="${n.y + 25}">${T("VERBRAUCHER")}</text></g>`;
        case "load": {
          const l = d.consumers[n.i];
          if (!l) return "";
          return tileSvg(n, { label: l.name || l.entity, value: l.text, sub: l.secondaryText,
            image: l.image, icon: l.icon, color: l.color || "#7fd4ff",
            glow: (l.color || "#37c8ff") + "88", iconSize: 26, entity: l.entity, scale: (P.scale || 1) * (n.k || 1) });
        }
        case "stacktile": {
          const t = d.stackTiles[n.i];
          if (!t) return "";
          return tileSvg(n, { label: t.name || t.entity, value: t.text, sub: t.secondaryText,
            image: t.image, icon: t.icon, color: t.color || "#7fd4ff",
            glow: (t.color || "#37c8ff") + "88", iconSize: 24, entity: t.entity, scale: P.scale });
        }
        default: return "";
      }
    }

    _pvGroup(n, d) {
  const light = this._config.theme.mode === "hell";
  const tint = light ? "#176a9e" : "#68dfff";
  const text = light ? "#152b49" : "#edfbff";
  const muted = light ? "#4e6d88" : "#aecbdd";
  const start = n.x + (n.w - (n.perRow * n.cellW + (n.perRow - 1) * n.cellGap)) / 2;
  const top = n.y + n.headH - (n.compact ? 4 : 0);
  const shape = `pv-surface-${light ? "light" : "dark"}`;
  let svg = `<g class="pv-pilot">
    <defs>
      <linearGradient id="${shape}" x1="0" y1="0" x2=".8" y2="1">
        <stop stop-color="${light ? "#ffffff" : "#234265"}" stop-opacity="${light ? ".88" : ".58"}"/>
        <stop offset="1" stop-color="${light ? "#d8e9f5" : "#112240"}" stop-opacity=".75"/>
      </linearGradient>
    </defs>
    <rect class="pv-group${d.pvTotal > 5 ? " producing" : ""}" x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="18"/>
    <text class="pv-title" x="${n.x + 18}" y="${n.y + 26}">${T("PV-TOTAL")}</text>`;
  if (d.pvEnergy.entity) {
    const label = T("Ertrag heute") + " " + fmtPvEnergy(d.pvEnergy.value);
    const width = n.summaryStacked ? n.w - 36 : n.w - 158;
    const size = Math.min(14, Math.max(12, step1Fit(label, width, 14, 650)));
    svg += `<g class="clickable" data-entity="${esc(d.pvEnergy.entity)}">
      <text class="pv-energy-total" x="${n.summaryStacked ? n.x + 18 : n.x + n.w - 18}"
        y="${n.y + (n.summaryStacked ? 48 : 26)}" text-anchor="${n.summaryStacked ? "start" : "end"}"
        style="font-size:${size}px;font-weight:650;fill:var(--sc-ink-soft)">${esc(label)}</text>
    </g>`;
  }
  if (d.pvForecast.length) {
    const fx = n.x + 14, fy = n.y + (n.compact ? 34 : 38) + (n.summaryStacked ? 22 : 0);
    const fw = n.w - 28, columnW = fw / d.pvForecast.length;
    const values = d.pvForecast.map(f => fmtPvEnergy(f.value));
    const valueSize = Math.min(...values.map(value => step1Fit(value, columnW - 16, 18, 650)));
    svg += `<g class="pv-forecast">
      <rect x="${fx}" y="${fy}" width="${fw}" height="70" rx="10"
        style="fill:var(--sc-chip-bg);stroke:var(--sc-chip-line)"/>
      <text class="pv-forecast-title" x="${fx + 12}" y="${fy + 17}"
        style="font-size:11px;font-weight:650;letter-spacing:1px;fill:var(--sc-ink-soft)">${T("PV-VORHERSAGE")}</text>`;
    d.pvForecast.forEach((f, i) => {
      const cx = fx + columnW * (i + 0.5);
      svg += `<g class="clickable pv-forecast-metric" data-entity="${esc(f.entity)}">
        <text class="pv-forecast-label" x="${cx}" y="${fy + 35}" text-anchor="middle"
          style="font-size:12px;font-weight:500;fill:var(--sc-ink-soft)">${esc(T(f.label))}</text>
        <text class="pv-forecast-value" x="${cx}" y="${fy + 57}" text-anchor="middle"
          style="font-size:${valueSize}px;font-weight:650;fill:var(--sc-ink)">${esc(values[i])}</text>
      </g>`;
    });
    svg += "</g>";
  }
  const ends = [];
  const energyTexts = d.solar.map(p => T("Heute") + " " + fmtPvEnergy(p.energyToday));
  const energySize = Math.min(...d.solar.filter(p => p.energy_today)
    .map(p => step1Fit(T("Heute") + " " + fmtPvEnergy(p.energyToday), n.cellW - 16, fz(n.compact ? 13 : 14, 1.2), 600)), fz(14, 1.2));
  // Name, value and yield are stacked up from the bottom of the cell so larger
  // text takes its room from the artwork rather than overlapping.
  const fName = fz(n.compact ? 12 : 13, 1.25);
  const fValue = Math.min(...d.solar.map(p => step1Fit(fmtW(p.value), n.cellW - 12, fz(n.compact ? 17 : 20, 1.3), 700)));
  const anyYield = d.solar.some(p => p.energy_today);
  for (let i = 0; i < d.solar.length; i++) {
    const p = d.solar[i];
    const image = resolveImage((light && p.image_light ? p.image_light : p.image) || "builtin:solar-roof");
    const row = Math.floor(i / n.perRow), col = i % n.perRow;
    const x = start + col * (n.cellW + n.cellGap), y = top + row * (n.cellH + 8);
    const cx = x + n.cellW / 2;
    const valueY = y + n.cellH - (anyYield ? energySize + 14 : 12);
    const nameY = valueY - fValue - 3;
    const artH = Math.min(n.compact ? 62 : 68, nameY - fName - y - 6);
    const artW = Math.min(n.cellW - 12, artH * 1.5);
    svg += `<g data-entity="${esc(p.entity)}" class="clickable">
      <rect class="pv-cell" x="${x}" y="${y}" width="${n.cellW}" height="${n.cellH}" rx="13"
        style="fill:url(#${shape});stroke:${tint};stroke-opacity:.45;opacity:1"/>
      <path d="M ${x + 14} ${y + 1} H ${x + n.cellW - 14}" stroke="${tint}" stroke-opacity=".45" fill="none"/>
      ${image ? `<image href="${esc(image)}" x="${cx - artW / 2}" y="${y + 3}" width="${artW}" height="${artH}" preserveAspectRatio="xMidYMid meet"/>`
        : icon(cx - 20, y + 14, 40, p.icon || "mdi:solar-panel", tint, undefined, REDRAW)}
      <text class="pv-pilot-name" x="${cx}" y="${nameY}" text-anchor="middle"
        style="font-size:${step1Fit(p.name || "", n.cellW - 12, fName, 600)}px;font-weight:600;fill:${muted}">${esc(p.name)}</text>
      <text class="pv-pilot-value" x="${cx}" y="${valueY}" text-anchor="middle"
        style="font-size:${fValue}px;font-weight:700;fill:${text}">${esc(fmtW(p.value))}</text>
      ${p.energy_today ? `<g class="clickable pv-array-yield" data-entity="${esc(p.energy_today)}">
        <text class="pv-pilot-energy" x="${cx}" y="${valueY + energySize + 7}" text-anchor="middle"
          style="font-size:${energySize}px;font-weight:600;fill:${muted}">${esc(energyTexts[i])}</text>
      </g>` : ""}
    </g>`;
    if (row === n.rows - 1) ends.push({ x: cx, y: y + n.cellH });
  }
  const busY = n.y + n.h - 12, center = n.x + n.w / 2;
  if (ends.length) {
    const path = ends.map(p => `M ${p.x} ${p.y} V ${busY}`).join(" ")
      + ` M ${ends[0].x} ${busY} H ${ends[ends.length - 1].x} M ${center} ${busY} V ${n.y + n.h}`;
    svg += `<path class="pv-bus" d="${path}"/><circle cx="${center}" cy="${busY}" r="3.5" fill="var(--sc-prod)"/>`;
  }
  return svg + "</g>";
    }

    _climateGroup(n, d) {
      let s = `<g class="pulse"><rect class="group-frame" x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="18"/>
        ${icon(n.x + 12, n.y + 9, 20, "mdi:snowflake-thermometer", "#60a5fa", "rgba(96,165,250,.7)")}
        <text class="group-title" x="${n.x + 39}" y="${n.y + 25}">${T("KLIMA")}</text>`;
      // Each unit: icon, then name and a large power figure on the left, the
      // energy figures as label + value pairs on the right, so the numbers
      // stay readable on a wall display.
      const ico = Math.round(clamp(n.w / 6.5, 28, 44)), tx = ico + 18;
      const cx = n.x + 9, cw = n.w - 18;
      const fN = fz(15, 1.25), fP = fz(24, 1.3), fL = fz(12, 1.2), fV = fz(16, 1.25);
      d.climate.forEach((c, i) => {
        const name = c.name || "";
        const y = n.y + 42 + i * (n.cellH + 10);
        const ent = c.entity || c.state_entity;
        const metrics = c.metricValues.slice(0, 2);
        // the right column is only as wide as its widest figure needs
        const rightW = metrics.length ? Math.round(Math.min((cw - tx) * 0.42, Math.max(...metrics.map((m) =>
          Math.max(measureText(m.label || "", fL, 600), measureText(fmtBy(m.unit || "kWh", m.value), fV, 700)))))) : 0;
        const leftRoom = cw - tx - rightW - 16;
        const power = c.value == null ? (c.stateText || "–") : fmtW(c.value);
        const nameY = y + Math.round(n.cellH / 2 - 4);
        s += `<g class="${ent ? "clickable" : ""}"${ent ? ` data-entity="${esc(ent)}"` : ""}>
          <rect class="group-cell" x="${cx}" y="${y}" width="${cw}" height="${n.cellH}" rx="11"/>
          ${artwork(cx + 8, y + Math.round((n.cellH - ico) / 2), ico, c.image, c.icon || "mdi:air-conditioner", "#7dd3fc", "rgba(56,189,248,.55)")}
          <text class="cell-name" x="${cx + tx}" y="${nameY}" style="font-size:${step1Fit(name, leftRoom, fN, 700)}px">${esc(name)}</text>
          <text class="cell-power" x="${cx + tx}" y="${nameY + Math.round(fP * 1.1)}"
            style="font-size:${step1Fit(power, leftRoom, fP, 700)}px;font-weight:700;fill:${c.active ? "var(--sc-ink)" : "var(--sc-ink-soft)"}">${esc(power)}</text>`;
        const pairH = fL + fV + 6, gap = 6;
        const top = y + Math.round((n.cellH - (metrics.length * pairH + (metrics.length - 1) * gap)) / 2);
        const rx = cx + cw - 10;
        metrics.forEach((m, j) => {
          const label = m.label || "", value = fmtBy(m.unit || "kWh", m.value);
          const py = top + j * (pairH + gap);
          s += `<text class="cell-metric" x="${rx}" y="${py + fL}" text-anchor="end"
              style="font-size:${step1Fit(label, rightW, fL, 600)}px;font-weight:600;fill:var(--sc-ink-soft)">${esc(label)}</text>
            <text class="cell-metric-value" x="${rx}" y="${py + fL + 4 + fV}" text-anchor="end"
              style="font-size:${step1Fit(value, rightW, fV, 700)}px;font-weight:700;fill:var(--sc-ink)">${esc(value)}</text>`;
        });
        s += `</g>`;
      });
      return s + `</g>`;
    }

    _header() {
      const hass = this._hass, h = this._config.header || {};
      const set = (id, txt) => { const el = this.shadowRoot.getElementById(id); if (el) el.textContent = txt; };
      if (h.real_import) set("realImport", fmtMeter(num(hass, h.real_import)));
      if (h.real_export) set("realExport", fmtMeter(num(hass, h.real_export)));
      if (h.temp) set("headerTemp", fmtTemp(num(hass, h.temp)));
      if (h.humidity) { const v = num(hass, h.humidity); set("headerHumidity", v == null ? "–" : Math.round(v) + " %"); }
      if (h.uv) { const v = num(hass, h.uv); set("headerUv", v == null ? "–" : v.toFixed(1).replace(".", DEC)); }
      if (h.weather) {
        const w = hass.states[h.weather];
        set("headerWeather", w ? hass.formatEntityState(w) : "–");
        const el = this.shadowRoot.getElementById("headerWeatherIcon");
        if (el) el.setAttribute("icon", w ? (WEATHER_ICONS[w.state] || "mdi:weather-cloudy") : "mdi:weather-cloudy");
      }
    }
  }

  // ------------------------------------------------------------ keep awake
  // Keeps Fire OS devices (Echo Show, Fire tablets) from dropping into their
  // photo-frame screen while the card is shown: a looping muted video takes a
  // screen wake lock, a silent audio loop holds a media session, and
  // navigator.wakeLock is used where the page is served over HTTPS. Enabled per
  // card with keep_awake: fire_os (those devices only) or always.
  // 20 s of true silence (8 kbit/s mono MP3) and 5 s of black 64x64 H.264
  // baseline video, both inlined: nothing is ever fetched over the network,
  // so no external service can break this and no request can fail.
  var SILENT = "data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYyLjEyLjEwMgAAAAAAAAAAAAAA/+M4wAAAAAAAAAAAAEluZm8AAAAPAAABGAAAT5gABQgKDRASFBcaHB4hJCYpKy4wMzY4Oj1AQkRHSkxPUVRWWVxeYGNmaGptcHJ1d3p8f4KEhomMjpCTlpibnaCipaiqrK+ytLa5vL7Bw8bIy87Q0tXY2tzf4uTn6ezu8fT2+Pv+AAAAAExhdmM2Mi4yOAAAAAAAAAAAAAAAACQCwAAAAAAAAE+YPQbmMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/+MYxAAAAANIAAAAAExBTUU0LjBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxDsAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxHYAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxLEAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV/+MYxMQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV";
  var MOVIE = "data:video/mp4;base64,AAAAIGZ0eXBpc29tAAACAGlzb21pc28yYXZjMW1wNDEAAAPsbW9vdgAAAGxtdmhkAAAAAAAAAAAAAAAAAAAD6AAAE4gAAQAAAQAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAxZ0cmFrAAAAXHRraGQAAAADAAAAAAAAAAAAAAABAAAAAAAAE4gAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAEAAAABAAAAAAAAkZWR0cwAAABxlbHN0AAAAAAAAAAEAABOIAAAAAAABAAAAAAKObWRpYQAAACBtZGhkAAAAAAAAAAAAAAAAAAAoAAAAyABVxAAAAAAALWhkbHIAAAAAAAAAAHZpZGUAAAAAAAAAAAAAAABWaWRlb0hhbmRsZXIAAAACOW1pbmYAAAAUdm1oZAAAAAEAAAAAAAAAAAAAACRkaW5mAAAAHGRyZWYAAAAAAAAAAQAAAAx1cmwgAAAAAQAAAflzdGJsAAAAuXN0c2QAAAAAAAAAAQAAAKlhdmMxAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAEAAQABIAAAASAAAAAAAAAABFUxhdmM2Mi4yOC4xMDIgbGlieDI2NAAAAAAAAAAAAAAAGP//AAAAL2F2Y0MBQsAe/+EAF2dCwB7ZBCbARAAAAwAEAAADAFA8WLkgAQAFaMuDyyAAAAAQcGFzcAAAAAEAAAABAAAAFGJ0cnQAAAAAAAAHKAAAAAAAAAAYc3R0cwAAAAAAAAABAAAAMgAABAAAAAAUc3RzcwAAAAAAAAABAAAAAQAAABxzdHNjAAAAAAAAAAEAAAABAAAAMgAAAAEAAADcc3RzegAAAAAAAAAAAAAAMgAAAo8AAAAKAAAACgAAAAoAAAAKAAAACgAAAAoAAAAKAAAACgAAAAoAAAAKAAAACgAAAAoAAAAKAAAACgAAAAoAAAAKAAAACgAAAAoAAAAKAAAACgAAAAoAAAAKAAAACgAAAAoAAAAKAAAACgAAAAoAAAAKAAAACgAAAAoAAAAKAAAACgAAAAoAAAAKAAAACgAAAAoAAAAKAAAACgAAAAoAAAAKAAAACgAAAAoAAAAKAAAACgAAAAoAAAAKAAAACgAAAAoAAAAKAAAAFHN0Y28AAAAAAAAAAQAABBwAAABidWR0YQAAAFptZXRhAAAAAAAAACFoZGxyAAAAAAAAAABtZGlyYXBwbAAAAAAAAAAAAAAAAC1pbHN0AAAAJal0b28AAAAdZGF0YQAAAAEAAAAATGF2ZjYyLjEyLjEwMgAAAAhmcmVlAAAEgW1kYXQAAAJxBgX//23cRem95tlIt5Ys2CDZI+7veDI2NCAtIGNvcmUgMTY1IHIzMjIyIGIzNTYwNWEgLSBILjI2NC9NUEVHLTQgQVZDIGNvZGVjIC0gQ29weWxlZnQgMjAwMy0yMDI1IC0gaHR0cDovL3d3dy52aWRlb2xhbi5vcmcveDI2NC5odG1sIC0gb3B0aW9uczogY2FiYWM9MCByZWY9MyBkZWJsb2NrPTE6MDowIGFuYWx5c2U9MHgxOjB4MTExIG1lPWhleCBzdWJtZT03IHBzeT0xIHBzeV9yZD0xLjAwOjAuMDAgbWl4ZWRfcmVmPTEgbWVfcmFuZ2U9MTYgY2hyb21hX21lPTEgdHJlbGxpcz0xIDh4OGRjdD0wIGNxbT0wIGRlYWR6b25lPTIxLDExIGZhc3RfcHNraXA9MSBjaHJvbWFfcXBfb2Zmc2V0PS0yIHRocmVhZHM9MiBsb29rYWhlYWRfdGhyZWFkcz0xIHNsaWNlZF90aHJlYWRzPTAgbnI9MCBkZWNpbWF0ZT0xIGludGVybGFjZWQ9MCBibHVyYXlfY29tcGF0PTAgY29uc3RyYWluZWRfaW50cmE9MCBiZnJhbWVzPTAgd2VpZ2h0cD0wIGtleWludD0yNTAga2V5aW50X21pbj0xMCBzY2VuZWN1dD00MCBpbnRyYV9yZWZyZXNoPTAgcmNfbG9va2FoZWFkPTQwIHJjPWNyZiBtYnRyZWU9MSBjcmY9MjMuMCBxY29tcD0wLjYwIHFwbWluPTAgcXBtYXg9NjkgcXBzdGVwPTQgaXBfcmF0aW89MS40MCBhcT0xOjEuMDAAgAAAABZliIQP8mKAAMPsnJyddddddddddddeAAAABkGaOB/hGAAAAAZBmlQH+EYAAAAGQZpgP8IwAAAABkGagD/CMAAAAAZBmqA/wjAAAAAGQZrAP8IwAAAABkGa4D/CMAAAAAZBmwA/wjAAAAAGQZsgP8IwAAAABkGbQD/CMAAAAAZBm2A/wjAAAAAGQZuAP8IwAAAABkGboD/CMAAAAAZBm8A/wjAAAAAGQZvgP8IwAAAABkGaAD/CMAAAAAZBmiA/wjAAAAAGQZpAP8IwAAAABkGaYD/CMAAAAAZBmoA/wjAAAAAGQZqgP8IwAAAABkGawD/CMAAAAAZBmuA/wjAAAAAGQZsAP8IwAAAABkGbID/CMAAAAAZBm0A/wjAAAAAGQZtgP8IwAAAABkGbgD/CMAAAAAZBm6A/wjAAAAAGQZvAP8IwAAAABkGb4D/CMAAAAAZBmgA/wjAAAAAGQZogP8IwAAAABkGaQD/CMAAAAAZBmmA/wjAAAAAGQZqAP8IwAAAABkGaoD/CMAAAAAZBmsA/wjAAAAAGQZrgP8IwAAAABkGbAD/CMAAAAAZBmyA/wjAAAAAGQZtAP8IwAAAABkGbYD/CMAAAAAZBm4A/wjAAAAAGQZugP8IwAAAABkGbwD/CMAAAAAZBm+A/wjAAAAAGQZoAO8IwAAAABkGaIDfCMA==";

  // Size and opacity of the parked video. Overridable with
  // ?keepawake=<px>,<opacity> on the dashboard URL, since an Echo Show offers
  // no developer tools to experiment with.
  var KA_SIZE = 18, KA_OPACITY = 0.04;
  try {
    var kp = /[?&]keepawake=([\d.]+)(?:,([\d.]+))?/.exec(location.search);
    if (kp) {
      KA_SIZE = Math.max(1, Math.min(400, parseFloat(kp[1]) || KA_SIZE));
      if (kp[2] != null) KA_OPACITY = Math.max(0, Math.min(1, parseFloat(kp[2])));
    }
  } catch (e) { /* ignore */ }

  // Fire OS models: AEO** = Echo Show (the 15 reports AEOHY), AFT* = Fire TV,
  // KF* = Fire tablets. Silk/ also matches when desktop mode strips the model.
  var IS_FIRE_OS =
    /\bSilk\/|\bKF[A-Z]{2,}|AmazonWebAppPlatform|\bAEO[A-Z]{2}|\bAFT[A-Z0-9]{1,}/i
      .test(navigator.userAgent || "");
  // ?keepawake=force runs the engine on any device, for testing.
  var FORCE = /[?&]keepawake=force/.test(location.search);

  var engine = window.__glassEnergyKeepAwake;

  if (!engine) {
    engine = window.__glassEnergyKeepAwake = {
      version: CARD_VERSION,
      audio: null,
      video: null,
      host: null,
      lock: null,
      armed: false,          // audio has been audible at least once
      gestured: false,       // a real user interaction has happened
      videoOk: false,        // video is decoding frames
      started: false,
      startedAt: 0,
      gestures: 0,
      recoveries: 0,
      lastFrame: 0,
      listeners: [],
      state: "wait",
      reason: "Startet…",
      note: "",
    };

    engine.notify = function (state, reason) {
      if (engine.state === state && engine.reason === reason) return;
      engine.state = state;
      engine.reason = reason;
      engine.listeners.forEach(function (fn) {
        try { fn(state, reason); } catch (e) { /* ignore */ }
      });
    };

    var playEl = function (el) {
      if (!el) return;
      var p = el.play();
      if (p && p.catch) p.catch(function (e) {
        engine.note = (e && e.name) || "play blocked";
      });
    };

    engine.play = function () { playEl(engine.video); playEl(engine.audio); };

    // Fire OS only treats *audible* playback as a real media session, so the
    // muted start used to satisfy autoplay rules is lifted once a gesture
    // allows it. Unmuting before that just gets the element blocked and left
    // paused, which is worse than staying quietly muted. The video stays muted
    // either way — muted video autoplays everywhere and still takes the lock.
    engine.unmute = function () {
      var a = engine.audio;
      if (!a || !a.muted || !engine.gestured) return;
      a.muted = false;
      playEl(a);
    };

    engine.requestLock = function () {
      if (engine.lock || !navigator.wakeLock || !window.isSecureContext) return;
      navigator.wakeLock.request("screen").then(function (l) {
        engine.lock = l;
        l.addEventListener("release", function () { engine.lock = null; });
      }).catch(function () { /* denied; the media path still works */ });
    };

    engine.start = function () {
      if (engine.started) return;
      engine.started = true;
      engine.startedAt = Date.now();

      // A rendered, on-screen host. Chromium hands out its video wake lock only
      // while the element is genuinely being painted and intersects the
      // viewport, so this must not be display:none, visibility:hidden, zero
      // sized or scrolled away. A small dark square pinned to the bottom-right
      // corner satisfies that while staying invisible against a dark
      // dashboard. Community reports have this working down to 1x1 px, but a
      // slightly larger box is safer against Chromium's minimum-visible-area
      // heuristics.
      var host = document.createElement("div");
      host.id = "glass-energy-keep-awake-host";
      host.style.cssText = [
        "position:fixed", "right:0", "bottom:0",
        "width:" + KA_SIZE + "px", "height:" + KA_SIZE + "px",
        "opacity:" + KA_OPACITY, "pointer-events:none",
        "z-index:0", "overflow:hidden", "background:#000",
      ].join(";");
      engine.host = host;

      var v = document.createElement("video");
      v.src = MOVIE;
      v.loop = true;
      v.muted = true;               // muted video autoplays without a gesture
      v.defaultMuted = true;
      v.autoplay = true;
      v.controls = false;
      v.disablePictureInPicture = true;
      v.setAttribute("playsinline", "");
      v.setAttribute("webkit-playsinline", "");
      v.setAttribute("muted", "");
      v.setAttribute("autoplay", "");
      v.style.cssText = "width:" + KA_SIZE + "px;height:" + KA_SIZE +
                        "px;display:block;object-fit:cover";
      engine.video = v;
      host.appendChild(v);

      var a = document.createElement("audio");
      a.src = SILENT;
      a.loop = true;
      a.preload = "auto";
      a.controls = false;
      a.muted = true;
      a.setAttribute("playsinline", "");
      engine.audio = a;
      host.appendChild(a);

      document.body.appendChild(host);

      // A pause means something took focus (Alexa timer, announcement, a call).
      // Answer immediately and keep re-checking; the original iframe version
      // stopped watching after the first successful start, so one interruption
      // killed it permanently.
      [v, a].forEach(function (el) {
        el.addEventListener("pause", function () {
          engine.recoveries++;
          setTimeout(function () { playEl(el); }, 300);
        });
        el.addEventListener("ended", function () { playEl(el); });
        el.addEventListener("stalled", function () { playEl(el); });
        el.addEventListener("error", function () {
          el.src = el === v ? MOVIE : SILENT;
          el.load();
          playEl(el);
        });
      });

      // Counting decoded frames is the only trustworthy signal that the video
      // is really running — currentTime alone can advance on a stalled element.
      var seen = 0;
      var frameTick = function () {
        seen++;
        engine.lastFrame = Date.now();
        if (seen > 2) engine.videoOk = true;
        if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(frameTick);
      };
      if (v.requestVideoFrameCallback) {
        v.requestVideoFrameCallback(frameTick);
      } else {
        v.addEventListener("timeupdate", function () {
          engine.lastFrame = Date.now();
          engine.videoOk = !v.paused;
        });
      }

      var gesture = function () {
        engine.gestures++;
        engine.gestured = true;
        engine.unmute();
        engine.play();
        engine.requestLock();
      };
      ["pointerdown", "touchstart", "click", "keydown"].forEach(function (ev) {
        document.addEventListener(ev, gesture, { capture: true, passive: true });
      });

      var wake = function () { engine.play(); engine.requestLock(); };
      document.addEventListener("visibilitychange", function () {
        if (!document.hidden) wake();
      });
      window.addEventListener("focus", wake);
      window.addEventListener("pageshow", wake);

      engine.tick = function () {
        var vOn = v && !v.paused && !v.ended;
        var aOn = a && !a.paused && !a.ended;
        var fresh = Date.now() - engine.lastFrame < 4000;

        if (vOn && fresh) {
          engine.videoOk = true;
          engine.armed = engine.armed || !a.muted;
          engine.notify("on", a.muted ? "Bildschirm bleibt an (Video)"
                                      : "Bildschirm bleibt an");
        } else if (vOn || aOn) {
          engine.play();
          engine.unmute();
          engine.notify("wait", "Startet…");
        } else {
          engine.play();
          engine.notify(engine.started && (engine.armed || engine.videoOk) ? "off" : "wait",
            engine.armed || engine.videoOk
              ? "Unterbrochen – tippe irgendwo"
              : "Tippe irgendwo zum Aktivieren");
        }
        if (!engine.lock) engine.requestLock();
      };

      engine.play();
      engine.requestLock();
      engine.tick();
      setInterval(engine.tick, 2000);
    };
  }

  function keepAwake(mode) {
    if (!mode || mode === "off") return;
    if (mode === "always" || IS_FIRE_OS || FORCE) engine.start();
  }

  // ----------------------------------------------------------------- editor
  const loadHaForm = async () => {
    if (customElements.get("ha-form") && customElements.get("ha-entity-picker")) return;
    const btn = customElements.get("hui-button-card");
    if (btn && btn.getConfigElement) { try { await btn.getConfigElement(); } catch (e) { /* ignore */ } }
    const ent = customElements.get("hui-entities-card");
    if (ent && ent.getConfigElement) { try { await ent.getConfigElement(); } catch (e) { /* ignore */ } }
    if (!customElements.get("ha-form") && window.loadCardHelpers) { try { await window.loadCardHelpers(); } catch (e) { /* ignore */ } }
  };

  const SEL = {
    text: { text: {} },
    icon: { icon: {} },
    color: { text: {} },
    bool: { boolean: {} },
    num: (min, max, step) => ({ number: { mode: "box", min, max, step: step || 1 } }),
    power: { entity: { domain: ["sensor", "input_number", "number"] } },
    anyEntity: { entity: {} },
    // native HA upload widget; stores /api/image/serve/<id>/original
    image: { image: {} },
  };

  const SCHEMA = {
    general: [
      { name: "title", label: "Titel", selector: SEL.text },
      { type: "grid", column_min_width: "220px", schema: [
        { name: "mode", label: "Layout", selector: { select: { mode: "dropdown", options: [
          { value: "auto", label: "Automatisch (empfohlen)" },
          { value: "wide", label: "Immer breit (Desktop)" },
          { value: "mid", label: "Immer mittel (Tablet)" },
          { value: "narrow", label: "Immer gestapelt (Handy)" },
        ] } } },
        { name: "wide_min", label: "Breit ab … px", selector: SEL.num(600, 2400, 10) },
        { name: "mid_min", label: "Mittel ab … px", selector: SEL.num(360, 1600, 10) },
        { name: "fit_height", label: "Höhe anpassen", selector: { select: { mode: "dropdown", options: [
          { value: "auto", label: "In Vollbild-Sichten (empfohlen)" },
          { value: "always", label: "Immer an Fensterhöhe anpassen" },
          { value: "never", label: "Nie (natürliche Höhe)" },
        ] } } },
        { name: "bottom_gap", label: "Abstand nach unten (px)", selector: SEL.num(0, 200, 2) },
        { name: "climate", label: "Klima-Position", selector: { select: { mode: "dropdown", options: [
          { value: "right", label: "Rechts unter dem E-Auto (Standard)" },
          { value: "left", label: "Links über dem Netz" },
        ] } } },
        { name: "consumers", label: "Verbraucher-Anordnung", selector: { select: { mode: "dropdown", options: [
          { value: "bottom", label: "Unten in Reihen (Standard)" },
          { value: "group", label: "Rechts als Gruppe" },
          { value: "auto", label: "Rechte Spalte zuerst, Rest unten" },
        ] } } },
        { name: "text_scale", label: "Schriftgröße (%)", selector: SEL.num(70, 160, 5) },
      ] },
      { name: "keep_awake", label: "Bildschirm wachhalten", selector: { select: { mode: "dropdown", options: [
        { value: "off", label: "Aus" },
        { value: "fire_os", label: "Nur Echo Show / Fire-Tablets (empfohlen)" },
        { value: "always", label: "Auf allen Geräten" },
      ] } } },
    ],
    theme: [
      { name: "style", label: "Stil", selector: { select: { mode: "dropdown", options: [
        { value: "glas", label: "Glas (Standard)" },
        { value: "app", label: "App · Foto-Szene mit Wetter (Beta)" },
      ] } } },
      { name: "mode", label: "Design", selector: { select: { mode: "dropdown", options: [
        { value: "dunkel", label: "Dunkel" },
        { value: "hell", label: "Hell" },
      ] } } },
      { name: "preset", label: "Farbschema", selector: { select: { mode: "dropdown", options: [
        { value: "blau", label: "Dunkel · Blau (Standard)" },
        { value: "dunkel", label: "Dunkel · Nachtblau" },
        { value: "mitternacht", label: "Dunkel · Mitternacht" },
        { value: "petrol", label: "Dunkel · Petrol" },
        { value: "violett", label: "Dunkel · Violett" },
        { value: "grafit", label: "Dunkel · Grafit" },
        { value: "hell", label: "Hell · Fluent" },
        { value: "hell-blau", label: "Hell · Blau" },
        { value: "hell-violett", label: "Hell · Violett" },
      ] } } },
      { name: "wires", label: "Leitungen", selector: { select: { mode: "dropdown", options: [
        { value: "puls", label: "Lichtimpuls (empfohlen)" },
        { value: "strich", label: "Laufende Striche (wie bisher)" },
        { value: "ruhig", label: "Ruhig – ohne Bewegung" },
      ] } } },
      { type: "grid", column_min_width: "220px", schema: [
        { name: "center", label: "Farbe innen", selector: SEL.text },
        { name: "edge", label: "Farbe außen", selector: SEL.text },
        { name: "spread", label: "Ausdehnung innen (%)", selector: SEL.num(20, 140, 1) },
        { name: "tile", label: "Deckkraft der Kacheln (%)", selector: SEL.num(0, 90, 0.5) },
      ] },
    ],
    header: [
      { type: "grid", column_min_width: "240px", schema: [
        { name: "real_import", label: "Realer Bezug (Zähler)", selector: SEL.power },
        { name: "real_export", label: "Reale Einspeisung (Zähler)", selector: SEL.power },
        { name: "temp", label: "Außentemperatur", selector: SEL.power },
        { name: "humidity", label: "Luftfeuchtigkeit", selector: SEL.power },
        { name: "uv", label: "UV-Index", selector: SEL.power },
        { name: "weather", label: "Wetter", selector: { entity: { domain: "weather" } } },
      ] },
    ],
    grid: [
      { name: "entity", label: "Netzleistung", selector: SEL.power },
      { type: "grid", column_min_width: "220px", schema: [
        { name: "name", label: "Name", selector: SEL.text },
        { name: "icon", label: "Symbol", selector: SEL.icon },
        { name: "import_today", label: "Bezug heute", selector: SEL.power },
        { name: "export_today", label: "Einspeisung heute", selector: SEL.power },
      ] },
      { name: "invert", label: "Vorzeichen umkehren (positiv = Bezug)", selector: SEL.bool },
    ],
    home: [
      { name: "entity", label: "Hausverbrauch", selector: SEL.power },
      { type: "grid", column_min_width: "220px", schema: [
        { name: "icon", label: "Symbol", selector: SEL.icon },
      ] },
    ],
    solarItem: [
      { name: "entity", label: "Leistungssensor", selector: SEL.power },
      { name: "building", label: "Gebäude (App-Stil)", selector: { select: { mode: "dropdown", options: [
        { value: "house", label: "Wohnhaus" },
        { value: "balcony", label: "Balkon" },
        { value: "garage", label: "Garage" },
        { value: "shed", label: "Gartenhaus" },
      ] } } },
      { name: "energy_today", label: "Ertrag heute (Tageszähler)", selector: { entity: { domain: "sensor" } } },
      { name: "energy_today_unit", label: "Einheit, falls der Sensor noch keine meldet", selector: { select: { options: ["kWh", "Wh", "MWh"], mode: "dropdown" } } },
      { type: "grid", column_min_width: "220px", schema: [
        { name: "name", label: "Name", selector: SEL.text },
        { name: "icon", label: "Symbol", selector: SEL.icon },
      ] },
    ],
    pv: [
      { name: "energy_today", label: "Gesamtertrag heute (gemessen)", selector: { entity: { domain: "sensor", device_class: "energy" } } },
      { name: "forecast_today", label: "PV-Vorhersage heute", selector: { entity: { domain: "sensor", device_class: "energy" } } },
      { name: "forecast_remaining", label: "PV-Vorhersage Resttag", selector: { entity: { domain: "sensor", device_class: "energy" } } },
      { name: "forecast_tomorrow", label: "PV-Vorhersage morgen", selector: { entity: { domain: "sensor", device_class: "energy" } } },
    ],
    batteryItem: [
      { type: "grid", column_min_width: "220px", schema: [
        { name: "soc", label: "Ladestand (%)", selector: SEL.power },
        { name: "power", label: "Leistung (W)", selector: SEL.power },
        { name: "name", label: "Name", selector: SEL.text },
        { name: "icon", label: "Symbol", selector: SEL.icon },
      ] },
      { name: "invert", label: "Vorzeichen umkehren (negativ = lädt)", selector: SEL.bool },
    ],
    vehicleItem: [
      { type: "grid", column_min_width: "220px", schema: [
        { name: "soc", label: "Ladestand (%)", selector: SEL.power },
        { name: "power", label: "Ladeleistung (W)", selector: SEL.power },
        { name: "name", label: "Name", selector: SEL.text },
        { name: "icon", label: "Symbol", selector: SEL.icon },
      ] },
      { name: "plug", label: "Stecker / Verbindung (optional)", selector: SEL.anyEntity },
      { type: "grid", column_min_width: "220px", schema: [
        { name: "range", label: "Reichweite in km (optional)", selector: SEL.power },
        { name: "time_to_full", label: "Restzeit bis voll in Minuten (optional)", selector: SEL.power },
        { name: "target_soc", label: "Ziel-Ladestand (optional)", selector: SEL.anyEntity },
        { name: "threshold", label: "Lädt ab … W (Standard 50)", selector: SEL.num(0, 5000, 1) },
      ] },
      { type: "grid", column_min_width: "220px", schema: [
        { name: "invert", label: "Vorzeichen umkehren (Ladeleistung negativ)", selector: SEL.bool },
        { name: "image_fit", label: "Eigenes Foto", selector: { select: { mode: "dropdown", options: [
          { value: "cover", label: "Fläche füllen" }, { value: "contain", label: "Ganz zeigen" }] } } },
      ] },
    ],
    climateItem: [
      { name: "entity", label: "Leistungssensor", selector: SEL.power },
      { type: "grid", column_min_width: "220px", schema: [
        { name: "name", label: "Name", selector: SEL.text },
        { name: "icon", label: "Symbol", selector: SEL.icon },
        { name: "state_entity", label: "Status-Entität (optional)", selector: SEL.anyEntity },
        { name: "threshold", label: "Standby bis … W ausblenden (Standard 5)", selector: SEL.num(0, 5000, 0.5) },
      ] },
    ],
    _metric: (n) => ({
      title: "Kennzahl " + n, name: "metric_" + n, type: "expandable", schema: [
        { type: "grid", column_min_width: "200px", schema: [
          { name: "entity", label: "Entität", selector: SEL.power },
          { name: "label", label: "Beschriftung", selector: SEL.text },
          { name: "unit", label: "Einheit", selector: { select: { mode: "dropdown", options: ["W", "kWh", "°C", "%"] } } },
        ] },
      ],
    }),
    consumerItem: [
      { name: "entity", label: "Leistungssensor", selector: SEL.power },
      { type: "grid", column_min_width: "220px", schema: [
        { name: "name", label: "Anzeigename", selector: SEL.text },
        { name: "icon", label: "Symbol", selector: SEL.icon },
        { name: "color", label: "Farbe (z. B. #4dd0e1)", selector: SEL.text },
        { name: "unit", label: "Einheit", selector: { select: { mode: "dropdown", options: ["W", "kWh", "°C", "%"] } } },
        { name: "threshold", label: "Standby bis … W ausblenden (Standard 5)", selector: SEL.num(0, 5000, 0.5) },
      ] },
      { type: "grid", column_min_width: "220px", schema: [
        { name: "hidden", label: "Ausblenden", selector: SEL.bool },
        { name: "always_show", label: "Immer anzeigen", selector: SEL.bool },
      ] },
      { title: "Zweite Zeile (z. B. Tagesverbrauch)", name: "secondary",
        type: "expandable", icon: "mdi:text-short", schema: [
        { name: "entity", label: "Entität für die zweite Zeile", selector: SEL.anyEntity },
        { type: "grid", column_min_width: "200px", schema: [
          { name: "label", label: "Beschriftung (z. B. Heute)", selector: SEL.text },
          { name: "unit", label: "Einheit", selector: { select: { mode: "dropdown", options: ["W", "kWh", "°C", "%"] } } },
        ] },
      ] },
    ],
  };

  SCHEMA.climateItem = SCHEMA.climateItem.concat([SCHEMA._metric(1), SCHEMA._metric(2)]);
  SCHEMA.batteryItem = SCHEMA.batteryItem.concat([SCHEMA._metric(1), SCHEMA._metric(2)]);
  SCHEMA._vehicleValue = (n) => ({
    title: "Zusatzwert " + n, name: "metric_" + n, type: "expandable", schema: [
      { type: "grid", column_min_width: "200px", schema: [
        { name: "entity", label: "Entität", selector: SEL.anyEntity },
        { name: "icon", label: "Symbol (optional)", selector: SEL.icon },
        { name: "unit", label: "Einheit (optional, sonst vom Sensor)", selector: SEL.text },
      ] },
    ],
  });
  const VEHICLE_VALUES = 6;
  SCHEMA.vehicleItem = SCHEMA.vehicleItem.concat(
    Array.from({ length: VEHICLE_VALUES }, (_, i) => SCHEMA._vehicleValue(i + 1)));

  // Metrics are stored as an array but edited as fixed slots
  // (climate: two labelled figures, vehicles: the icon row).
  const METRIC_SLOTS = { climate: 2, vehicles: VEHICLE_VALUES, batteries: 2 };
  const metricsToForm = (x, n) => {
    const o = { ...x };
    (x.metrics || []).slice(0, n).forEach((m, i) => { o["metric_" + (i + 1)] = { ...m }; });
    delete o.metrics;
    return o;
  };
  const metricsFromForm = (o, n) => {
    const x = { ...o };
    const ms = [];
    for (let i = 1; i <= n; i++) {
      const m = x["metric_" + i];
      delete x["metric_" + i];
      if (m && m.entity) ms.push(m);
    }
    if (ms.length) x.metrics = ms; else delete x.metrics;
    return x;
  };

  // Every section supports an uploaded picture instead of an mdi icon.
  const PAGES = [
    { id: "solar",     title: "PV-Quellen",  icon: "mdi:solar-power",           list: true, item: "solarItem",    label: (x, h) => x.name || fname(h, x.entity) },
    { id: "pv",        title: "PV-Ertrag & Vorhersage", icon: "mdi:weather-partly-cloudy", schema: "pv" },
    { id: "batteries", title: "Speicher",    icon: "mdi:battery-high",          list: true, item: "batteryItem",  label: (x, h) => x.name || fname(h, x.soc || x.power) },
    { id: "grid",      title: "Netz",        icon: "mdi:transmission-tower",    schema: "grid" },
    { id: "home",      title: "Haus",        icon: "mdi:home-lightning-bolt",   schema: "home" },
    { id: "vehicles",  title: "E-Auto",      icon: "mdi:car-electric",          list: true, item: "vehicleItem",  label: (x, h) => x.name || fname(h, x.soc || x.power) },
    { id: "climate",   title: "Klima",       icon: "mdi:snowflake-thermometer", list: true, item: "climateItem",  label: (x, h) => x.name || fname(h, x.entity), metrics: true },
    { id: "consumers", title: "Verbraucher", icon: "mdi:power-plug",            list: true, item: "consumerItem", label: (x, h) => x.name || fname(h, x.entity) },
    { id: "header",    title: "Kopfzeile",   icon: "mdi:card-text-outline",     schema: "header" },
    { id: "theme",     title: "Farben",      icon: "mdi:palette",               schema: "theme" },
  ];

  const fname = (hass, id) => hass?.states?.[id]?.attributes?.friendly_name || id || T("(ohne Entität)");


  // ha-form takes its labels from the schema, so the schema is translated as a whole.
  const localizeSchema = (schema) => schema.map((s) => {
    const o = { ...s };
    if (o.label) o.label = T(o.label);
    if (o.title) o.title = T(o.title);
    if (o.schema) o.schema = localizeSchema(o.schema);
    const sel = o.selector && o.selector.select;
    if (sel && Array.isArray(sel.options)) {
      o.selector = { ...o.selector, select: { ...sel, options: sel.options.map((x) =>
        (x && typeof x === "object" ? { ...x, label: T(x.label) } : x)) } };
    }
    return o;
  });

  // Bundled artwork offered per section; `fallback` is what the card shows when nothing is set.
  const IMAGE_OPTS = {
    solar: { choices: ["solar-roof", "solar-balcony", "solar-garage", "solar-ground"], fallback: "builtin:solar-roof" },
    batteries: { choices: ["battery", "battery-stack"], fallback: "builtin:battery" },
    grid: { choices: ["grid"], fallback: "builtin:grid" },
    home: { choices: ["home"], fallback: "builtin:home" },
    consumers: { choices: ["washer", "dryer", "dishwasher", "freezer", "fridge", "oven", "airfryer", "coffee", "pump"] },
    climate: {},
    vehicles: { fallback: "builtin:ev" },
  };

  const MAX_UPLOAD = 4 * 1024 * 1024;   // 4 MB

  /** Upload a file through HA's image integration; returns the servable URL. */
  /**
   * Strip a flat backdrop out of an image before it is uploaded.
   *
   * Plenty of files advertised as "transparent PNG" are actually flattened onto
   * white, and on this card's dark background that shows up as a pale rectangle
   * around the device. Rather than asking for a better source every time, the
   * backdrop is removed here, once, for anything that gets uploaded.
   *
   * A flood fill from the border is used instead of "make every light pixel
   * transparent", because the latter also eats the white parts of a white
   * appliance. Only backdrop connected to the edge is cleared. Pixels that are
   * light but colourless are also cleared when they touch the backdrop, which
   * removes the soft drop shadow such photos usually carry.
   *
   * Returns a Blob, or null when the image already has real transparency or no
   * uniform backdrop was found — in which case the original is uploaded as-is.
   */
  async function stripBackdrop(file) {
    const url = URL.createObjectURL(file);
    try {
      const img = await new Promise((res, rej) => {
        const i = new Image();
        i.onload = () => res(i);
        i.onerror = rej;
        i.src = url;
      });
      const w = img.naturalWidth, h = img.naturalHeight;
      if (!w || !h || w * h > 16e6) return null;

      const cv = document.createElement("canvas");
      cv.width = w; cv.height = h;
      const g = cv.getContext("2d", { willReadFrequently: true });
      g.drawImage(img, 0, 0);
      const im = g.getImageData(0, 0, w, h);
      const p = im.data;

      // Already properly cut out? Leave it alone.
      let clear = 0;
      for (let i = 3; i < p.length; i += 4) if (p[i] < 8) clear++;
      if (clear > w * h * 0.02) return null;

      const at = (x, y) => (y * w + x) * 4;
      const light = (i) => p[i] >= 232 && p[i + 1] >= 232 && p[i + 2] >= 232;
      // Colourless and not dark: a drop shadow rather than part of the device.
      const shade = (i) => {
        const mx = Math.max(p[i], p[i + 1], p[i + 2]);
        const mn = Math.min(p[i], p[i + 1], p[i + 2]);
        return mx - mn <= 4 && mx >= 120;
      };

      const seen = new Uint8Array(w * h);
      const stack = [];
      const push = (x, y) => {
        const n = y * w + x;
        if (!seen[n] && light(at(x, y))) { seen[n] = 1; stack.push(n); }
      };
      for (let x = 0; x < w; x++) { push(x, 0); push(x, h - 1); }
      for (let y = 0; y < h; y++) { push(0, y); push(w - 1, y); }
      if (!stack.length) return null;                 // no uniform border

      const grow = (test) => {
        while (stack.length) {
          const n = stack.pop();
          const x = n % w, y = (n / w) | 0;
          if (x > 0 && !seen[n - 1] && test(at(x - 1, y))) { seen[n - 1] = 1; stack.push(n - 1); }
          if (x < w - 1 && !seen[n + 1] && test(at(x + 1, y))) { seen[n + 1] = 1; stack.push(n + 1); }
          if (y > 0 && !seen[n - w] && test(at(x, y - 1))) { seen[n - w] = 1; stack.push(n - w); }
          if (y < h - 1 && !seen[n + w] && test(at(x, y + 1))) { seen[n + w] = 1; stack.push(n + w); }
        }
      };
      grow(light);
      const plain = seen.slice();
      let hitPlain = 0;
      for (let n = 0; n < plain.length; n++) if (plain[n]) hitPlain++;

      // Second pass over the shadow, seeded from the backdrop just found.
      for (let n = 0; n < seen.length; n++) if (seen[n]) stack.push(n);
      grow(shade);

      let hit = 0;
      for (let n = 0; n < seen.length; n++) if (seen[n]) hit++;
      // Silver or grey devices are colourless too, so the shadow pass can eat
      // the subject itself. If it grew far beyond the plain backdrop, drop it.
      if (hit > w * h * 0.9 || hit > hitPlain * 1.35) {
        seen.set(plain);
        hit = hitPlain;
      }
      // Too little means there was no backdrop; nearly everything means the
      // picture is mostly background and cutting it would destroy it.
      if (hit < w * h * 0.04 || hit > w * h * 0.97) return null;

      for (let n = 0; n < seen.length; n++) if (seen[n]) p[n * 4 + 3] = 0;

      // Feather the boundary: a hard edge shimmers once the image is scaled
      // down into a tile.
      const a0 = new Uint8Array(w * h);
      for (let n = 0; n < a0.length; n++) a0[n] = p[n * 4 + 3];
      for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
          const n = y * w + x;
          if (!a0[n]) continue;
          const around = a0[n - 1] + a0[n + 1] + a0[n - w] + a0[n + w];
          if (around < 4 * 255) p[n * 4 + 3] = Math.round((a0[n] + around / 4) / 2);
        }
      }
      g.putImageData(im, 0, 0);
      return await new Promise((res) => cv.toBlob(res, "image/png"));
    } catch (e) {
      return null;                                    // never block the upload
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  async function uploadImage(hass, file) {
    if (!file.type.startsWith("image/")) throw new Error(T("Das ist keine Bilddatei."));
    if (file.size > MAX_UPLOAD) throw new Error(T("Bild ist größer als 4 MB."));
    let body = file, name = file.name;
    if (file.type !== "image/svg+xml") {
      const cut = await stripBackdrop(file);
      if (cut) {
        body = cut;
        name = name.replace(/\.[^.]+$/, "") + ".png";
      }
    }
    const fd = new FormData();
    fd.append("file", body, name);
    const res = await hass.fetchWithAuth("/api/image/upload", { method: "POST", body: fd });
    if (!res.ok) throw new Error(`${T("Upload fehlgeschlagen")} (HTTP ${res.status})`);
    const data = await res.json();
    return `/api/image/serve/${data.id}/original`;
  }

  const EDITOR_CSS = `
    :host { display:block; }
    .col { display:flex; flex-direction:column; gap:12px; }
    .row {
      display:flex; align-items:center; gap:8px; padding:8px 10px;
      border:1px solid var(--divider-color, rgba(127,127,127,.3));
      border-radius:10px; background:var(--card-background-color, transparent);
      cursor:pointer;
    }
    .row:hover { background:var(--secondary-background-color, rgba(127,127,127,.08)); }
    .row .txt { flex:1; min-width:0; }
    .row .txt .h { font-size:15px; font-weight:500; }
    .row .txt .s { font-size:12px; opacity:.7; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .row ha-icon { color:var(--secondary-text-color); flex:0 0 auto; }
    .row .chev { opacity:.55; }
    .item { display:flex; align-items:center; gap:4px; }
    .item .txt { cursor:pointer; }
    .item.off .txt .h { opacity:.45; text-decoration:line-through; }
    .btns { display:flex; align-items:center; gap:2px; flex:0 0 auto; }
    .btns ha-icon-button { --mdc-icon-button-size:34px; --mdc-icon-size:19px; }
    .head { display:flex; align-items:center; gap:8px; margin-bottom:4px; }
    .head .title { font-size:17px; font-weight:500; flex:1; }
    .hint { font-size:12px; opacity:.7; padding:0 2px; }
    .add { margin-top:2px; }
    .empty { padding:14px 10px; text-align:center; opacity:.65; font-size:13px;
             border:1px dashed var(--divider-color, rgba(127,127,127,.35)); border-radius:10px; }
    .sec { font-size:12px; font-weight:500; text-transform:uppercase; letter-spacing:.06em;
           opacity:.65; margin:6px 2px -4px; }
    ha-icon-button.back { --mdc-icon-button-size:38px; }
    .pic {
      display:flex; flex-direction:column; gap:10px; padding:10px;
      border:1px dashed var(--divider-color, rgba(127,127,127,.4));
      border-radius:10px; transition:border-color .15s, background .15s;
    }
    .pic.drag { border-color:var(--primary-color); background:rgba(127,127,127,.08); }
    .pic .thumb {
      width:56px; height:56px; flex:0 0 auto; border-radius:9px; overflow:hidden;
      display:grid; place-items:center;
      background:var(--secondary-background-color, rgba(127,127,127,.12));
    }
    .pic .thumb img { width:100%; height:100%; object-fit:contain; }
    .pic .thumb ha-icon { --mdc-icon-size:26px; color:var(--secondary-text-color); }
    .pic .body { flex:1; min-width:0; }
    .pic .body .h { font-size:14px; font-weight:500; }
    .pic .body .s { font-size:12px; opacity:.7; margin-top:2px; }
    .pic .body .s.err { color:var(--error-color, #db4437); opacity:1; }
    .pic .acts { display:flex; gap:6px; margin-top:7px; flex-wrap:wrap; }
    .pic mwc-button, .pic ha-button { --mdc-typography-button-font-size:13px; }
    .pic input[type=file] { display:none; }
    .pic .main { display:flex; align-items:center; gap:12px; }
    .pic .gal { display:flex; flex-wrap:wrap; gap:6px; }
    .pic .gal button {
      width:48px; height:48px; padding:4px; border-radius:9px; cursor:pointer;
      display:grid; place-items:center;
      border:2px solid transparent; background:var(--secondary-background-color, rgba(127,127,127,.12));
    }
    .pic .gal button:hover { border-color:var(--divider-color, rgba(127,127,127,.4)); }
    .pic .gal button.sel { border-color:var(--primary-color); }
    .pic .gal img { width:100%; height:100%; object-fit:contain; }
    .pic .gal ha-icon { --mdc-icon-size:22px; color:var(--secondary-text-color); }`;

  class GlassEnergyFlowCardEditor extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
      this._page = null;   // null = overview
      this._index = -1;    // -1 = list, >=0 = item detail
      this._ready = false;
    }

    setConfig(config) {
      this._config = normalize(config);
      // keyed render: refresh the existing form in place so typing keeps focus
      this._render();
    }
    set hass(hass) {
      const first = !this._hass;
      const langChanged = setLang(hass);
      this._hass = hass;
      // entity names only resolve once hass is present, so redraw once
      if (first || langChanged) this._render(true); else this._propagate();
    }
    get hass() { return this._hass; }

    connectedCallback() {
      this._render(true);
      loadHaForm().then(() => { this._ready = true; this._render(true); });
    }

    _fire(cfg) {
      this._config = cfg;
      this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: cfg }, bubbles: true, composed: true }));
    }
    _patch(mut) {
      const c = JSON.parse(JSON.stringify(this._config));
      mut(c);
      this._fire(c);
    }

    _propagate() {
      if (!this.shadowRoot) return;
      this.shadowRoot.querySelectorAll("ha-form, ha-entity-picker").forEach((el) => { el.hass = this._hass; });
    }

    _nav(page, index) { this._page = page; this._index = index === undefined ? -1 : index; this._render(true); }

    // ------------------------------------------------------------- rendering
    _render(force) {
      // setConfig, connectedCallback and the hass setter can fire in any order,
      // so bail out until there is something to draw.
      if (!this.shadowRoot || !this._config) return;
      const key = `${this._page}|${this._index}|${this._ready}|${this._hass ? 1 : 0}`;
      if (!force && key === this._domKey) { this._sync(); return; }
      this._domKey = key;
      this.shadowRoot.innerHTML = `<style>${EDITOR_CSS}</style><div class="col" id="root"></div>`;
      const root = this.shadowRoot.getElementById("root");
      try {
        if (!this._page) this._renderOverview(root);
        else this._renderPage(root);
      } catch (err) {
        console.error("[glass-energy-flow-card] editor render failed", err);
        root.innerHTML = `<div class="empty">${T("Editor konnte nicht geladen werden")}: ${esc(err.message || err)}</div>`;
      }
      this._propagate();
    }

    _sync() {
      this.shadowRoot.querySelectorAll("ha-form").forEach((f) => {
        if (f._dataFn) f.data = f._dataFn();
      });
    }

    _form(schema, dataFn, onChange) {
      const f = document.createElement("ha-form");
      f._dataFn = typeof dataFn === "function" ? dataFn : () => dataFn;
      f.hass = this._hass;
      f.schema = localizeSchema(schema);
      f.data = f._dataFn();
      f.computeLabel = (s) => s.label || s.title || s.name;
      f.addEventListener("value-changed", (ev) => { ev.stopPropagation(); onChange(ev.detail.value); });
      return f;
    }

    _iconBtn(path, title, fn, disabled) {
      const b = document.createElement("ha-icon-button");
      b.title = title;
      if (disabled) b.disabled = true;
      const i = document.createElement("ha-icon");
      i.icon = path;
      b.appendChild(i);
      b.addEventListener("click", (ev) => { ev.stopPropagation(); fn(); });
      return b;
    }

    /**
     * Picture field: bundled artwork to pick from, plus upload with
     * drag-and-drop. Uploads go to HA's image integration, so no manual file
     * copying or URLs are needed. `opts.choices` lists the bundled artwork for
     * this section, `opts.fallback` is what the card shows when nothing is set,
     * and `opts.light` marks the optional light-theme picture.
     */
    _imageField(getUrl, setUrl, fallbackIcon, opts = {}) {
      const choices = opts.choices || [];
      const box = document.createElement("div");
      box.className = "pic";
      const file = document.createElement("input");
      file.type = "file";
      file.accept = "image/png,image/jpeg,image/webp,image/svg+xml,image/gif";
      const el = (tag, cls, text) => {
        const n = document.createElement(tag);
        if (cls) n.className = cls;
        if (text != null) n.textContent = text;
        return n;
      };

      const draw = (msg, isErr) => {
        const url = getUrl();
        const builtin = url && String(url).startsWith("builtin:") ? String(url).slice(8) : null;
        const custom = url && url !== "none" && !builtin;
        const shown = url ? resolveImage(url) : (opts.fallback ? resolveImage(opts.fallback) : null);
        box.innerHTML = "";

        const thumb = el("div", "thumb");
        if (shown) {
          const img = document.createElement("img");
          img.src = shown;
          thumb.appendChild(img);
        } else {
          const ic = document.createElement("ha-icon");
          ic.icon = fallbackIcon || "mdi:image-outline";
          thumb.appendChild(ic);
        }
        const head = url === "none" ? T("Nur Symbol")
          : builtin ? `${T("Mitgelieferte Grafik")}: ${builtin}`
          : custom ? T("Eigenes Bild")
          : opts.light ? T("Automatisch passend zum Bild oben")
          : opts.fallback ? T("Standard-Grafik")
          : T("Kein Bild — Symbol wird verwendet");
        const body = el("div", "body");
        body.append(el("div", "h", head),
          el("div", "s" + (isErr ? " err" : ""), msg || T(custom ? "Ersetzt das Symbol auf der Karte."
            : "Datei hierher ziehen oder auswählen (max. 4 MB).")));
        const acts = el("div", "acts");
        const pick = el("ha-button", null, T(custom ? "Ersetzen" : "Eigenes Bild hochladen"));
        pick.addEventListener("click", () => file.click());
        acts.appendChild(pick);
        if (url) {
          // Only the reference is dropped: other cards may still use the HA image.
          const reset = el("ha-button", null, T("Zurücksetzen"));
          reset.addEventListener("click", () => { setUrl(undefined); draw(); });
          acts.appendChild(reset);
        }
        body.appendChild(acts);
        const main = el("div", "main");
        main.append(thumb, body);
        box.appendChild(main);

        if (choices.length && !opts.light) {
          const gal = el("div", "gal");
          const option = (value, child, title, selected) => {
            const b = el("button", selected ? "sel" : "");
            b.type = "button";
            b.title = title;
            b.appendChild(child);
            b.addEventListener("click", () => { setUrl(value); draw(); });
            gal.appendChild(b);
          };
          choices.forEach((name) => {
            const img = document.createElement("img");
            img.src = resolveImage("builtin:" + name);
            const value = "builtin:" + name;
            option(value, img, name, url === value || (!url && opts.fallback === value));
          });
          const ic = document.createElement("ha-icon");
          ic.icon = fallbackIcon || "mdi:image-outline";
          // Without a default artwork the icon already is the default, so no value is stored.
          option(opts.fallback ? "none" : undefined, ic, T("Nur Symbol"),
            url === "none" || (!url && !opts.fallback));
          box.appendChild(gal);
        }
        box.appendChild(file);
      };

      const accept = async (f) => {
        if (!f) return;
        draw(T("Wird hochgeladen …"));
        try {
          setUrl(await uploadImage(this._hass, f));
          draw();
        } catch (err) {
          draw(err.message || String(err), true);
        }
      };

      file.addEventListener("change", () => accept(file.files && file.files[0]));
      ["dragenter", "dragover"].forEach((ty) => box.addEventListener(ty, (ev) => {
        ev.preventDefault(); box.classList.add("drag");
      }));
      ["dragleave", "drop"].forEach((ty) => box.addEventListener(ty, (ev) => {
        ev.preventDefault(); box.classList.remove("drag");
      }));
      box.addEventListener("drop", (ev) => accept(ev.dataTransfer?.files?.[0]));

      draw();
      return box;
    }

    _rowEl(icon, head, sub, onClick) {
      const d = document.createElement("div");
      d.className = "row";
      d.innerHTML = `<ha-icon icon="${esc(icon)}"></ha-icon>
        <div class="txt"><div class="h">${esc(head)}</div>${sub ? `<div class="s">${esc(sub)}</div>` : ""}</div>
        <ha-icon class="chev" icon="mdi:chevron-right"></ha-icon>`;
      if (onClick) d.addEventListener("click", onClick);
      return d;
    }

    _formData() {
      const c = this._config;
      return { title: c.title, mode: c.layout.mode, wide_min: c.layout.wide_min, mid_min: c.layout.mid_min,
               fit_height: c.layout.fit_height, bottom_gap: c.layout.bottom_gap, keep_awake: c.keep_awake || "off",
               climate: c.layout.climate || "right", consumers: c.layout.consumers || "bottom",
               text_scale: Math.round((Number(c.layout.text_scale) || 1) * 100) };
    }

    _renderOverview(root) {
      const c = this._config;
      const f = this._form(SCHEMA.general, () => this._formData(), (v) => {
        this._patch((n) => {
          n.title = v.title;
          n.layout = { ...n.layout, mode: v.mode || "auto", wide_min: v.wide_min, mid_min: v.mid_min,
                       fit_height: v.fit_height, bottom_gap: v.bottom_gap };
          if (v.climate === "left") n.layout.climate = "left"; else delete n.layout.climate;
          if (v.consumers && v.consumers !== "bottom") n.layout.consumers = v.consumers; else delete n.layout.consumers;
          const ts = Number(v.text_scale);
          if (ts && ts !== 100) n.layout.text_scale = ts / 100; else delete n.layout.text_scale;
          if (v.keep_awake && v.keep_awake !== "off") n.keep_awake = v.keep_awake; else delete n.keep_awake;
        });
      });
      f.setAttribute("data-main", "");
      root.appendChild(f);

      const sec = document.createElement("div");
      sec.className = "sec";
      sec.textContent = T("Bereiche");
      root.appendChild(sec);

      PAGES.forEach((p) => {
        let sub;
        if (p.list) {
          const arr = c[p.id] || [];
          const off = p.id === "consumers" ? arr.filter((x) => x.hidden).length : 0;
          sub = arr.length
            ? (LANG === "de" ? `${arr.length} Einträge${off ? `, ${off} ausgeblendet` : ""}`
              : `${arr.length} ${arr.length === 1 ? "entry" : "entries"}${off ? `, ${off} hidden` : ""}`)
            : T("Noch nichts konfiguriert");
        } else {
          const o = c[p.id] || {};
          sub = o.entity ? fname(this._hass, o.entity) : T("Keine Entität");
          if (p.id === "header") {
            const n = ["real_import", "real_export", "temp", "humidity", "uv", "weather"].filter((k) => o[k]).length;
            sub = n ? (LANG === "de" ? `${n} Angaben` : `${n} ${n === 1 ? "item" : "items"}`) : T("Nichts angezeigt");
          }
        }
        root.appendChild(this._rowEl(p.icon, T(p.title), sub, () => this._nav(p.id)));
      });
    }

    _renderPage(root) {
      const page = PAGES.find((p) => p.id === this._page);
      if (!page) { this._nav(null); return; }
      const head = document.createElement("div");
      head.className = "head";
      const back = this._iconBtn("mdi:arrow-left", T("Zurück"), () => {
        if (page.list && this._index >= 0) this._nav(page.id);
        else this._nav(null);
      });
      back.className = "back";
      head.appendChild(back);
      const t = document.createElement("div");
      t.className = "title";
      t.textContent = page.list && this._index >= 0
        ? `${T(page.title)} · ${this._index + 1}/${(this._config[page.id] || []).length}`
        : T(page.title);
      head.appendChild(t);
      root.appendChild(head);

      if (!page.list) {
        root.appendChild(this._form(SCHEMA[page.schema], () => ({ ...(this._config[page.id] || {}) }),
          (v) => this._patch((n) => {
            const prev = n[page.id] || {};
            // Flipping between light and dark has to bring a matching backdrop
            // with it, otherwise the user lands on white text over white paper
            // and has to hand-edit two colours before anything is readable.
            if (page.id === "theme" && v.mode && v.mode !== prev.mode
                && v.preset === prev.preset) {
              const p = v.mode === "hell" ? "hell" : "blau";
              n.theme = { preset: p, ...THEMES[p], wires: prev.wires || "puls", ...(prev.style ? { style: prev.style } : {}) };
              return;
            }
            // Picking a preset should visibly change the colours, so its values
            // replace the current ones instead of losing to the stored overrides.
            if (page.id === "theme" && v.preset && v.preset !== prev.preset && THEMES[v.preset]) {
              // A preset only carries colours; the wire style is a separate
              // choice and must survive switching between schemes.
              n.theme = { preset: v.preset, ...THEMES[v.preset], wires: prev.wires || "puls", ...(prev.style ? { style: prev.style } : {}) };
              return;
            }
            n[page.id] = { ...prev, ...v };
          })));
        if (page.id !== "header" && page.id !== "theme" && page.id !== "pv") {
          root.appendChild(this._imageField(
            () => (this._config[page.id] || {}).image,
            (url) => this._patch((n) => {
              n[page.id] = { ...n[page.id] };
              if (url) n[page.id].image = url; else delete n[page.id].image;
            }),
            (this._config[page.id] || {}).icon || page.icon, IMAGE_OPTS[page.id]));
          if (page.id === "grid" || page.id === "home") {
            const hint = document.createElement("div");
            hint.className = "hint";
            hint.textContent = T("Optionales Bild im hellen Design");
            root.appendChild(hint);
            root.appendChild(this._imageField(
              () => this._config[page.id].image_light,
              url => this._patch(n => { if (url) n[page.id].image_light = url; else delete n[page.id].image_light; }),
              (this._config[page.id] || {}).icon || page.icon, { light: true }));
          }
        }
        return;
      }
      if (this._index >= 0) this._renderItem(root, page);
      else this._renderList(root, page);
    }

    _renderItem(root, page) {
      const arr = this._config[page.id] || [];
      const item = arr[this._index];
      if (!item) { this._nav(page.id); return; }
      const i = this._index;
      const cur = () => this._config[page.id][i] || {};
      const slots = METRIC_SLOTS[page.id];
      root.appendChild(this._form(SCHEMA[page.item],
        () => (slots ? metricsToForm(cur(), slots) : { ...cur() }), (v) => {
        const next = slots ? metricsFromForm(v, slots) : v;
        this._patch((n) => {
          n[page.id][i] = { ...n[page.id][i], ...next };
          if (slots && !next.metrics) delete n[page.id][i].metrics;
        });
      }));
      root.appendChild(this._imageField(
        () => (this._config[page.id][i] || {}).image,
        (url) => this._patch((n) => {
          n[page.id][i] = { ...n[page.id][i] };
          if (url) n[page.id][i].image = url; else delete n[page.id][i].image;
        }),
        item.icon || page.icon, IMAGE_OPTS[page.id]));
      if (page.id === "solar" || page.id === "batteries") {
        const hint = document.createElement("div");
        hint.className = "hint";
        hint.textContent = T("Optionales Bild im hellen Design");
        root.appendChild(hint);
        root.appendChild(this._imageField(
          () => this._config[page.id][i].image_light,
          url => this._patch(n => { if (url) n[page.id][i].image_light = url; else delete n[page.id][i].image_light; }),
          item.icon || page.icon, { light: true }));
      }
      if (page.id === "vehicles") {
        const hint = document.createElement("div");
        hint.className = "hint";
        hint.textContent = T("Optionales eigenes Foto im eingesteckten Zustand (sonst zeigt ein Stecker-Symbol die Verbindung)");
        root.appendChild(hint);
        root.appendChild(this._imageField(
          () => this._config[page.id][i].image_plugged,
          url => this._patch(n => { if (url) n[page.id][i].image_plugged = url; else delete n[page.id][i].image_plugged; }),
          item.icon || page.icon, { light: true }));
      }
    }

    _renderList(root, page) {
      const arr = this._config[page.id] || [];
      const hint = document.createElement("div");
      hint.className = "hint";
      hint.textContent = page.id === "consumers"
        ? T("Mit den Pfeilen legst du die Reihenfolge der Kacheln fest.")
        : T("Mit den Pfeilen sortieren, mit dem Stift bearbeiten.");
      root.appendChild(hint);
      if (page.id === "consumers") {
        root.appendChild(this._form([{ name: "auto_hide", label: "Verbraucher ohne Verbrauch ausblenden", selector: SEL.bool }],
          () => ({ auto_hide: this._config.consumers_auto_hide !== false }),
          (v) => this._patch((n) => { if (v.auto_hide) delete n.consumers_auto_hide; else n.consumers_auto_hide = false; })));
        const tip = document.createElement("div");
        tip.className = "hint";
        tip.textContent = T("Ohne Verbrauch werden Verbraucher ausgeblendet; mit der Pinnadel bleibt einer immer sichtbar.");
        root.appendChild(tip);
      }

      if (!arr.length) {
        const e = document.createElement("div");
        e.className = "empty";
        e.textContent = T("Noch nichts konfiguriert — unten eine Entität auswählen.");
        root.appendChild(e);
      }

      arr.forEach((x, i) => {
        const d = document.createElement("div");
        d.className = "row item" + (x.hidden ? " off" : "");
        const ic = document.createElement("ha-icon");
        ic.icon = x.icon || page.icon;
        d.appendChild(ic);
        const txt = document.createElement("div");
        txt.className = "txt";
        const eid = x.entity || x.soc || x.power || x.state_entity;
        txt.innerHTML = `<div class="h">${esc(page.label(x, this._hass))}</div><div class="s">${esc(eid || "")}</div>`;
        txt.addEventListener("click", () => this._nav(page.id, i));
        d.appendChild(txt);
        const btns = document.createElement("div");
        btns.className = "btns";
        if (page.id === "consumers") {
          btns.appendChild(this._iconBtn(x.hidden ? "mdi:eye-off" : "mdi:eye",
            T(x.hidden ? "Einblenden" : "Ausblenden"),
            () => this._patch((n) => { n[page.id][i].hidden = !n[page.id][i].hidden; })));
          btns.appendChild(this._iconBtn(x.always_show ? "mdi:pin" : "mdi:pin-off-outline",
            T(x.always_show ? "Immer anzeigen" : "Nur bei Verbrauch anzeigen"),
            () => this._patch((n) => {
              if (n[page.id][i].always_show) delete n[page.id][i].always_show; else n[page.id][i].always_show = true;
            })));
        }
        btns.appendChild(this._iconBtn("mdi:arrow-up", T("Nach oben"), () => this._move(page.id, i, -1), i === 0));
        btns.appendChild(this._iconBtn("mdi:arrow-down", T("Nach unten"), () => this._move(page.id, i, 1), i === arr.length - 1));
        btns.appendChild(this._iconBtn("mdi:pencil", T("Bearbeiten"), () => this._nav(page.id, i)));
        btns.appendChild(this._iconBtn("mdi:close", T("Entfernen"),
          () => this._patch((n) => { n[page.id].splice(i, 1); })));
        d.appendChild(btns);
        root.appendChild(d);
      });

      const picker = document.createElement("ha-entity-picker");
      picker.className = "add";
      picker.hass = this._hass;
      picker.label = T("Hinzufügen");
      picker.allowCustomEntity = true;
      picker.includeDomains = ["sensor", "input_number", "number"];
      picker.addEventListener("value-changed", (ev) => {
        const id = ev.detail.value;
        if (!id) return;
        ev.target.value = "";
        this._patch((n) => {
          n[page.id] = n[page.id] || [];
          n[page.id].push(this._newItem(page, id));
        });
        this._render(true);
      });
      root.appendChild(picker);

      if (page.id === "consumers") {
        const bulk = document.createElement("div");
        bulk.className = "hint";
        bulk.style.marginTop = "6px";
        bulk.textContent = T("Tipp: Steckdosen-Sensoren heißen meist „sensor.steckdose_…_power“.");
        root.appendChild(bulk);
      }
    }

    _newItem(page, entity) {
      const nm = this._hass?.states?.[entity]?.attributes?.friendly_name || "";
      const clean = nm.replace(/^Steckdose\s+/i, "").replace(/\s*(Leistung|Power)$/i, "").trim();
      switch (page.id) {
        case "solar": return { entity, name: clean || "PV", icon: "mdi:solar-panel" };
        case "batteries": return { soc: entity, name: clean || T("Speicher"), icon: "mdi:battery-high" };
        case "climate": return { entity, name: clean || T("Klima"), icon: "mdi:air-conditioner" };
        case "vehicles": return { soc: entity, name: clean || T("Auto"), icon: "mdi:car-electric" };
        default: return { entity, name: clean || entity, icon: "mdi:power-plug", color: "#7fd4ff", unit: "W" };
      }
    }

    _move(pageId, i, dir) {
      const j = i + dir;
      this._patch((n) => {
        const a = n[pageId];
        if (j < 0 || j >= a.length) return;
        [a[i], a[j]] = [a[j], a[i]];
      });
      this._render(true);
    }
  }


  class GlassEnergyBatteryCard extends HTMLElement {
    setConfig(config) {
      if (!config.entity) throw new Error("entity is required");
      this._config = config;
      if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    }
    set hass(hass) { this._hass = hass; setLang(hass); this._render(); }
    getCardSize() { return 4; }

    _render() {
      if (!this._hass || !this._config) return;
      const c = this._config;
      const soc = num(this._hass, c.entity);
      const power = num(this._hass, c.power);
      const level = soc == null ? 0 : clamp(soc, 0, 100);
      const accent = c.accent || "#33d6ff";
      const accent2 = c.accent2 || "#32e2ad";
      const state = T(power == null ? "Keine Daten" : power < -5 ? "Lädt" : power > 5 ? "Entlädt" : "Bereit");
      const details = (c.details || []).map((d) => {
        const entity = this._hass.states[d.entity];
        const value = entity ? entity.state : "–";
        const unit = entity?.attributes?.unit_of_measurement || "";
        return `<div class="metric">
          <div class="metric-head"><ha-icon icon="${esc(d.icon || "mdi:circle-small")}"></ha-icon>
            <span>${esc(d.name || entity?.attributes?.friendly_name || "")}</span></div>
          <div class="metric-value">${esc(value)}${unit ? ` <small>${esc(unit)}</small>` : ""}</div>
        </div>`;
      }).join("");

      this.shadowRoot.innerHTML = `<style>
        :host { display:block; min-width:0; }
        ha-card {
          box-sizing:border-box; overflow:hidden; border-radius:20px; padding:18px; color:#fff;
          background:
            radial-gradient(500px 180px at 0% 0%, ${accent}22, transparent 65%),
            linear-gradient(145deg, rgba(11,25,49,.98), rgba(5,11,24,.98));
          border:1px solid ${accent}55;
          box-shadow:0 8px 28px rgba(0,0,0,.35), 0 0 28px ${accent}18;
        }
        .top { display:grid; grid-template-columns:auto 1fr auto; gap:14px; align-items:center; }
        .icon { width:52px; height:52px; display:grid; place-items:center; border-radius:16px;
                background:${accent}20; border:1px solid ${accent}55; }
        .icon ha-icon { --mdc-icon-size:34px; color:#fff; filter:drop-shadow(0 0 7px ${accent}); }
        .name { color:#fff; font-size:18px; line-height:1.25; font-weight:700; }
        .state { margin-top:3px; color:rgba(255,255,255,.82); font-size:14px; line-height:1.3; }
        .soc { color:#fff; font-size:32px; line-height:1; font-weight:750; white-space:nowrap; }
        .soc small { font-size:16px; font-weight:600; }
        .bar { height:11px; margin:16px 0; overflow:hidden; border-radius:999px; background:rgba(255,255,255,.09); }
        .bar > div { width:${level}%; height:100%; border-radius:inherit;
          background:linear-gradient(90deg, ${accent}, ${accent2}); box-shadow:0 0 14px ${accent}; transition:width .5s ease; }
        .metrics { display:grid; grid-template-columns:repeat(auto-fit,minmax(120px,1fr)); gap:10px; }
        .metric { min-width:0; padding:10px; border-radius:12px;
          background:rgba(255,255,255,.055); border:1px solid rgba(255,255,255,.10); }
        .metric-head { display:flex; gap:6px; align-items:center; min-width:0;
          color:#fff; font-size:14px; line-height:1.25; font-weight:600; }
        .metric-head ha-icon { flex:0 0 auto; --mdc-icon-size:17px; color:#fff; }
        .metric-head span { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
        .metric-value { margin-top:7px; color:#fff; font-size:17px; line-height:1.25;
          font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
        .metric-value small { color:#fff; font-size:13px; }
        @media (max-width:650px) { .name { font-size:17px; } .soc { font-size:28px; } }
      </style>
      <ha-card>
        <div class="top">
          <div class="icon"><ha-icon icon="${esc(c.icon || "mdi:battery-high")}"></ha-icon></div>
          <div><div class="name">${esc(c.name || T("Batterie"))}</div><div class="state">${esc(state)} · ${esc(fmtW(power))}</div></div>
          <div class="soc">${soc == null ? "–" : Math.round(soc)}<small>%</small></div>
        </div>
        <div class="bar"><div></div></div>
        <div class="metrics">${details}</div>
      </ha-card>`;
    }
  }

  Object.assign(GlassEnergyFlowCard.prototype, APP_METHODS);
  if (!customElements.get("glass-energy-flow-card")) customElements.define("glass-energy-flow-card", GlassEnergyFlowCard);
  if (!customElements.get("glass-energy-flow-card-editor")) customElements.define("glass-energy-flow-card-editor", GlassEnergyFlowCardEditor);
  window.customCards = window.customCards || [];
  if (!window.customCards.some(c => c.type === "glass-energy-flow-card")) window.customCards.push({
    type: "glass-energy-flow-card", name: "Glass Energy Flow Card",
    description: T("Energiefluss mit PV, Speicher, Netz, Klima, Verbrauchern und PV-Prognose."), preview: false, documentationURL: "https://github.com/bh4it/glass-energy-flow-card"
  });
  if (!customElements.get("glass-energy-battery-card")) customElements.define("glass-energy-battery-card", GlassEnergyBatteryCard);
  if (!window.customCards.some(c => c.type === "glass-energy-battery-card")) window.customCards.push({
    type: "glass-energy-battery-card", name: "Glass Energy Battery Card",
    description: T("Akku mit Ladestand, Leistung und Kennzahlen im selben Glas-Look."), preview: false, documentationURL: "https://github.com/bh4it/glass-energy-flow-card"
  });
  console.info(`%c GLASS-ENERGY-FLOW-CARD %c v${CARD_VERSION} `,
    "background:#0a1122;color:#7fd4ff;padding:2px 6px;border-radius:4px 0 0 4px",
    "background:#37c8ff;color:#05070f;padding:2px 6px;border-radius:0 4px 4px 0");
})();
