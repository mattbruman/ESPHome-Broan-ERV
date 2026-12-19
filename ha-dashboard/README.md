# Home Assistant ERV Dashboard

A self-contained graphical dashboard for your Broan ERV, designed to run **inside Home Assistant** as a card. It shows the ERV cutaway image with animated airflow arrows, live sensor labels, controls, diagnostics, runtime tracking, and trends — no MQTT broker or firmware changes required.

## Install via HACS (Marketplace) — recommended

1. In Home Assistant, open **HACS (Marketplace)** → **Frontend** cards.
2. Add this repository as a custom repository: Settings → HACS → Frontend → ⋮ menu → **Custom repositories**, paste `https://github.com/mattbruman/ESPHome-Broan-ERV`, category **Frontend** (card).
3. Install **ERV Dashboard Card**. HACS downloads the files to `<config>/www/community/ESPHome-Broan-ERV/` automatically — no manual copying needed.
4. Add the card to any dashboard: **Add card → Manual** and paste:

   ```yaml
   type: custom:erv-dashboard-card
   ```

   Optional settings: `height` (default 640) and `url` (override dashboard location).

5. If you update this repo later, use **Download latest version** in HACS to fetch new files.

## Files

| File | Purpose |
|------|---------|
| `erv-dashboard-card.js` (repo root) | HACS custom card (`custom:erv-dashboard-card`) that loads the dashboard. |
| `hacs.json` (repo root) | HACS/Marketplace repository metadata. |
| `ha-dashboard/erv-dashboard.html` | Self-contained dashboard (HTML + CSS + JS). Reads entity states and calls services through Home Assistant. |
| `ha-dashboard/erv-cutaway.webp` | ERV cutaway image used by the dashboard. |
| `ha-dashboard/iframe-card.yaml` | Alternative plain iframe card snippet. |

## Manual setup (without HACS)

### 1. Copy files into Home Assistant

Copy `ha-dashboard/erv-dashboard.html` and `ha-dashboard/erv-cutaway.webp` into your Home Assistant config directory's `www/` folder (create `www/` if it doesn't exist):

```
config/
├── www/
│   ├── erv-dashboard.html
│   └── erv-cutaway.webp
```

Home Assistant serves this folder at `/local/`, so the dashboard will be available at:
```
http://<home-assistant-ip>:8123/local/erv-dashboard.html
```

No restart is required for static files, but if the page 404s, restart Home Assistant.

### 2. Add the dashboard card

1. In Home Assistant, open your dashboard (or create a new one).
2. Edit the dashboard → add a card → **Manual** (or use the raw config editor) and paste `iframe-card.yaml`:

```yaml
type: iframe
url: /local/erv-dashboard.html
aspect_ratio: 1.6
```

3. Save. The full ERV dashboard now renders inside Home Assistant.

> **Tip:** For a full-page experience, create a dedicated dashboard and add only this card, or set the card to fill the view.

### 3. Verify entity IDs

The dashboard's `ENT` object at the top of the `<script>` in `erv-dashboard.html` maps every field to its Home Assistant entity ID (e.g. `sensor.supply_fan_cfm`, `select.fan_mode`). These assume ESPHome generated IDs from the names in `house-erv.yaml`.

If Developer Tools → States shows different IDs, edit the `ENT` map in `erv-dashboard.html` accordingly.

## How it works

- **Data**: every 2 seconds the page reads entity states from the Home Assistant frontend (`home-assistant` element's `hass` object), which is same-origin with `/local/` pages.
- **Controls**: fan mode, fan speed, humidity control/setpoint, filter reset, boost, and counter reset call Home Assistant services (`select.select_option`, `number.set_value`, `switch.turn_on/off`, `button.press`) through the same connection.
- **Trends & filter prediction**: stored in the browser's `localStorage`, same as the standalone version.
- **The page must be viewed inside Home Assistant** (iframe card). Opening it standalone shows a notice instead of live data.

## Notes

- The page loads the Material Design Icons font from a CDN; an internet connection is needed for icons (all other functionality works offline).
- If your ESPHome entity IDs differ, only the `ENT` map needs editing — everything else works as-is.
