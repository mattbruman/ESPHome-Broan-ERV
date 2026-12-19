/*
 * ERV Dashboard Card for Home Assistant (HACS / Marketplace)
 * Self-contained: dashboard markup, styles, logic, and the ERV image are all
 * embedded in this file. No iframes, no external paths, nothing to 404.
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
.container { max-width:1200px; margin:0 auto; width:100%; }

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
.image-container { position:relative; width:100%; border-radius:15px; overflow:hidden; background:var(--bg-image); container-type:inline-size; }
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

.sensor-label { position:absolute; display:flex; align-items:center; gap:10px; gap:clamp(4px,1.5cqw,10px); padding:10px 14px; padding:clamp(6px,2cqw,12px) clamp(8px,2.5cqw,16px);
  background:var(--bg-label); border-radius:12px; border:2px solid; box-shadow:0 4px 15px var(--shadow); }
.supply-label { top:10%; left:5%; border-color:var(--supply); }
.exhaust-label { bottom:10%; right:5%; border-color:var(--exhaust); }
.label-icon { width:36px; height:36px; width:clamp(24px,7cqw,40px); height:clamp(24px,7cqw,40px); display:flex; align-items:center; justify-content:center;
  border-radius:10px; font-size:1.3em; font-size:clamp(0.9rem,4cqw,1.4rem); }
.supply-label .label-icon { background:rgba(66,165,245,0.2); color:var(--supply); }
.exhaust-label .label-icon { background:rgba(255,167,38,0.2); color:var(--exhaust); }
.label-title { font-size:0.7em; font-size:clamp(0.55rem,2.2cqw,0.75rem); text-transform:uppercase; letter-spacing:1px; opacity:0.7; }
.label-value { font-size:1.2em; font-size:clamp(0.8rem,4.5cqw,1.4rem); font-weight:bold; }
.supply-label .label-value { color:var(--supply); } .exhaust-label .label-value { color:var(--exhaust); }
.label-subvalue { font-size:0.8em; font-size:clamp(0.6rem,2.8cqw,0.9rem); opacity:0.8; }
.temp-label { position:absolute; display:flex; align-items:center; gap:6px; padding:6px 10px; padding:clamp(4px,1.5cqw,8px) clamp(6px,2cqw,12px);
  background:var(--bg-label); border-radius:8px; font-size:0.85em; font-size:clamp(0.6rem,3cqw,0.95rem); }
.temp-intake { top:45%; left:3%; color:var(--supply); }
.temp-exhaust { bottom:45%; right:3%; color:var(--exhaust); }
.core-label { position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); display:flex;
  align-items:center; gap:8px; padding:8px 14px; padding:clamp(4px,2cqw,8px) clamp(8px,3cqw,14px); background:var(--core); color:#fff;
  border-radius:10px; font-weight:bold; font-size:0.85em; font-size:clamp(0.6rem,3.2cqw,0.95rem); }
.efficiency-badge { position:absolute; top:3%; right:3%; display:flex; align-items:center; gap:6px;
  padding:6px 12px; padding:clamp(3px,1.5cqw,6px) clamp(6px,2.5cqw,12px); background:var(--core); color:#fff; border-radius:10px; font-size:0.8em; font-size:clamp(0.55rem,2.8cqw,0.85rem); font-weight:600; }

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

.metrics-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(150px,1fr)); gap:10px; }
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
@media (max-width:1024px){ .main-content{ grid-template-columns:1fr; } }
@media (max-width:768px){
  .metrics-grid{grid-template-columns:repeat(auto-fit,minmax(130px,1fr))}
  header{flex-direction:column;gap:10px}
  .panel-section{padding:12px}
}
@media (max-width:480px){
  body{padding:8px}
  .erv-visualization{padding:8px}
  .panel-section{padding:10px}
  .btn{padding:8px;font-size:0.85em}
}`;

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
        <img src="data:image/webp;base64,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" alt="ERV Cutaway" class="erv-image">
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

/* ==================== SAFE STORAGE ==================== */
function safeGet(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
function safeSet(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* storage unavailable */ } }
function safeRemove(key) { try { localStorage.removeItem(key); } catch (e) { /* storage unavailable */ } }
function safeGetArray(key) {
  try { const parsed = JSON.parse(safeGet(key) || '[]'); return Array.isArray(parsed) ? parsed : []; }
  catch (e) { return []; }
}

function state(key) {
  if (!hass) return null;
  const el = hass.states[ENT[key]];
  return el ? el.state : null;
}
function num(key) { const v = parseFloat(state(key)); return isNaN(v) ? null : v; }
function txt(key) { const v = state(key); return (v === null || v === undefined || v === 'unknown' || v === 'unavailable') ? null : v; }

/* ==================== INIT ==================== */
function initDashboard() {
  const errors = [];
  const step = (name, fn) => {
    try { fn(); } catch (e) { errors.push(name + ': ' + e.message); console.error('ERV init ' + name, e); }
  };
  step('theme', initTheme);
  step('layout', initLayout);
  step('controls', initControls);
  step('trends', loadTrends);
  step('filterLog', loadFilterLog);
  const statusEl = document.getElementById('status-text');
  if (statusEl) statusEl.textContent = hass ? 'Connected to Home Assistant' : 'No HA connection';
  try { updateDashboard(); } catch (e) { errors.push('update: ' + e.message); console.error(e); }
  if (updateTimer) clearInterval(updateTimer);
  updateTimer = setInterval(() => {
    try { updateDashboard(); } catch (e) { console.error('ERV update error', e); }
  }, CONFIG.updateInterval);
  if (errors.length) {
    const notice = document.getElementById('ha-notice');
    if (notice) {
      notice.style.display = 'block';
      notice.textContent = 'Dashboard warnings: ' + errors.join(' | ');
    }
  }
}


/* ==================== DASHBOARD UPDATE ==================== */
function updateDashboard() {
  if (!hass) return;
  try { updateDashboardUnsafe(); } catch (e) { console.error('ERV dashboard update error:', e); }
}
function updateDashboardUnsafe() {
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
  applyTheme(safeGet(CONFIG.themeKey) || 'dark');
  document.getElementById('theme-toggle').addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next); safeSet(CONFIG.themeKey, next); drawAllCharts();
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
    safeRemove(CONFIG.layoutSectionsKey); safeRemove(CONFIG.layoutMetricsKey);
    location.reload();
  });
}
function makeSortable(container, selector, key, axis) {
  if (!container) return;
  const items = () => Array.from(container.querySelectorAll(selector));
  safeGetArray(key).forEach(id => {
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
      safeSet(key, JSON.stringify(items().map(el => el.id).filter(Boolean)));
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
function loadTrends() { trends = safeGetArray(CONFIG.trendsKey); }
function recordTrendPoint() {
  const point = { t: Date.now(), cfm: num('total_cfm') ?? 0, tempIn: num('temp_intake'), tempEx: num('temp_exhaust'), power: num('power') };
  const minute = Math.floor(point.t / 60000);
  if (currentMinuteBucket === minute && trends.length) trends[trends.length - 1] = point;
  else {
    currentMinuteBucket = minute; trends.push(point);
    if (trends.length > CONFIG.trendsMaxPoints) trends = trends.slice(-CONFIG.trendsMaxPoints);
    safeSet(CONFIG.trendsKey, JSON.stringify(trends));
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
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const W = canvas.width, H = canvas.height;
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
function loadFilterLog() { filterLog = safeGetArray(CONFIG.filterLogKey); }
function recordFilterPoint() {
  const days = num('filter_life'); if (days === null) return;
  const t = Date.now(), last = filterLog[filterLog.length - 1];
  if (last && Math.abs(last.days - days) < 0.01 && (t - last.t) < 3600000) return;
  filterLog.push({ t, days });
  if (filterLog.length > 500) filterLog = filterLog.slice(-500);
  safeSet(CONFIG.filterLogKey, JSON.stringify(filterLog));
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
