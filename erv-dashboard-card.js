/*
 * ERV Dashboard Card for Home Assistant (HACS / Marketplace)
 * Self-contained: the full dashboard (markup, styles, logic) is embedded in
 * this file, so there are no external files, paths, or iframes to fail.
 * Entity states and service calls go directly through the card's hass object.
 *
 * Usage in a dashboard (Manual card):
 *   type: custom:erv-dashboard-card
 */
const DASHBOARD_CSS = `/* ==================== THEMES ==================== */
:root, [data-theme="dark"] {
  --bg-gradient: linear-gradient(135deg,#1a1a2e 0%,#16213e 100%);
  --bg-panel: rgba(255,255,255,0.05); --bg-panel-solid:#1a1a2e; --bg-image:#0d0d1a;
  --bg-label: rgba(13,13,26,0.9); --text:#e0e0e0; --text-dim:rgba(224,224,224,0.7);
  --accent:#4fc3f7; --border:rgba(255,255,255,0.2); --border-soft:rgba(255,255,255,0.1);
  --shadow:rgba(0,0,0,0.3); --input-bg:rgba(255,255,255,0.1);
  --supply:#42a5f5; --exhaust:#ffa726; --success:#66bb6a; --warning:#ffa726; --error:#ef5350;
  --core:rgba(156,39,176,0.9);
}
[data-theme="light"] {
  --bg-gradient:linear-gradient(135deg,#e3f2fd 0%,#f5f5f5 100%);
  --bg-panel:rgba(255,255,255,0.75); --bg-panel-solid:#ffffff; --bg-image:#ffffff;
  --bg-label:rgba(255,255,255,0.92); --text:#1a1a2e; --text-dim:rgba(26,26,46,0.65);
  --accent:#0277bd; --border:rgba(0,0,0,0.2); --border-soft:rgba(0,0,0,0.1);
  --shadow:rgba(0,0,0,0.15); --input-bg:rgba(0,0,0,0.05);
  --supply:#1e88e5; --exhaust:#fb8c00; --success:#43a047; --warning:#f57c00; --error:#e53935;
  --core:rgba(126,47,142,0.9);
}
* { margin:0; padding:0; box-sizing:border-box; }
body { font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;
  background:var(--bg-gradient); color:var(--text); min-height:100vh; padding:14px; }
.container { max-width:1400px; margin:0 auto; }

/* ==================== HEADER ==================== */
header { display:flex; justify-content:space-between; align-items:center; margin-bottom:18px;
  padding:14px 20px; background:var(--bg-panel); border-radius:15px; }
header h1 { font-size:1.5em; display:flex; align-items:center; gap:10px; color:var(--accent); }
header h1 i { animation:spin 3s linear infinite; }
@keyframes spin { from{transform:rotate(0)} to{transform:rotate(360deg)} }
.header-actions { display:flex; align-items:center; gap:10px; }
.icon-btn { background:var(--input-bg); border:1px solid var(--border); color:var(--text);
  width:38px; height:38px; border-radius:10px; font-size:1.2em; cursor:pointer; }
.status-badge { display:flex; align-items:center; gap:8px; padding:8px 16px;
  background:var(--input-bg); border-radius:25px; font-size:0.85em; }
.status-dot { width:10px; height:10px; border-radius:50%; background:var(--warning); animation:pulse 2s infinite; }
.status-badge.running .status-dot { background:var(--success); }
.status-badge.stopped .status-dot { background:var(--supply); }
.status-badge.error .status-dot { background:var(--error); }
@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }

.ha-notice { display:none; padding:12px 16px; margin-bottom:14px; border-radius:10px;
  background:var(--error); color:#fff; font-size:0.9em; }

/* ==================== LAYOUT ==================== */
.main-content { display:grid; grid-template-columns:2fr 1fr; gap:20px; margin-bottom:20px; }
@media (max-width:1024px){ .main-content{ grid-template-columns:1fr; } }
.panel-section { background:var(--bg-panel); border-radius:15px; padding:16px; margin-bottom:16px; }
.panel-section h2 { font-size:1.05em; margin-bottom:12px; display:flex; align-items:center; gap:8px; color:var(--accent); }
.drag-handle { cursor:grab; opacity:0.4; }
.panel-section.dragging { opacity:0.5; border:2px dashed var(--accent); }
.hint { font-size:0.65em; font-weight:normal; opacity:0.5; margin-left:auto; }

/* ==================== ERV IMAGE ==================== */
.erv-visualization { background:var(--bg-panel); border-radius:20px; padding:14px; }
.image-container { position:relative; width:100%; border-radius:15px; overflow:hidden; background:var(--bg-image); }
.erv-image { width:100%; height:auto; display:block; }
.airflow-overlay { position:absolute; inset:0; pointer-events:none; }
.airflow-path { position:absolute; opacity:0; transition:opacity 0.5s; }
.airflow-path.active { opacity:1; }
.supply-path { top:25%; left:5%; width:90%; height:30px; }
.supply-path .air-particle { position:absolute; width:20px; height:20px;
  background:radial-gradient(circle,var(--supply),#1e88e5); border-radius:50%;
  box-shadow:0 0 10px var(--supply),0 0 20px var(--supply); animation:flowRight 3s linear infinite; }
.supply-path .air-particle:nth-child(2){animation-delay:0.6s} .supply-path .air-particle:nth-child(3){animation-delay:1.2s}
.supply-path .air-particle:nth-child(4){animation-delay:1.8s} .supply-path .air-particle:nth-child(5){animation-delay:2.4s}
@keyframes flowRight { 0%{left:0%;transform:translateY(-50%) scale(0.8);opacity:0} 10%{opacity:1} 90%{opacity:1}
  100%{left:100%;transform:translateY(-50%) scale(1.2);opacity:0} }
.exhaust-path { bottom:25%; right:5%; width:90%; height:30px; }
.exhaust-path .air-particle { position:absolute; width:20px; height:20px;
  background:radial-gradient(circle,var(--exhaust),#fb8c00); border-radius:50%;
  box-shadow:0 0 10px var(--exhaust),0 0 20px var(--exhaust); animation:flowLeft 3s linear infinite; }
.exhaust-path .air-particle:nth-child(2){animation-delay:0.6s} .exhaust-path .air-particle:nth-child(3){animation-delay:1.2s}
.exhaust-path .air-particle:nth-child(4){animation-delay:1.8s} .exhaust-path .air-particle:nth-child(5){animation-delay:2.4s}
@keyframes flowLeft { 0%{right:0%;transform:translateY(-50%) scale(0.8);opacity:0} 10%{opacity:1} 90%{opacity:1}
  100%{right:100%;transform:translateY(-50%) scale(1.2);opacity:0} }

.sensor-label { position:absolute; display:flex; align-items:center; gap:10px; padding:10px 14px;
  background:var(--bg-label); border-radius:12px; border:2px solid; box-shadow:0 4px 15px var(--shadow); }
.supply-label { top:10%; left:5%; border-color:var(--supply); }
.exhaust-label { bottom:10%; right:5%; border-color:var(--exhaust); }
.label-icon { width:36px; height:36px; display:flex; align-items:center; justify-content:center;
  border-radius:10px; font-size:1.3em; }
.supply-label .label-icon { background:rgba(66,165,245,0.2); color:var(--supply); }
.exhaust-label .label-icon { background:rgba(255,167,38,0.2); color:var(--exhaust); }
.label-title { font-size:0.7em; text-transform:uppercase; letter-spacing:1px; opacity:0.7; }
.label-value { font-size:1.2em; font-weight:bold; }
.supply-label .label-value { color:var(--supply); } .exhaust-label .label-value { color:var(--exhaust); }
.label-subvalue { font-size:0.8em; opacity:0.8; }
.temp-label { position:absolute; display:flex; align-items:center; gap:6px; padding:6px 10px;
  background:var(--bg-label); border-radius:8px; font-size:0.85em; }
.temp-intake { top:45%; left:3%; color:var(--supply); }
.temp-exhaust { bottom:45%; right:3%; color:var(--exhaust); }
.core-label { position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); display:flex;
  align-items:center; gap:8px; padding:8px 14px; background:var(--core); color:#fff;
  border-radius:10px; font-weight:bold; font-size:0.85em; }
.efficiency-badge { position:absolute; top:3%; right:3%; display:flex; align-items:center; gap:6px;
  padding:6px 12px; background:var(--core); color:#fff; border-radius:10px; font-size:0.8em; font-weight:600; }

/* ==================== SIDE PANEL ==================== */
.side-panel { display:flex; flex-direction:column; }
.control-group { margin-bottom:12px; }
.control-group label { display:block; margin-bottom:6px; font-size:0.85em; opacity:0.9; }
.control-select { width:100%; padding:8px; background:var(--input-bg); border:1px solid var(--border);
  border-radius:8px; color:var(--text); font-size:0.9em; }
.control-select option { background:var(--bg-panel-solid); }
.control-slider { width:100%; height:6px; border-radius:3px; background:var(--border); -webkit-appearance:none; }
.control-slider::-webkit-slider-thumb { -webkit-appearance:none; width:18px; height:18px; border-radius:50%;
  background:var(--accent); cursor:pointer; }
.toggle-label { display:flex; align-items:center; gap:10px; cursor:pointer; font-size:0.9em; }
.toggle-input { display:none; }
.toggle-slider { position:relative; width:46px; height:24px; background:var(--border); border-radius:12px; flex-shrink:0; }
.toggle-slider:before { content:""; position:absolute; width:18px; height:18px; border-radius:50%;
  background:#fff; top:3px; left:3px; transition:0.3s; }
.toggle-input:checked + .toggle-slider { background:var(--accent); }
.toggle-input:checked + .toggle-slider:before { transform:translateX(22px); }
.btn { width:100%; padding:10px; border:none; border-radius:8px; font-size:0.9em; font-weight:600;
  cursor:pointer; display:flex; align-items:center; justify-content:center; gap:8px; margin-top:8px; }
.btn-warning { background:linear-gradient(135deg,#ffa726,#fb8c00); color:#fff; }
.btn-boost { background:linear-gradient(135deg,#ef5350,#d32f2f); color:#fff; }
.btn-secondary { background:var(--input-bg); color:var(--text); border:1px solid var(--border); }
.btn-small { width:auto; padding:6px 14px; font-size:0.8em; }

.metrics-grid { display:grid; grid-template-columns:1fr 1fr; gap:10px; }
.metric-card { display:flex; align-items:center; gap:10px; padding:10px; background:var(--input-bg);
  border-radius:10px; cursor:grab; }
.metric-card.dragging { opacity:0.4; }
.metric-icon { width:34px; height:34px; display:flex; align-items:center; justify-content:center;
  border-radius:10px; font-size:1.1em; flex-shrink:0; }
.metric-icon.power{background:rgba(255,193,7,0.2);color:#ffc107} .metric-icon.energy{background:rgba(76,175,80,0.2);color:#4caf50}
.metric-icon.cost{background:rgba(0,188,212,0.2);color:#00bcd4} .metric-icon.airflow{background:rgba(33,150,243,0.2);color:#2196f3}
.metric-icon.wifi{background:rgba(156,39,176,0.2);color:#9c27b0}
.metric-value { font-size:1em; font-weight:bold; }
.metric-label { font-size:0.7em; opacity:0.7; }

.filter-bar { width:100%; height:26px; background:var(--input-bg); border-radius:13px; overflow:hidden; margin-bottom:8px; }
.filter-bar-fill { height:100%; background:linear-gradient(90deg,#66bb6a,#9ccc65 50%,#ffa726 75%,#ef5350);
  border-radius:13px; transition:width 0.5s; }
.filter-info { text-align:center; font-size:0.85em; margin-bottom:8px; }
.filter-prediction { display:flex; align-items:center; justify-content:center; gap:6px; font-size:0.8em;
  padding:6px; background:var(--input-bg); border-radius:8px; }

.info-list { display:flex; flex-direction:column; gap:6px; }
.info-item { display:flex; justify-content:space-between; gap:8px; padding:6px 0; border-bottom:1px solid var(--border-soft); }
.info-item:last-child { border-bottom:none; }
.info-label { opacity:0.7; font-size:0.85em; }
.info-value { font-weight:600; color:var(--accent); text-align:right; font-size:0.85em; }

/* ==================== TRENDS ==================== */
.trends-section { margin-bottom:20px; }
.charts-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(280px,1fr)); gap:14px; }
.chart-box { background:var(--input-bg); border-radius:10px; padding:10px; }
.chart-title { font-size:0.8em; margin-bottom:6px; opacity:0.8; text-align:center; }
.chart-box canvas { width:100%; height:auto; }

footer { text-align:center; padding:14px; opacity:0.7; font-size:0.8em; display:flex; flex-direction:column;
  align-items:center; gap:8px; }
@media (max-width:768px){ .metrics-grid{grid-template-columns:1fr} header{flex-direction:column;gap:10px} }`;

const DASHBOARD_HTML = `<div class="container">
  <div class="ha-notice" id="ha-notice"></div>

  <header>
    <h1><i class="mdi mdi-fan"></i> House ERV</h1>
    <div class="header-actions">
      <div class="status-badge" id="status-badge"><span class="status-dot"></span><span id="status-text">Connecting...</span></div>
      <button id="theme-toggle" class="icon-btn" title="Toggle theme"><i class="mdi mdi-white-balance-sunny" id="theme-icon"></i></button>
    </div>
  </header>

  <div class="main-content">
    <div class="erv-visualization">
      <div class="image-container">
        <img src="erv-cutaway.webp" alt="ERV Cutaway" class="erv-image">
        <div class="airflow-overlay">
          <div class="airflow-path supply-path" id="supply-path">
            <div class="air-particle"></div><div class="air-particle"></div><div class="air-particle"></div>
            <div class="air-particle"></div><div class="air-particle"></div>
          </div>
          <div class="airflow-path exhaust-path" id="exhaust-path">
            <div class="air-particle"></div><div class="air-particle"></div><div class="air-particle"></div>
            <div class="air-particle"></div><div class="air-particle"></div>
          </div>
        </div>
        <div class="sensor-label supply-label">
          <div class="label-icon"><i class="mdi mdi-arrow-top-right"></i></div>
          <div><div class="label-title">Supply Air</div>
            <div class="label-value"><span id="supply-cfm">--</span> CFM</div>
            <div class="label-subvalue"><span id="supply-rpm">--</span> RPM</div></div>
        </div>
        <div class="sensor-label exhaust-label">
          <div class="label-icon"><i class="mdi mdi-arrow-bottom-left"></i></div>
          <div><div class="label-title">Exhaust Air</div>
            <div class="label-value"><span id="exhaust-cfm">--</span> CFM</div>
            <div class="label-subvalue"><span id="exhaust-rpm">--</span> RPM</div></div>
        </div>
        <div class="temp-label temp-intake"><i class="mdi mdi-thermometer"></i><span id="temp-intake">--°C</span></div>
        <div class="temp-label temp-exhaust"><i class="mdi mdi-thermometer"></i><span id="temp-exhaust">--°C</span></div>
        <div class="core-label"><i class="mdi mdi-heat-wave"></i><span>Δ <span id="temp-delta">--</span>°C</span></div>
        <div class="efficiency-badge"><i class="mdi mdi-leaf"></i><span>Heat Reclaim <span id="heat-efficiency">--</span>%</span></div>
      </div>
    </div>

    <div class="side-panel" id="side-panel">
      <div class="panel-section" id="section-controls">
        <h2><span class="drag-handle mdi mdi-drag-vertical"></span><i class="mdi mdi-tune"></i> Controls</h2>
        <div class="control-group"><label>Fan Mode</label>
          <select id="fan-mode" class="control-select">
            <option value="off">Off</option><option value="min">Min</option><option value="max">Max</option>
            <option value="manual">Manual</option><option value="auto">Auto</option>
            <option value="int">Intermittent</option><option value="humidity">Humidity</option><option value="turbo">Turbo</option>
          </select></div>
        <div class="control-group"><label>Fan Speed: <span id="fan-speed-value">--</span>%</label>
          <input type="range" id="fan-speed" class="control-slider" min="0" max="100" value="50"></div>
        <div class="control-group"><label class="toggle-label">
          <input type="checkbox" id="humidity-control" class="toggle-input"><span class="toggle-slider"></span>
          Humidity Control</label></div>
        <div class="control-group" id="humidity-setpoint-group" style="display:none">
          <label>Humidity Setpoint: <span id="humidity-setpoint-value">--</span>%</label>
          <input type="range" id="humidity-setpoint" class="control-slider" min="30" max="55" value="45"></div>
        <button id="filter-reset-btn" class="btn btn-warning"><i class="mdi mdi-air-filter"></i> Reset Filter</button>
        <button id="boost-btn" class="btn btn-boost"><i class="mdi mdi-fan-fast"></i> Boost (30 min)</button>
      </div>

      <div class="panel-section" id="section-metrics">
        <h2><span class="drag-handle mdi mdi-drag-vertical"></span><i class="mdi mdi-chart-line"></i> Live Metrics</h2>
        <div class="metrics-grid" id="metrics-grid">
          <div class="metric-card" id="metric-power" draggable="true">
            <div class="metric-icon power"><i class="mdi mdi-lightning-bolt"></i></div>
            <div><div class="metric-value"><span id="power">--</span> W</div><div class="metric-label">Power Draw</div></div></div>
          <div class="metric-card" id="metric-energy" draggable="true">
            <div class="metric-icon energy"><i class="mdi mdi-chart-areaspline"></i></div>
            <div><div class="metric-value"><span id="energy-total">--</span> kWh</div><div class="metric-label">Energy</div></div></div>
          <div class="metric-card" id="metric-cost" draggable="true">
            <div class="metric-icon cost"><i class="mdi mdi-currency-usd"></i></div>
            <div><div class="metric-value">$<span id="energy-cost">--</span></div><div class="metric-label">Energy Cost</div></div></div>
          <div class="metric-card" id="metric-airflow" draggable="true">
            <div class="metric-icon airflow"><i class="mdi mdi-air-filter"></i></div>
            <div><div class="metric-value"><span id="total-cfm">--</span> CFM</div><div class="metric-label">Total Airflow</div></div></div>
          <div class="metric-card" id="metric-wifi" draggable="true">
            <div class="metric-icon wifi"><i class="mdi mdi-wifi"></i></div>
            <div><div class="metric-value"><span id="wifi-signal">--</span> dB</div><div class="metric-label">WiFi Signal</div></div></div>
        </div>
      </div>

      <div class="panel-section" id="section-filter">
        <h2><span class="drag-handle mdi mdi-drag-vertical"></span><i class="mdi mdi-air-filter"></i> Filter</h2>
        <div class="filter-bar"><div class="filter-bar-fill" id="filter-bar-fill"></div></div>
        <div class="filter-info"><span id="filter-percentage">--</span>% remaining (<span id="filter-days">--</span> days) | <span id="filter-status">--</span></div>
        <div class="filter-prediction"><i class="mdi mdi-calendar-clock"></i> Predicted replacement: <span id="filter-prediction">Collecting data...</span></div>
      </div>

      <div class="panel-section" id="section-diagnostics">
        <h2><span class="drag-handle mdi mdi-drag-vertical"></span><i class="mdi mdi-stethoscope"></i> Diagnostics</h2>
        <div class="info-list">
          <div class="info-item"><span class="info-label">Overall:</span><span class="info-value" id="diagnostic-status">--</span></div>
          <div class="info-item"><span class="info-label">Fan Health:</span><span class="info-value" id="fan-health">--</span></div>
          <div class="info-item"><span class="info-label">Balance:</span><span class="info-value"><span id="airflow-imbalance">--</span>% (<span id="balance-status">--</span>)</span></div>
          <div class="info-item"><span class="info-label">Supply CFM/RPM:</span><span class="info-value" id="supply-eff">--</span></div>
          <div class="info-item"><span class="info-label">Exhaust CFM/RPM:</span><span class="info-value" id="exhaust-eff">--</span></div>
          <div class="info-item"><span class="info-label">Fault / Warning:</span><span class="info-value"><span id="fault-status">--</span> / <span id="warning-status">--</span></span></div>
        </div>
      </div>

      <div class="panel-section" id="section-runtime">
        <h2><span class="drag-handle mdi mdi-drag-vertical"></span><i class="mdi mdi-timer"></i> Runtime</h2>
        <div class="info-list">
          <div class="info-item"><span class="info-label">Total:</span><span class="info-value"><span id="run-total">--</span> h</span></div>
          <div class="info-item"><span class="info-label">Min / Max:</span><span class="info-value"><span id="run-min">--</span> / <span id="run-max">--</span> h</span></div>
          <div class="info-item"><span class="info-label">Turbo / Manual:</span><span class="info-value"><span id="run-turbo">--</span> / <span id="run-manual">--</span> h</span></div>
          <div class="info-item"><span class="info-label">Auto / Humidity:</span><span class="info-value"><span id="run-auto">--</span> / <span id="run-humidity">--</span> h</span></div>
          <div class="info-item"><span class="info-label">Intermittent / Off:</span><span class="info-value"><span id="run-int">--</span> / <span id="run-off">--</span> h</span></div>
        </div>
        <button id="reset-counters-btn" class="btn btn-secondary"><i class="mdi mdi-restart"></i> Reset Counters</button>
      </div>

      <div class="panel-section" id="section-system">
        <h2><span class="drag-handle mdi mdi-drag-vertical"></span><i class="mdi mdi-information"></i> System</h2>
        <div class="info-list">
          <div class="info-item"><span class="info-label">Model:</span><span class="info-value" id="erv-model">--</span></div>
          <div class="info-item"><span class="info-label">Firmware:</span><span class="info-value" id="erv-firmware">--</span></div>
          <div class="info-item"><span class="info-label">Active Mode:</span><span class="info-value" id="active-mode">--</span></div>
        </div>
      </div>
    </div>
  </div>

  <div class="panel-section trends-section">
    <h2><i class="mdi mdi-chart-timeline-variant"></i> Trends <span class="hint">~6h, 1-min averages, stored in this browser</span></h2>
    <div class="charts-grid">
      <div class="chart-box"><div class="chart-title">Airflow (CFM)</div><canvas id="chart-cfm" width="340" height="140"></canvas></div>
      <div class="chart-box"><div class="chart-title">Temperatures (°C)</div><canvas id="chart-temps" width="340" height="140"></canvas></div>
      <div class="chart-box"><div class="chart-title">Power (W)</div><canvas id="chart-power" width="340" height="140"></canvas></div>
    </div>
  </div>

  <footer>
    <span>House ERV Dashboard | Runs inside Home Assistant</span>
    <button id="layout-reset" class="btn btn-secondary btn-small"><i class="mdi mdi-restore"></i> Reset Layout</button>
  </footer>
</div>`;

/* ==================== ENTITY IDs (edit if HA assigned different ones) ==================== */
const ENT = {
  supply_cfm: 'sensor.supply_fan_cfm', supply_rpm: 'sensor.supply_fan_rpm',
  exhaust_cfm: 'sensor.exhaust_fan_cfm', exhaust_rpm: 'sensor.exhaust_fan_rpm',
  temp_intake: 'sensor.intake_temperature', temp_exhaust: 'sensor.exhaust_temperature',
  temp_delta: 'sensor.temperature_delta', power: 'sensor.erv_power_draw',
  energy_total: 'sensor.erv_energy_total', energy_cost: 'sensor.energy_cost',
  total_cfm: 'sensor.total_airflow_cfm', wifi: 'sensor.wifi_signal',
  filter_life: 'sensor.filter_life_remaining', filter_pct: 'sensor.filter_life_percentage',
  heat_eff: 'sensor.heat_recovery_efficiency', imbalance: 'sensor.airflow_imbalance',
  supply_eff: 'sensor.supply_cfm_per_rpm', exhaust_eff: 'sensor.exhaust_cfm_per_rpm',
  run_total: 'sensor.run_time_total', run_min: 'sensor.run_time_min', run_max: 'sensor.run_time_max',
  run_turbo: 'sensor.run_time_turbo', run_manual: 'sensor.run_time_manual', run_auto: 'sensor.run_time_auto',
  run_humidity: 'sensor.run_time_humidity', run_int: 'sensor.run_time_intermittent', run_off: 'sensor.run_time_off',
  erv_status: 'sensor.erv_status', model: 'sensor.erv_model', firmware: 'sensor.erv_firmware',
  active_mode: 'sensor.erv_active_mode', fault: 'sensor.erv_fault_code', warning: 'sensor.erv_warning_code',
  filter_status: 'sensor.filter_status', balance_status: 'sensor.airflow_balance_status',
  fan_health: 'sensor.fan_health', diagnostic: 'sensor.diagnostic_status',
  fan_mode: 'select.fan_mode', fan_speed: 'number.fan_speed',
  humidity_control: 'switch.humidity_control', humidity_setpoint: 'number.humidity_setpoint',
  btn_filter_reset: 'button.reset_filter_life', btn_boost: 'button.boost_mode_30_min',
  btn_reset_counters: 'button.reset_energy_and_runtime'
};

const CONFIG = { updateInterval: 2000, trendsMaxPoints: 360,
  trendsKey: 'erv_ha_trends', filterLogKey: 'erv_ha_filter_log', themeKey: 'erv_ha_theme',
  layoutSectionsKey: 'erv_ha_layout_sections', layoutMetricsKey: 'erv_ha_layout_metrics' };

let trends = [], filterLog = [], currentMinuteBucket = null, updateTimer = null, hass = null;

function state(key) {
  if (!hass) return null;
  const el = hass.states[ENT[key]];
  return el ? el.state : null;
}
function num(key) { const v = parseFloat(state(key)); return isNaN(v) ? null : v; }
function txt(key) { const v = state(key); return (v === null || v === undefined || v === 'unknown' || v === 'unavailable') ? null : v; }

/* ==================== INIT ==================== */
function initDashboard() {
  initTheme(); initLayout(); initControls(); loadTrends(); loadFilterLog();
  document.getElementById('status-text').textContent = 'Connected to Home Assistant';
  updateDashboard();
  updateTimer = setInterval(() => updateDashboard(), CONFIG.updateInterval);
}

/* ==================== DASHBOARD UPDATE ==================== */
function updateDashboard() {
  if (!hass) return;
  setText('supply-cfm', fmt(num('supply_cfm'), 0));
  setText('supply-rpm', fmt(num('supply_rpm'), 0));
  setText('exhaust-cfm', fmt(num('exhaust_cfm'), 0));
  setText('exhaust-rpm', fmt(num('exhaust_rpm'), 0));
  setText('temp-intake', fmtTemp(num('temp_intake')));
  setText('temp-exhaust', fmtTemp(num('temp_exhaust')));
  setText('temp-delta', fmt(num('temp_delta'), 1));
  setText('heat-efficiency', fmt(num('heat_eff'), 0));
  setText('power', fmt(num('power'), 1));
  setText('energy-total', fmt(num('energy_total'), 3));
  setText('energy-cost', fmt(num('energy_cost'), 2));
  setText('total-cfm', fmt(num('total_cfm'), 0));
  setText('wifi-signal', fmt(num('wifi'), 0));

  const filterPct = num('filter_pct') || 0;
  setText('filter-percentage', fmt(filterPct, 0));
  setText('filter-days', fmt(num('filter_life'), 0));
  setText('filter-status', txt('filter_status') || '--');
  document.getElementById('filter-bar-fill').style.width = Math.min(100, Math.max(0, filterPct)) + '%';

  const sc = num('supply_cfm') || 0, ec = num('exhaust_cfm') || 0;
  const sr = num('supply_rpm') || 0, er = num('exhaust_rpm') || 0;
  const running = sr > 0 || er > 0;
  const imb = num('imbalance') ?? (((sc + ec) / 2 < 1) ? 0 : (sc - ec) / ((sc + ec) / 2) * 100);
  setText('airflow-imbalance', fmt(imb, 1));
  setText('balance-status', txt('balance_status') || '--');
  setText('fan-health', txt('fan_health') || '--');
  setText('supply-eff', fmt(num('supply_eff') ?? (sr > 1 ? sc / sr : null), 3));
  setText('exhaust-eff', fmt(num('exhaust_eff') ?? (er > 1 ? ec / er : null), 3));
  setText('fault-status', txt('fault') || 'OK');
  setText('warning-status', txt('warning') || 'OK');
  setText('diagnostic-status', txt('diagnostic') || '--');

  setText('run-total', fmt(num('run_total'), 2)); setText('run-min', fmt(num('run_min'), 2));
  setText('run-max', fmt(num('run_max'), 2)); setText('run-turbo', fmt(num('run_turbo'), 2));
  setText('run-manual', fmt(num('run_manual'), 2)); setText('run-auto', fmt(num('run_auto'), 2));
  setText('run-humidity', fmt(num('run_humidity'), 2)); setText('run-int', fmt(num('run_int'), 2));
  setText('run-off', fmt(num('run_off'), 2));

  setText('erv-model', txt('model') || '--');
  setText('erv-firmware', txt('firmware') || '--');
  setText('active-mode', txt('active_mode') || '--');

  updateERVStatus(running);
  syncControls();
  recordTrendPoint(); recordFilterPoint(); drawAllCharts(); updateFilterPrediction();
}

function updateERVStatus(running) {
  const badge = document.getElementById('status-badge');
  badge.className = 'status-badge ' + (running ? 'running' : 'stopped');
  document.getElementById('status-text').textContent = running ? 'ERV Running' : 'ERV Standby';
  document.getElementById('supply-path').classList.toggle('active', running);
  document.getElementById('exhaust-path').classList.toggle('active', running);
}

function syncControls() {
  const mode = txt('fan_mode');
  const sel = document.getElementById('fan-mode');
  if (mode && sel && document.activeElement !== sel) sel.value = mode;
  const speed = num('fan_speed');
  const slider = document.getElementById('fan-speed');
  if (speed !== null && slider && document.activeElement !== slider) {
    slider.value = speed; setText('fan-speed-value', fmt(speed, 0));
  }
  const hc = state('humidity_control');
  if (hc !== null) {
    const on = hc === 'on' || hc === true || hc === '1';
    const cb = document.getElementById('humidity-control');
    if (cb && document.activeElement !== cb) { cb.checked = on; toggleHumiditySetpoint(on); }
  }
  const hs = num('humidity_setpoint');
  const hslider = document.getElementById('humidity-setpoint');
  if (hs !== null && hslider && document.activeElement !== hslider) {
    hslider.value = hs; setText('humidity-setpoint-value', fmt(hs, 0));
  }
}

function setText(id, value) { const el = document.getElementById(id); if (el) el.textContent = value; }
function fmt(v, d = 0) { return (v === null || v === undefined || isNaN(v)) ? '--' : Number(v).toFixed(d); }
function fmtTemp(v) { return (v === null || v === undefined || isNaN(v)) ? '--°C' : Number(v).toFixed(1) + '°C'; }
function toggleHumiditySetpoint(show) { document.getElementById('humidity-setpoint-group').style.display = show ? 'block' : 'none'; }

/* ==================== CONTROLS (via Home Assistant services) ==================== */
function initControls() {
  document.getElementById('fan-mode').addEventListener('change', e =>
    callService('select', 'select_option', { entity_id: ENT.fan_mode, option: e.target.value }));
  const fs = document.getElementById('fan-speed');
  fs.addEventListener('input', e => setText('fan-speed-value', e.target.value));
  fs.addEventListener('change', e =>
    callService('number', 'set_value', { entity_id: ENT.fan_speed, value: Number(e.target.value) }));
  document.getElementById('humidity-control').addEventListener('change', e => {
    callService('switch', e.target.checked ? 'turn_on' : 'turn_off', { entity_id: ENT.humidity_control });
    toggleHumiditySetpoint(e.target.checked);
  });
  const hs = document.getElementById('humidity-setpoint');
  hs.addEventListener('input', e => setText('humidity-setpoint-value', e.target.value));
  hs.addEventListener('change', e =>
    callService('number', 'set_value', { entity_id: ENT.humidity_setpoint, value: Number(e.target.value) }));
  document.getElementById('filter-reset-btn').addEventListener('click', () => {
    if (confirm('Reset filter life to default (90 days)?'))
      callService('button', 'press', { entity_id: ENT.btn_filter_reset });
  });
  document.getElementById('boost-btn').addEventListener('click', () => {
    if (confirm('Activate boost mode for 30 minutes?'))
      callService('button', 'press', { entity_id: ENT.btn_boost });
  });
  document.getElementById('reset-counters-btn').addEventListener('click', () => {
    if (confirm('Reset energy and runtime counters?'))
      callService('button', 'press', { entity_id: ENT.btn_reset_counters });
  });
}
function callService(domain, service, data) {
  if (!hass) { notify('Not connected to Home Assistant', 'error'); return; }
  hass.callService(domain, service, data).then(() => notify('Command sent', 'success'))
    .catch(err => notify('Command failed: ' + err, 'error'));
}

/* ==================== THEME ==================== */
function initTheme() {
  applyTheme(localStorage.getItem(CONFIG.themeKey) || 'dark');
  document.getElementById('theme-toggle').addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next); localStorage.setItem(CONFIG.themeKey, next); drawAllCharts();
  });
}
function applyTheme(t) {
  document.documentElement.setAttribute('data-theme', t);
  document.getElementById('theme-icon').className = t === 'dark' ? 'mdi mdi-white-balance-sunny' : 'mdi mdi-weather-night';
}

/* ==================== DRAGGABLE LAYOUT ==================== */
function initLayout() {
  makeSortable(document.getElementById('side-panel'), ':scope > .panel-section', CONFIG.layoutSectionsKey, 'y');
  makeSortable(document.getElementById('metrics-grid'), ':scope > .metric-card', CONFIG.layoutMetricsKey, 'x');
  document.getElementById('layout-reset').addEventListener('click', () => {
    localStorage.removeItem(CONFIG.layoutSectionsKey); localStorage.removeItem(CONFIG.layoutMetricsKey);
    location.reload();
  });
}
function makeSortable(container, selector, key, axis) {
  if (!container) return;
  const items = () => Array.from(container.querySelectorAll(selector));
  JSON.parse(localStorage.getItem(key) || '[]').forEach(id => {
    const el = document.getElementById(id); if (el && el.parentElement === container) container.appendChild(el);
  });
  let dragged = null;
  items().forEach(item => {
    if (item.classList.contains('panel-section')) {
      item.addEventListener('mousedown', e => { item.draggable = !e.target.closest('input,select,button,label'); });
    }
    item.addEventListener('dragstart', e => { dragged = item; item.classList.add('dragging'); e.dataTransfer.effectAllowed = 'move'; });
    item.addEventListener('dragend', () => {
      item.classList.remove('dragging'); item.draggable = false; dragged = null;
      localStorage.setItem(key, JSON.stringify(items().map(el => el.id).filter(Boolean)));
    });
  });
  container.addEventListener('dragover', e => {
    e.preventDefault(); if (!dragged) return;
    const after = getAfter(container, selector, e.clientX, e.clientY, axis);
    if (after == null) container.appendChild(dragged);
    else if (after !== dragged) container.insertBefore(dragged, after);
  });
}
function getAfter(container, selector, x, y, axis) {
  const els = Array.from(container.querySelectorAll(selector)).filter(el => !el.classList.contains('dragging'));
  return els.reduce((closest, child) => {
    const box = child.getBoundingClientRect();
    const offset = axis === 'y' ? y - box.top : x - box.left;
    return (offset < 0 && offset > closest.offset) ? { offset, element: child } : closest;
  }, { offset: -Infinity, element: null }).element;
}

/* ==================== TRENDS ==================== */
function loadTrends() { try { trends = JSON.parse(localStorage.getItem(CONFIG.trendsKey) || '[]'); } catch { trends = []; } }
function recordTrendPoint() {
  const point = { t: Date.now(), cfm: num('total_cfm') ?? 0, tempIn: num('temp_intake'), tempEx: num('temp_exhaust'), power: num('power') };
  const minute = Math.floor(point.t / 60000);
  if (currentMinuteBucket === minute && trends.length) trends[trends.length - 1] = point;
  else {
    currentMinuteBucket = minute; trends.push(point);
    if (trends.length > CONFIG.trendsMaxPoints) trends = trends.slice(-CONFIG.trendsMaxPoints);
    localStorage.setItem(CONFIG.trendsKey, JSON.stringify(trends));
  }
}
function drawAllCharts() {
  const accent = getComputedStyle(document.documentElement).getPropertyValue('--supply').trim() || '#42a5f5';
  drawChart(document.getElementById('chart-cfm'), [{ key: 'cfm', color: accent, label: 'Total CFM' }]);
  drawChart(document.getElementById('chart-temps'), [{ key: 'tempIn', color: '#42a5f5', label: 'Intake' }, { key: 'tempEx', color: '#ffa726', label: 'Exhaust' }]);
  drawChart(document.getElementById('chart-power'), [{ key: 'power', color: '#66bb6a', label: 'Power' }]);
}
function drawChart(canvas, series) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d'), W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);
  const styles = getComputedStyle(document.documentElement);
  const textColor = styles.getPropertyValue('--text-dim').trim() || '#888';
  const gridColor = styles.getPropertyValue('--border-soft').trim() || 'rgba(128,128,128,0.2)';
  if (!trends.length) { ctx.fillStyle = textColor; ctx.textAlign = 'center'; ctx.fillText('Collecting data...', W / 2, H / 2); return; }
  const vals = []; series.forEach(s => trends.forEach(p => { if (p[s.key] != null && !isNaN(p[s.key])) vals.push(p[s.key]); }));
  if (!vals.length) return;
  let min = Math.min(...vals), max = Math.max(...vals);
  if (min === max) { min -= 1; max += 1; }
  const pad = (max - min) * 0.1; min -= pad; max += pad;
  const padL = 34, padR = 8, padT = 14, padB = 18, plotW = W - padL - padR, plotH = H - padT - padB;
  const t0 = trends[0].t, t1 = trends[trends.length - 1].t;
  const x = t => padL + (t1 === t0 ? 0 : (t - t0) / (t1 - t0)) * plotW;
  const y = v => padT + (1 - (v - min) / (max - min)) * plotH;
  ctx.strokeStyle = gridColor; ctx.fillStyle = textColor; ctx.font = '9px sans-serif'; ctx.textAlign = 'right';
  for (let i = 0; i <= 4; i++) { const v = min + (max - min) * i / 4, yy = y(v);
    ctx.beginPath(); ctx.moveTo(padL, yy); ctx.lineTo(W - padR, yy); ctx.stroke(); ctx.fillText(v.toFixed(0), padL - 4, yy + 3); }
  ctx.textAlign = 'center';
  ctx.fillText(new Date(t0).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), padL + 20, H - 4);
  ctx.fillText(new Date(t1).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), W - padR - 20, H - 4);
  series.forEach(s => { ctx.strokeStyle = s.color; ctx.lineWidth = 1.5; ctx.beginPath(); let started = false;
    trends.forEach(p => { const v = p[s.key]; if (v == null || isNaN(v)) { started = false; return; }
      if (!started) { ctx.moveTo(x(p.t), y(v)); started = true; } else ctx.lineTo(x(p.t), y(v)); }); ctx.stroke(); });
  ctx.textAlign = 'left'; let lx = padL + 4;
  series.forEach(s => { ctx.fillStyle = s.color; ctx.fillRect(lx, 4, 8, 8); ctx.fillStyle = textColor;
    ctx.fillText(s.label, lx + 11, 11); lx += 11 + ctx.measureText(s.label).width + 12; });
}

/* ==================== FILTER PREDICTION ==================== */
function loadFilterLog() { try { filterLog = JSON.parse(localStorage.getItem(CONFIG.filterLogKey) || '[]'); } catch { filterLog = []; } }
function recordFilterPoint() {
  const days = num('filter_life'); if (days === null) return;
  const t = Date.now(), last = filterLog[filterLog.length - 1];
  if (last && Math.abs(last.days - days) < 0.01 && (t - last.t) < 3600000) return;
  filterLog.push({ t, days });
  if (filterLog.length > 500) filterLog = filterLog.slice(-500);
  localStorage.setItem(CONFIG.filterLogKey, JSON.stringify(filterLog));
}
function updateFilterPrediction() {
  const el = document.getElementById('filter-prediction'); if (!el) return;
  if (filterLog.length < 2) { el.textContent = 'Collecting data...'; return; }
  const first = filterLog[0], last = filterLog[filterLog.length - 1];
  const spanDays = (last.t - first.t) / 86400000, consumed = first.days - last.days;
  if (spanDays < 0.5 || consumed <= 0) { el.textContent = 'Collecting data...'; return; }
  const rate = consumed / spanDays;
  if (rate <= 0.01) { el.textContent = 'No depletion detected'; return; }
  const remaining = last.days / rate;
  const predicted = new Date(last.t + remaining * 86400000);
  el.textContent = predicted.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) + ` (~${Math.round(remaining)} days)`;
}

/* ==================== NOTIFICATIONS ==================== */
function notify(message, type = 'info') {
  const colors = { error: '#ef5350', success: '#66bb6a', info: '#42a5f5' };
  const toast = document.createElement('div');
  toast.style.cssText = `position:fixed;bottom:20px;right:20px;padding:12px 18px;background:${colors[type] || colors.info};
    color:#fff;border-radius:8px;z-index:1000;max-width:280px;font-size:0.85em;`;
  toast.textContent = message; document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

window.addEventListener('beforeunload', () => { if (updateTimer) clearInterval(updateTimer); });

class ERVDashboardCard extends HTMLElement {
  setConfig(config) {
    this._config = config || {};
  }

  set hass(value) {
    hass = value;
    if (!this._initialized && value) {
      this._initialized = true;
      this._build();
    }
  }

  _build() {
    this.style.background = 'var(--bg-gradient)';
    this.style.borderRadius = '12px';
    const style = document.createElement('style');
    style.textContent = DASHBOARD_CSS;
    this.appendChild(style);
    const wrapper = document.createElement('div');
    wrapper.innerHTML = DASHBOARD_HTML;
    this.appendChild(wrapper);
    initDashboard();
  }

  disconnectedCallback() {
    if (updateTimer) clearInterval(updateTimer);
  }

  getCardSize() {
    return 6;
  }

  getGridOptions() {
    return { columns: 12, rows: 6, min_columns: 4, min_rows: 4 };
  }
}

customElements.define('erv-dashboard-card', ERVDashboardCard);

window.customCards = window.customCards || [];
window.customCards.push({
  type: 'erv-dashboard-card',
  name: 'ERV Dashboard',
  description: 'Animated ERV cutaway dashboard with live sensors, airflow visualization, controls, diagnostics, and trends.',
  preview: true,
});

console.info(
  '%c ERV Dashboard Card %c https://github.com/mattbruman/ESPHome-Broan-ERV ',
  'color:white;background:black;font-weight:700;',
  'color:white;background:dimgray;font-weight:700;'
);
