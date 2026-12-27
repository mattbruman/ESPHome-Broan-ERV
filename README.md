
# House ERV Controller

A comprehensive ESPHome-based controller for whole-house Energy Recovery Ventilators (ERVs) with a custom web UI.

<img width="835" height="876" alt="Screenshot 2026-12-27 183051" src="https://github.com/user-attachments/assets/b9b479f1-5248-477e-8cbe-204263ff284a" />
<img width="1049" height="893" alt="Screenshot 2026-12-19 204917" src="https://github.com/user-attachments/assets/bf1e966e-6a0f-4dbc-b5cb-64bb78a3bb43" />
<img width="1093" height="902" alt="Screenshot 2026-12-19 204500" src="https://github.com/user-attachments/assets/849297d5-2b7e-42e0-8cb9-571932d15eaf" />


https://github.com/user-attachments/assets/f78c9795-5d45-4a06-aaec-bdeb1e2d06c2


## Overview

This project transforms a Waveshare ESP32-S3-Relay-6CH board into a smart ERV controller with:
- **RS485 communication** with Broan/Nutone/Venmar/VanEE ERVs
- **Custom web UI** with animated airflow visualization
- **Real-time monitoring** of CFM, RPM, temperature, power, and filter life
- **Smart features** including humidity control, boost mode, away mode, and scheduling

## Hardware

- **Board**: Waveshare ESP32-S3-Relay-6CH
- **ERV**: Broan-Nutone B130H80RS (or compatible Broan/Nutone/Venmar/VanEE ERV with RS485)
- **Connection**: RS485 via GPIO17 (TX) / GPIO18 (RX) at 38400 baud

## Features

### Web UI
- 📊 **Interactive cutaway visualization** of your ERV
- 💨 **Animated airflow particles** showing air movement when fans are running
- 🌡️ **Temperature displays** at intake and exhaust points
- 📈 **Real-time metrics** (CFM, RPM, power, energy)
- 🗂️ **Filter life indicator** with visual progress bar
- 🎛️ **Control panel** for fan mode, speed, and humidity control

> **Home Assistant dashboard:** A ready-made HACS (Marketplace) card is included — see [`ha-dashboard/README.md`](ha-dashboard/README.md) to install the animated ERV dashboard inside Home Assistant as `custom:erv-dashboard-card` (no recompile needed).

### Monitoring
- Supply and exhaust fan CFM/RPM
- Intake and exhaust temperatures
- Power consumption (Watts)
- Energy usage tracking (kWh)
- Filter life remaining (days and percentage)
- WiFi signal strength
- Fault and warning codes

### Controls
- Fan mode selection (Off, Min, Max, Manual, Auto, Intermittent, Humidity, Turbo)
- Variable fan speed (0-100%)
- Humidity control with adjustable setpoint
- Filter reset button
- Boost mode (30-minute turbo)
- Away mode (minimum ventilation)
- Night setback scheduling

### Smart Features
- **Humidity-based control**: Automatically modulate ventilation based on indoor humidity
- **Boost mode**: Temporary high-speed operation for cooking/bathroom humidity
- **Away mode**: Reduce ventilation when home is empty
- **Night setback**: Lower ventilation during sleeping hours
- **Filter reminders**: Alerts when filter life is low
- **Energy tracking**: Monitor consumption and efficiency

### Analytics & Diagnostics (v2.0)
- **Energy cost calculator**: Tracks kWh → cost (set `PRICE_PER_KWH` in `house-erv.yaml`)
- **Heat recovery efficiency**: Sensible effectiveness % (requires outdoor temp sensor in Home Assistant — set `entity_id` in the `homeassistant` sensor block)
- **Runtime tracking**: Total run hours plus per-mode breakdown (min/max/turbo/manual/auto/humidity/intermittent/off), resettable
- **Historical trends**: Built-in 6-hour graphs of airflow, temperatures, and power (stored in browser); Home Assistant recorder logs all sensors long-term
- **Filter life prediction**: Learns depletion rate from usage and predicts replacement date
- **Self-diagnostics**: Airflow imbalance detection, fan health monitoring (low airflow, degradation, sensor faults), overall diagnostic status
- **Dark/light theme** toggle
- **Customizable dashboard**: Drag and rearrange side panel sections and metric cards (layout saved in browser)

## Installation

### 1. Hardware Setup

1. Connect RS485 wires to the ERV terminal block:
   - D+ → GPIO17 (TX)
   - D- → GPIO18 (RX)
   - GND → GND
   - optionally +12V → 5V pin (with voltage regulator)

2. Install the Waveshare ESP32-S3-Relay-6CH board

### 2. Software Setup

1. Install [ESPHome](https://esphome.io/) (via Home Assistant add-on or standalone)

2. Copy project files to your ESPHome config directory:
   ```
   esphome/
   ├── house-erv.yaml          # Main configuration
   ├── secrets.yaml            # Credentials (copy from secrets.yaml.example)
   └── www/                    # Web UI files
       ├── index.html
       ├── style.css
       ├── app.js
       └── erv-cutaway.webp
   ```

3. Edit `secrets.yaml` with your WiFi credentials and encryption key

4. Compile and upload:
   ```bash
   esphome compile house-erv.yaml
   esphome upload house-erv.yaml
   ```

### 3. MQTT Broker Setup (for Web UI Controls)

The web UI uses MQTT for bidirectional control. You need an MQTT broker with WebSocket support.

**Recommended: Mosquitto**

1. Install Mosquitto on a network device (Raspberry Pi, NAS, etc.):
   ```bash
   # Ubuntu/Debian
   sudo apt install mosquitto mosquitto-clients
   ```

2. Configure Mosquitto to support WebSocket (edit `/etc/mosquitto/conf.d/websockets.conf`):
   ```
   listener 1883
   allow_anonymous false
   password_file /etc/mosquitto/passwd
   
   listener 9001
   protocol websockets
   ```

3. Create credentials:
   ```bash
   sudo mosquitto_passwd -c /etc/mosquitto/passwd mqtt_user
   ```

4. Restart Mosquitto:
   ```bash
   sudo systemctl restart mosquitto
   ```

5. Add broker details to `secrets.yaml`:
   ```yaml
   mqtt_broker: "192.168.1.100"  # Your broker IP
   mqtt_username: "mqtt_user"
   mqtt_password: "your_password"
   ```

6. Update `www/app.js` MQTT configuration if needed:
   ```javascript
   mqtt: {
       host: window.location.hostname,  // Or your broker IP
       port: 9001,  // WebSocket port
       path: '/mqtt',
       username: 'mqtt_user',
       password: 'your_password',
   }
   ```

### 4. Access the Web UI

Once the device is connected to WiFi, navigate to:
```
http://<device-ip-address>/
```

The web UI will display real-time ERV data and working controls.

## Home Assistant Integration

This device can be fully integrated with Home Assistant:

1. Add to your `configuration.yaml`:
   ```yaml
   esphome:
     - host: house-erv.local
   ```

2. All sensors and controls will appear as entities

3. Create automations for:
   - Filter replacement reminders
   - Humidity-based boost
   - Away mode based on presence
   - Energy usage reports

4. **Historical logging**: All sensors are recorded by default. To keep long-term history, ensure the Recorder is configured in Home Assistant, then add History Graphs or a custom dashboard. Key entities for trends:
   - `sensor.house_erv_supply_fan_cfm` / `sensor.house_erv_exhaust_fan_cfm`
   - `sensor.house_erv_intake_temperature` / `sensor.house_erv_exhaust_temperature`
   - `sensor.house_erv_erv_power_draw`

5. **Outdoor temperature for efficiency**: Configured to use `sensor.home_weather_temp` (°F, auto-converted to °C). The HACS card reads HA temperature entity units and converts values to °F by default for display; the efficiency calculation continues to use °C.

## Home Assistant Blueprints & Automations

Six blueprints are provided in `blueprints/` (import via Settings → Automations & Scenes → Blueprints → Import Blueprint):

| Blueprint | Feature | Key Entities (prefilled examples in `automations/erv_automations_prefilled.yaml`) |
|-----------|---------|---------------------------------------------|
| `erv_fan_mode_arbiter.yaml` | Central fan-mode arbitration and Fan Reason output | `select.furnace_room_house_erv_fan_mode` plus the request helpers below |
| `erv_co2_control.yaml` | CO2-based control | `sensor.average_co2_home` |
| `erv_weather_precondition.yaml` | Weather pre-conditioning | `sensor.home_weather_temp` (°F) |
| `erv_occupancy_schedule.yaml` | Four-person occupancy scheduling | `person.matt`, `person.andie`, `person.emma`, `person.luke` |
| `erv_room_environment_boost.yaml` | Room humidity/CO2 boost with recovery triggers | `sensor.home_humidity` (Dining), `sensor.luke_room_sensor_humidity`, `sensor.luke_co2_value`, `sensor.emma_co2_value` |
| `erv_air_quality_control.yaml` | CO2, TVOC, humidity, and PM2.5 control | Select all applicable sensors; requests go to the arbiter |

Import and enable `erv_fan_mode_arbiter.yaml` along with any source blueprint; without the arbiter, a source automation only updates its request helper and does not change the fan. The source blueprints publish requests to `input_text` helpers instead of calling `select.select_option` themselves. The arbiter owns the fan select and applies `turbo` before `max`, then baseline requests. Occupancy has priority over other baseline requests. The first boost saves the current fan mode; when the last boost clears, the arbiter restores that saved mode. A later occupancy, CO2, or air-quality request event reapplies the current baseline. Manual/card changes remain until the next request event.

Create these helpers before enabling the automations. Merge this block into your existing `input_text` configuration rather than replacing other helpers:

```yaml
input_text:
  erv_fan_request_co2:
    name: ERV Fan Request CO2
    initial: "none"
    max: 255
  erv_fan_request_weather:
    name: ERV Fan Request Weather
    initial: "none"
    max: 255
  erv_fan_request_occupancy:
    name: ERV Fan Request Occupancy
    initial: "none"
    max: 255
  erv_fan_request_room:
    name: ERV Fan Request Room
    initial: "none"
    max: 255
  erv_fan_request_air_quality:
    name: ERV Fan Request Air Quality
    initial: "none"
    max: 255
  erv_fan_previous_mode:
    name: ERV Fan Previous Mode
    initial: ""
    max: 255
  erv_fan_reason:
    name: ERV Fan Reason
    initial: ""
    max: 255
```

Request helper values use `MODE|optional explanation`, where `MODE` is `none`, `auto`, `min`, `max`, or `turbo`. The arbiter writes the combined explanation to `input_text.erv_fan_reason`; the dashboard's **Fan Reason** panel reads that helper. Use **Entity overrides** in the card editor if you choose different helpers.

`automations/erv_automations_prefilled.yaml` contains the four source automations plus the arbiter, with the verified entity IDs already filled in. Paste it into Developer Tools → YAML → Automations after creating the helpers. The direct ESPHome fan select is `select.furnace_room_house_erv_fan_mode`; `select.house_erv_fan_mode` is a separate MQTT duplicate, so do not configure both as the arbiter target.

The air-quality blueprint is imported and configured separately. If it is not used, leave `input_text.erv_fan_request_air_quality` at `none`. Its unavailable/non-numeric readings are excluded from severity calculations and identified in the Fan Reason output.

## Smart Automations (Home Assistant)

Example automations to add in Home Assistant:

```yaml
# Request a temporary humidity boost through the arbiter
- alias: "ERV Humidity Boost"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.main_thermostat_current_humidity
      above: 55
  actions:
    - service: input_text.set_value
      target:
        entity_id: input_text.erv_fan_request_room
      data:
        value: "max|Humidity boost requested"
    - delay: "00:30:00"
    - service: input_text.set_value
      target:
        entity_id: input_text.erv_fan_request_room
      data:
        value: "none"

# Filter replacement reminder
- alias: "ERV Filter Reminder"
  trigger:
    - platform: numeric_state
      entity_id: sensor.house_erv_filter_life_remaining
      below: 14  # 2 weeks
  action:
    - service: notify.notify
      data:
        title: "ERV Filter Reminder"
        message: "ERV filter has {{ states('sensor.house_erv_filter_life_remaining') }} days remaining"
```

## API Endpoints

The web server exposes:
- `GET /` - Web UI
- `GET /json` - All sensor values as JSON
- Static files: `/style.css`, `/app.js`, `/erv-cutaway.webp`

## Troubleshooting

### Communication Errors
- Check RS485 wiring (D+ and D- may be labeled A and B, where A=D- and B=D+)
- Verify baud rate is 38400
- Try adding/removing termination resistor
- Ensure good GND connection

### Web UI Not Loading
- Check device IP address
- Verify web_server is enabled in YAML
- Check browser console for errors

### Sensors Not Updating
- Verify ERV is powered on
- Check RS485 connections
- Look for alignment errors in ESPHome logs

## Project Structure

```
erg-project/
├── house-erv.yaml          # Main ESPHome configuration
├── secrets.yaml            # Credentials template - replace with your own values (never commit real secrets)
├── README.md               # This file
└── www/                    # Web UI static files
    ├── index.html          # Main page
    ├── style.css           # Styles and animations
    ├── app.js              # Real-time data updates
    └── erv-cutaway.webp    # ERV cutaway image
```

## Credits

- **ERV Protocol**: [nspitko/broan_erv_uart](https://github.com/nspitko/broan_erv_uart)
- **Protocol Documentation**: [Reverse Engineering an ERV](https://spitko.net/2025/08/08/Reverse-Engineering-an-ERV/)
- **Hardware**: Waveshare ESP32-S3-Relay-6CH
- **ERV**: Broan-Nutone B130H80RS

## License

MIT License - See LICENSE file

## Contributing

Feel free to open issues or PRs for:
- Additional ERV model support
- New sensor readings
- Web UI improvements
- Smart feature additions
