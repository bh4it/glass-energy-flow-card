# Glass Energy Flow Card

[Deutsch](README.de.md) · **English**

[![HACS Custom](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://hacs.xyz)
[![Home Assistant](https://img.shields.io/badge/Home%20Assistant-Dashboard%20Card-03A9F4.svg)](https://www.home-assistant.io)

Your home's entire energy flow in **one** animated glass-style card: several PV arrays with
daily yield and forecast, storage, grid, house, climate and any number of consumers – with
electric car and glowing power flows that show direction and power.

![Glass Energy Flow Card – dark theme](docs/dark-en.png)

## Features

- **PV total** with any number of arrays (power + yield today) and a **PV forecast**
  (today / remaining / tomorrow)
- **Storage** – several batteries with state of charge (green while charging, red while
  discharging), charge/discharge power and optional day values (e.g. charged/discharged today)
- **Grid** with import/export today, **house** with total consumption
- **Electric car** – charge level and charging power at a glance, plug state, range, time to
  full and up to six extra values; drawn artwork or your own photo
- **Climate** – air conditioners/heat pumps with their own metrics (e.g. cooling/heating today)
- **Consumers** – freely configurable, with colour, image and a second line (e.g. the water
  temperature at the immersion heater)
- **Header** with metered import/export, temperature, humidity, weather and UV index
- **Responsive**: wide, medium and narrow (phone) layouts, chosen automatically
- **9 colour schemes**, light and dark, three wire animations
- **Built-in artwork** for house, grid, storage, PV, electric car and appliances – selectable right in the
  editor, plus your own uploads
- **Keeps the screen awake** on Echo Show and Fire tablets – no more photo-frame mode
- **English and German** – the card follows Home Assistant's language automatically
- **Visual editor** – everything by clicking, no YAML needed
- Matching companion: the **Glass Energy Battery Card**

| Light | Phone |
|---|---|
| ![Light theme](docs/light-en.png) | ![Narrow layout](docs/mobile-en.png) |

## Installation

### HACS (recommended)

[![Open in HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=bh4it&repository=glass-energy-flow-card&category=plugin)

Or by hand:

1. Open **HACS** in Home Assistant.
2. Top right: **⋮ → Custom repositories**.
3. Repository: `https://github.com/bh4it/glass-energy-flow-card`, type: **Dashboard** → **Add**.
4. Search for **Glass Energy Flow Card** → **Download**.
5. Reload the browser (clear the cache if needed; in the app: *Settings → Companion app →
   Reset frontend cache*).

HACS adds the resource `/hacsfiles/glass-energy-flow-card/glass-energy-flow-card.js`
automatically.

### Manual

1. Copy all files from [`dist/`](dist) to `<config>/www/glass-energy-flow-card/`.
2. **Settings → Dashboards → ⋮ → Resources → Add resource**:
   URL `/local/glass-energy-flow-card/glass-energy-flow-card.js`, type **JavaScript module**.
3. Reload the browser.

## Data sources

The card brings no data of its own – it shows sensors you already have in Home Assistant.
These integrations work well:

| Area | Integration | Note |
|---|---|---|
| Weather | [Open-Meteo](https://www.home-assistant.io/integrations/open_meteo/) | free, no API key; provides the `weather.*` entity |
| UV index | [RESTful sensor](https://www.home-assistant.io/integrations/rest/) against the Open-Meteo API | see the example below |
| PV forecast | [Forecast.Solar](https://www.home-assistant.io/integrations/forecast_solar/) | free: one plane per entry, sum several entries with a template |
| Daily values (yield/import/export today) | [Utility meter](https://www.home-assistant.io/integrations/utility_meter/) helper | *daily* cycle on an energy counter (kWh) |
| Calculated power (house consumption, grid, storage) | [Template](https://www.home-assistant.io/integrations/template/) helper | e.g. house = PV + grid import + discharge − export − charge |
| Energy from power sensors | [Integral](https://www.home-assistant.io/integrations/integration/) helper | when you only have power (W) but need kWh |

**UV index from Open-Meteo** (in `configuration.yaml`, uses your home's location):

```yaml
rest:
  - resource_template: >-
      https://api.open-meteo.com/v1/forecast?latitude={{ state_attr('zone.home', 'latitude') }}&longitude={{ state_attr('zone.home', 'longitude') }}&current=uv_index
    scan_interval: 900
    sensor:
      - name: UV index
        value_template: "{{ value_json.current.uv_index }}"
        state_class: measurement
```

**PV forecast from several Forecast.Solar planes** as a template sensor (Helpers → Template →
Sensor, unit kWh, device class energy):

```jinja
{{ (states('sensor.energy_production_today') | float(0)
  + states('sensor.energy_production_today_2') | float(0)) | round(2) }}
```

The same for `energy_production_today_remaining` (remaining) and `energy_production_tomorrow`
(tomorrow).

PV, storage, grid and consumers work with any integration that reports power in W. As an
example, the card in the [screenshot above](docs/dark-en.png) runs on:
[SolarEdge Modbus Multi](https://github.com/WillCodeForCats/solaredge-modbus-multi) (roof PV),
[Shelly](https://www.home-assistant.io/integrations/shelly/) (balcony PV, grid meter),
[Sonnenbatterie](https://github.com/weltmeyer/ha_sonnenbatterie) and
[Anker Solix](https://github.com/anker-charging/ha-anker-solix-official) (storage),
[my-PV](https://github.com/my-PV/home-assistant-integration) (immersion heater),
[Daikin Onecta](https://github.com/jwillemsen/daikin_onecta) (climate) and
smart plugs via [MQTT](https://www.home-assistant.io/integrations/mqtt/).

## Setup

### 1. Prepare the sensors

The card only shows what you give it. Typically you need:

| For | Sensor | Unit |
|---|---|---|
| PV power per array | current power of the inverter / meter | W |
| PV yield today per array *(optional)* | daily counter, e.g. a *utility meter* helper (daily) | kWh / Wh |
| Grid | grid power: **positive = import, negative = export** | W |
| Storage | state of charge and power: **negative = charging, positive = discharging** | % / W |
| House | total house consumption | W |
| Consumers | power, e.g. from smart plugs | W |
| Electric car *(optional)* | charge level, charging power (wallbox); optionally plug state, range, time to full | % / W |

If a sensor has the opposite sign, enable **Invert sign** for grid or storage (`invert: true`).
Where the sensors can come from is described under [Data sources](#data-sources).

### 2. Add the card

1. Open the dashboard → **Edit** → **Add card**.
2. Search for **Glass Energy Flow Card**.
3. Fill in the sections in the editor: PV sources, PV yield & forecast, storage, grid, house,
   EV, climate, consumers, header, colours.

Tip: the card looks best at full width – in a **Sections** view spanning the whole width, or as
a **Panel** view.

### 3. Choose images

House, grid, storage, PV arrays and the electric car show the built-in artwork without any setting. In the editor
every entry has an image field:

![Image picker in the editor](docs/editor-en.png)

- **Built-in artwork:** click one of the previews. The light theme uses the light variant
  automatically.
- **Icon only:** the icon at the end of the row shows the MDI icon instead of artwork.
- **Your own image:** **Upload image** or drop a file onto the field. A plain background is
  removed automatically while uploading.
- **Reset** restores the default.

In YAML: `image: builtin:<name>`, `image: none` (icon only) or an image URL.

![Built-in artwork](docs/artwork.png)

| Name | Used for |
|---|---|
| `home` | house (default) |
| `grid` | grid (default) |
| `battery`, `battery-stack` | storage (default: `battery`) |
| `solar-roof`, `solar-balcony`, `solar-garage`, `solar-ground` | PV arrays (default: `solar-roof`) |
| `washer`, `dryer`, `dishwasher`, `freezer`, `fridge`, `oven`, `airfryer`, `coffee`, `pump` | consumers |
| `ev-plugged`, `ev` | electric car (default: switches with the plug state) |

### 4. Electric car *(optional)*

The **EV** section shows your car at the top right, above the climate group: charge level and
charging power as the two big figures, plus status, remaining charging time, range and a charge
bar with the target level. The drawn car stands at the charging pillar with the cable plugged in
while connected, and with the cable coiled up otherwise.

![EV section: charging and not plugged in](docs/ev-en.png)

- **Charge level** (`soc`, %) and **charging power** (`power`, W – ideally the wallbox's power, so
  it matches the flow into the car) are all you need.
- **Plug state** *(optional)*: any entity that says whether the cable is connected, e.g.
  `Connected`, `plugged_in`, `on` or `charging`. Without it the car counts as plugged in while it
  is charging.
- **Range**, **time to full** (minutes) and **target charge level** *(optional)*.
- **Extra values** *(optional)*: up to six more entities – e.g. days or kilometres to the next
  service, odometer – appear in a quiet icon row. Numbers are shown with the sensor's unit; tap one
  for its details.
- **Your own photo:** upload a picture of your car or enter its URL in the image field. It fills
  the area with rounded corners (*Own photo → Show completely* fits it instead). While plugged in a
  plug badge shows the connection – or add a second photo for that state (`image_plugged`).

### 5. Keep the screen awake (Echo Show, Fire tablets) *(optional)*

On an Echo Show or a Fire tablet the dashboard gives way to the photo-frame screen after a
while. The card can prevent that: in the editor set **Keep screen awake** to *Echo Show / Fire
tablets only* (YAML: `keep_awake: fire_os`).

- Works while a view containing the card is open – ideal for a dedicated **Panel** view that
  the device shows permanently.
- Tap the screen once after loading; from then on it also survives Alexa timers,
  announcements and calls.
- `keep_awake: always` enables it on every device (e.g. an Android wall tablet).
- To test on a PC: append `?keepawake=force` to the dashboard URL.

### Language

The card and its editor speak German when Home Assistant is set to German, English otherwise.
Numbers are formatted to match (`1.42 kWh` or `1,42 kWh`). Names and labels from your own
configuration are not translated.

## Example configuration

```yaml
type: custom:glass-energy-flow-card
title: Energy
header:
  real_import: sensor.grid_import_today
  real_export: sensor.grid_export_today
  temp: sensor.outdoor_temperature
  humidity: sensor.outdoor_humidity
  weather: weather.home
  uv: sensor.uv_index
pv:
  energy_today: sensor.pv_yield_today
  forecast_today: sensor.pv_forecast_today
  forecast_remaining: sensor.pv_forecast_remaining
  forecast_tomorrow: sensor.pv_forecast_tomorrow
solar:
  - name: Roof
    entity: sensor.pv_roof_power
    energy_today: sensor.pv_roof_yield_today
    image: builtin:solar-roof
  - name: Balcony
    entity: sensor.pv_balcony_power
    energy_today: sensor.pv_balcony_yield_today
    image: builtin:solar-balcony
batteries:
  - name: Battery
    soc: sensor.battery_soc
    power: sensor.battery_power
    metrics:                      # optional, up to 2
      - label: Charged today
        entity: sensor.battery_charged_today
        unit: kWh
      - label: Discharged today
        entity: sensor.battery_discharged_today
        unit: kWh
grid:
  entity: sensor.grid_power
  import_today: sensor.grid_import_today
  export_today: sensor.grid_export_today
home:
  entity: sensor.house_consumption
climate:
  - name: Air conditioning
    entity: sensor.ac_power
    metrics:
      - label: Today
        entity: sensor.ac_energy_today
        unit: kWh
vehicles:
  - name: My EV
    soc: sensor.car_battery_level
    power: sensor.wallbox_power
    plug: sensor.car_charger_connection
    range: sensor.car_range
    time_to_full: sensor.car_time_to_full
    target_soc: sensor.car_charge_target
    metrics:
      - entity: sensor.car_days_to_service
        icon: mdi:wrench-clock
      - entity: sensor.car_odometer
        icon: mdi:counter
consumers:
  - name: Washer
    entity: sensor.washer_power
    image: builtin:washer
theme:
  preset: blau
grid_options:
  columns: full
```

## Options

| Section | Options |
|---|---|
| `title` | card heading |
| `keep_awake` | `off` (default), `fire_os` (Echo Show / Fire tablets only), `always` |
| `header` | `real_import`, `real_export` (kWh), `temp`, `humidity`, `weather`, `uv` |
| `pv` | `energy_today`, `forecast_today`, `forecast_remaining`, `forecast_tomorrow` |
| `solar[]` | `name`, `entity` (W), `energy_today`, `icon`, `image`, `image_light`, `building` (app style: `house`, `balcony`, `garage` or `shed`; arrays are summed per building) |
| `batteries[]` | `name`, `soc` (%), `power` (W), `invert`, `icon`, `image`, `image_light`, `metrics[]` (`label`, `entity`, `unit`; up to 2, shown as extra lines in the tile, e.g. charged/discharged today) |
| `grid` | `entity` (W), `invert`, `import_today`, `export_today`, `name`, `icon`, `image`, `image_light` |
| `home` | `entity` (W), `icon`, `image`, `image_light` |
| `vehicles[]` | `name`, `soc` (%), `power` (W), `plug`, `range` (km), `time_to_full` (min), `target_soc`, `threshold` (W, default 50), `invert`, `icon`, `image`, `image_plugged`, `image_fit` (`cover`/`contain`), `metrics[]` (`entity`, `icon`, `unit`; up to 6) |
| `climate[]` | `name`, `entity` (W), `state_entity`, `icon`, `image`, `metrics[]` (`label`, `entity`, `unit`) |
| `consumers_auto_hide` | `true` (default): consumers that draw nothing (at or below their `threshold`, default 5 W) are hidden and their space goes to the rest; they come back as soon as they draw power and stay for a minute after they stop. `false` shows every consumer |
| `consumers[]` | `name`, `entity`, `unit`, `icon`, `color`, `image`, `hidden`, `always_show` (never auto-hide this one), `threshold` (W), `secondary` (`entity`, `label`, `unit`) |
| `layout` | `mode`: `auto` (default), `wide`, `mid`, `narrow`; breakpoints `wide_min` (1100 px), `mid_min` (680 px); `consumers`: `bottom` (default, rows under the house; a single row grows its tiles), `group` (framed in the right column) or `auto` (right column first); `climate`: `right` (default, below the vehicle) or `left` (above the grid). Unless `consumers` is `auto`, storage sits above the grid and both side columns share one width; `text_scale`: extra text size factor, e.g. `1.15` (key figures already grow automatically when the card is drawn small) |
| `theme` | `preset`: `blau` (blue), `dunkel` (night blue), `mitternacht` (midnight), `petrol`, `violett` (violet), `grafit` (graphite), `hell` (light), `hell-blau` (light blue), `hell-violett` (light violet); `wires`: `puls` (pulse), `strich` (dashes), `ruhig` (static); fine-tune with `center`, `edge`, `spread`, `tile`; `style`: `glas` (default) or `app` (see below) |
| `app` | only for `theme.style: app`: `weather`: `auto` (default, follows `header.weather`, `header.temp` and `sun.sun`), `off`, or a fixed `sunny`, `partly`, `cloudy`, `fog`, `rainy`, `snowy`, `night`, `frost`; `image`: your own scene picture (1024 × 568 layout); `anchors`: label anchor points for that picture (`pv_house`, `pv_balcony`, `pv_garage`, `pv_shed`, `home`, `grid`, `car`, `climate`, each `[x, y]` in 1024 × 568 units); `scene`: a picture of your own property in any size (see below); `dark`: `true` for a dark page (fits dark dashboards; the sky then spans the whole card, panels are opaque for contrast and the picture stays crisp), `auto` to follow the Home Assistant theme; `day_sky`: `true` shows a daytime sky in the dark style while the sun is up (blue, blue-grey when overcast, darker in rain; night stays dark); clouds are rendered volumetric clouds (light and shadow, drifting slowly) and stay in the sky above the picture; the weather chip uses animated Meteocons; the sun follows `sun.sun` (rises on the left, sets on the right, height from its elevation, warm when low); at night the moon (a NASA photo) shows its real phase, lit side and position for the Home Assistant location and is always shown at night so the phase can be read: below the horizon it waits at the upper right of the sky, in cloudy, rainy, snowy or foggy weather it shines through the clouds (no stars then); `scene.moon` is only the fallback without a location; `themes`: seasonal sky decorations, on by default (`false` turns them off, or a fixed `advent`, `christmas`, `winter`, `newyear`, `halloween`, `martin`, `easter`, `birthday` to try one): fairy lights and an Advent wreath chip with the lit candles from the 1st Advent, Christmas lights 24–26 Dec, fireworks on 31 Dec and 1 Jan, bats and an orange moon on Halloween, lanterns on St. Martin (11 Nov), Easter eggs from Good Friday to Easter Monday; `birthday_calendar`: a calendar entity (or list) whose all-day events are birthdays, the event title is the name (e.g. a Local Calendar „Birthdays“ with yearly events – the dates then stay in Home Assistant); `birthdays`: list of `{name, date: "MM-DD"}` (or `YYYY-MM-DD`) for balloons, bunting and a greeting on the day |

### App style *(beta)*

> Released as a beta (1.7.0-beta.x). In HACS, open the card, choose **Redownload** and switch on **Show beta versions** to get it. To go back, redownload 1.6.0 the same way; the glass style is unchanged either way, and `theme.style` simply falls back to glass on older versions.

`theme: { style: app }` swaps the glass drawing for a light, app-like page: a photo of a house with a garage and a garden house, the live values pinned around it, compact rows below (PV forecast, storage, car, grid today, climate) and the consumers as tiles. Every configured battery stands as a cabinet in front of the garage (up to four, then "+n"), with a green LED showing its charge. The scene follows the weather: sun, clouds, rain, snow, frost at or below 0 °C, and a night view with lit windows. Assign each PV array to a building with `building` to get one label per building. Everything else (auto-hiding consumers, more-info on tap, the editor) works as in the glass style. When the card has to fit a wide, short space (a wall tablet such as an Echo Show, a panel view or `fit_height: always`), it switches to landscape: the photo on the left at the height that is left, the rows beside it, the consumers below. Without building assignments the label above the roof shows the total PV power and today's yield.

#### Your own property as the scene

`app.scene` replaces the built-in photo with a picture of your own house, for example an isometric render with a transparent background (WebP or PNG with alpha, put it under `/config/www/` and use `/local/...`). All coordinates are pixels of that picture:

```yaml
app:
  dark: true
  scene:
    image: /local/my-house.webp
    size: [1352, 1024]          # width and height of the picture
    fade: false                 # no fade at the top and bottom (for cut-out pictures)
    compact: true               # labels show name and value only
    anchors:                    # where each leader line starts
      pv_house: [696, 345]
      pv_balcony: [811, 255]
      pv_garage: [241, 640]
      pv_shed: [951, 68]
      home: [701, 440]
      car: [496, 605]
      climate: [806, 628]
      grid: [96, 790]
    spots:                      # where each label sits: x, y, side (l / r), below
      wide:
        pv_house: { x: 360, y: 300, side: l }
        home: { x: 1120, y: 455, side: r }
        car: { x: 623, y: 803, side: r, below: 1 }
      narrow:                   # phones: pv_house (PV total), home, grid, car, bats
        pv_house: { x: 415, y: 225, side: l }
    batteries: { origin: [772, 628], along: [-0.98, -0.2], out: [-0.45, 0.9], scale: 0.75, max: 2 }
    # or, when your storage is part of the picture: draw: false, anchor: [x, y], led: [x1, y1, x2, y2]
    windows: [[47.8, 42, 6]]    # lit windows at night: left %, top %, size %
    moon: [2, 30]               # moon position at night: left %, top %
    climate_fx: [[916, 245], [806, 628]]   # heating/cooling effect on each unit (anchors can then sit at an edge)
```

Only labels that have a spot are shown. With `compact: true` the phone (narrow card) shows small value pills (icon and value) right at the `spots.narrow` positions, without leader lines: the grid shows ↓ import / ↑ export, colour shows charging or discharging, and solar is split per building when every building has a phone spot. A spot can carry an `icon` (e.g. `mdi:home-battery`) shown before the name. A spot with `free: 1` puts the label right on its object without leader line and dot; leader lines always end in the middle of the label edge that faces the anchor. `app.tall: true` gives the scene the full height on wide, short screens, with the summary rows and the consumer tiles in a narrow column beside it. Battery labels use the keys `bat0`, `bat1` (two or fewer) or `bats` (more, and always on phones). With several `climate` units, give each its own anchor and spot as `climate0`, `climate1`, … to label every outdoor unit separately; otherwise one `climate` label shows the sum. While a unit is on, its outdoor unit glows warm with rising puffs when heating and blue with frost sparks when cooling, and the label says so; the mode comes from `state_entity`, or from `mode_entities` (a list, for a multi-split with several indoor units: the first one that is on decides).

## Glass Energy Battery Card

A single battery in the same look – with state of charge, power and metrics of your choice.

![Glass Energy Battery Card](docs/battery-en.png)

```yaml
type: custom:glass-energy-battery-card
name: Battery
entity: sensor.battery_soc
power: sensor.battery_power
icon: mdi:battery-high
accent: "#00a8ff"
accent2: "#33e6c7"
details:
  - entity: sensor.battery_health
    name: Health
    icon: mdi:battery-heart-variant
  - entity: sensor.battery_charged_today
    name: Charged
    icon: mdi:battery-plus
```

## Credits

- Weather icons: [Meteocons](https://github.com/basmilius/weather-icons) by Bas Milius, MIT License (`art/meteocons/LICENSE`).
- Moon: NASA Scientific Visualization Studio, *Moon Phase and Libration, 2026* (public domain).
- Clouds: rendered with `tools/clouds.py` (part of this repository).

## Troubleshooting

- **Card not found / "Custom element doesn't exist":** clear the browser cache and reload; check
  that the resource is listed under *Settings → Dashboards → Resources* as a JavaScript module.
- **Flow points the wrong way:** check the sensor's sign and enable **Invert sign** for grid or
  storage.
- **"–" instead of a value:** the sensor is `unknown`/`unavailable` or the entity ID is wrong.
