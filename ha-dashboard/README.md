# Home Assistant ERV Dashboard

A self-contained graphical dashboard for your Broan ERV, designed to run **inside Home Assistant** as a card. It shows the ERV cutaway image with animated airflow arrows, live sensor labels, controls, diagnostics, runtime tracking, and trends — no MQTT broker or firmware changes required.

## Install via HACS (Marketplace) — recommended

1. In Home Assistant, open **HACS (Marketplace)** → **Frontend** cards.
2. Add this repository as a custom repository: Settings → HACS → Frontend → ⋮ menu → **Custom repositories**, paste `https://github.com/mattbruman/ESPHome-Broan-ERV`, category **Frontend** (card).
3. Install **ERV Dashboard Card**. The card is **fully self-contained** — the dashboard's markup, styles, and logic are embedded in the card JavaScript, so no manual file copying or extra paths are needed.
4. Add the card to any dashboard: **Add card → Manual** and paste:

   ```yaml
   type: custom:erv-dashboard-card
   ```

   No configuration options are required.

5. If you update this repo later, use **Download latest version** in HACS to fetch new files.

## Files

| File | Purpose |
|------|---------|
| `erv-dashboard-card.js` (repo root) | HACS custom card (`custom:erv-dashboard-card`). Fully self-contained: embeds the dashboard markup, styles, and logic. |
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

The dashboard's `ENT` object maps every field to its Home Assistant entity ID (e.g. `sensor.supply_fan_cfm`, `select.fan_mode`). It appears at the top of the script in both `erv-dashboard-card.js` and `ha-dashboard/erv-dashboard.html`. These assume ESPHome generated IDs from the names in `house-erv.yaml`.

If Developer Tools → States shows different IDs, edit the `ENT` map in `erv-dashboard-card.js` (and `erv-dashboard.html` if you use the iframe option) accordingly.

## How it works

- **HACS card**: the dashboard is embedded directly in `erv-dashboard-card.js`. It receives the `hass` object straight from Home Assistant — no iframe, no external file paths, nothing to 404.
- **Appearance**: set `transparent: true` in the card config, or enable **Transparent card background** in the editor, to remove the outer card/container background. Individual panels keep their own backgrounds.
- **Data**: every 2 seconds it reads entity states from `hass.states`. The standalone HTML version (iframe option) reads them through the same-origin `home-assistant` element instead.
- **Controls**: fan mode, fan speed, humidity control/setpoint, filter reset, boost, and counter reset call Home Assistant services (`select.select_option`, `number.set_value`, `switch.turn_on/off`, `button.press`) through `hass.callService`.
- **Trends**: loaded from Home Assistant's recorder history and refreshed periodically; live updates are kept in memory only. Filter prediction and layout preferences use the browser's `localStorage`.
- **The HACS card must be added to a Home Assistant dashboard** to receive `hass`. The standalone HTML page also expects to be framed inside Home Assistant.

## Notes

- **Responsive layout**: the dashboard adapts to the card's actual width, not just the browser window; HA section grid options use full-width/automatic-height sizing, and host-width observation reflows compact and narrow sections immediately. At card widths of 640px or less, the board becomes a single full-width column and graphs use one column.
- **Compact arrangement**: wider compact sections keep the ERV image and Live Metrics side by side, with drag and resize handles on every section. Narrow mobile-width sections stack the panels without overriding their saved desktop widths, and the Device block has no heading label.
- **Sections**: the Device/cutaway section and its compact Filter readout stay expanded; Controls, Fan Reason, Live Metrics, Trends, Diagnostics, Runtime, and System collapse from their headers. Collapsed state, top-bar width, and board layout preferences are remembered across refreshes; **Reset Layout** clears them.
- **Fan Reason**: the Fan Reason panel reads the `input_text` helper written by the ERV Fan Mode Arbiter (default `input_text.erv_fan_reason`), including explanations from the air-quality blueprint and other request sources. Select a different helper under **Entity overrides** in the card editor if needed; see the root README for the required helpers.
- **Temperature units**: the card converts HA temperature entity values to `temperature_unit` (default `°F`) for live labels, delta, and Trends. Set `temperature_unit: °C` in the card config for a Celsius display.
- **Diagnostics**: imbalance is calculated as `(supply − exhaust) / total airflow`, with Ideal ≤5%, Acceptable >5–10%, Warning Zone >10–15%, and Action Needed >15%. The card includes measured CFM, direction-specific impacts, likely causes, and low-speed 5–7 CFM guidance; controller W/E codes remain authoritative.
- Low-load CFM/RPM ratios and RPM offsets are informational; explicit low-airflow and high-load below-minimum readings still warn, with guidance to re-check at 100+ CFM.
- The dashboard is fault-tolerant: if a browser feature (e.g. storage) is unavailable, initialization continues and any warnings are shown in a notice bar inside the card.
- The page loads the Material Design Icons font from a CDN; an internet connection is needed for icons (all other functionality works offline).
- If your ESPHome entity IDs differ, only the `ENT` map needs editing — everything else works as-is.
