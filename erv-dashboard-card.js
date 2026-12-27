/* ERV Dashboard Card - self-contained HACS card. Source: ha-dashboard/erv-dashboard.html */
const DASHBOARD_CSS = `
/* ==================== THEMES ==================== */
:root, :host, [data-theme="dark"], :host([data-theme="dark"]) {
  --bg-gradient: linear-gradient(135deg,#1a1a2e 0%,#16213e 100%);
  --bg-panel: rgba(255,255,255,0.05); --bg-panel-solid:#1a1a2e; --bg-image:#0d0d1a;
  --bg-label: rgba(10,10,20,0.95); --text:#e0e0e0; --text-dim:rgba(224,224,224,0.7);
  --accent:#4fc3f7; --border:rgba(255,255,255,0.2); --border-soft:rgba(255,255,255,0.1);
  --shadow:rgba(0,0,0,0.3); --input-bg:rgba(255,255,255,0.1);
  --supply:#42a5f5; --exhaust:#ffa726; --success:#66bb6a; --warning:#ffa726; --error:#ef5350;
  --core:rgba(156,39,176,0.9);
  --air-supply:#ec1f26; --air-exhaust:#144683;
  --air-supply-mixed:#144683; --air-exhaust-mixed:#ec1f26;
}
[data-theme="light"], :host([data-theme="light"]) {
  --bg-gradient:linear-gradient(135deg,#e3f2fd 0%,#f5f5f5 100%);
  --bg-panel:rgba(255,255,255,0.75); --bg-panel-solid:#ffffff; --bg-image:#ffffff;
  --bg-label:rgba(255,255,255,0.95); --text:#1a1a2e; --text-dim:rgba(26,26,46,0.65);
  --accent:#0277bd; --border:rgba(0,0,0,0.2); --border-soft:rgba(0,0,0,0.1);
  --shadow:rgba(0,0,0,0.15); --input-bg:rgba(0,0,0,0.05);
  --supply:#1e88e5; --exhaust:#fb8c00; --success:#43a047; --warning:#f57c00; --error:#e53935;
  --core:rgba(126,47,142,0.9);
}
.theme-cyberpunk,:host(.theme-cyberpunk){--bg-gradient:linear-gradient(135deg,#0d0221,#2a0a3a);--bg-panel:rgba(255,42,109,0.08);--bg-panel-solid:#0d0221;--bg-label:rgba(13,2,33,0.95);--text:#e6e6fa;--text-dim:rgba(230,230,250,0.65);--accent:#05d9e8;--border:rgba(5,217,232,0.35);--border-soft:rgba(255,42,109,0.2);--input-bg:rgba(255,42,109,0.1);--supply:#05d9e8;--exhaust:#ff2a6d;--success:#f9f002;--warning:#f9f002;--error:#ff2a6d;--core:#ff2a6d;}
.theme-lcars,:host(.theme-lcars){--bg-gradient:#000000;--bg-panel:rgba(255,156,0,0.08);--bg-panel-solid:#000000;--bg-label:rgba(0,0,0,0.95);--text:#ffcc99;--text-dim:rgba(255,204,153,0.65);--accent:#ff9c00;--border:rgba(255,156,0,0.4);--border-soft:rgba(204,153,204,0.25);--input-bg:rgba(255,156,0,0.12);--supply:#ff9c00;--exhaust:#cc99cc;--success:#99cc66;--warning:#ff9c00;--error:#ff6666;--core:#cc99cc;}
.theme-pipboy,:host(.theme-pipboy){--bg-gradient:#050d05;--bg-panel:rgba(51,255,51,0.06);--bg-panel-solid:#050d05;--bg-label:rgba(0,10,0,0.95);--text:#33ff33;--text-dim:rgba(51,255,51,0.6);--accent:#33ff33;--border:rgba(51,255,51,0.35);--border-soft:rgba(51,255,51,0.15);--input-bg:rgba(51,255,51,0.08);--supply:#33ff33;--exhaust:#99ff99;--success:#33ff33;--warning:#ffff33;--error:#ff5555;--core:#33ff33;font-family:"Courier New",monospace;}
.theme-pipboy-amber,:host(.theme-pipboy-amber){--bg-gradient:#0d0a02;--bg-panel:rgba(255,176,0,0.06);--bg-panel-solid:#0d0a02;--bg-label:rgba(10,7,0,0.95);--text:#ffb000;--text-dim:rgba(255,176,0,0.6);--accent:#ffb000;--border:rgba(255,176,0,0.35);--border-soft:rgba(255,176,0,0.15);--input-bg:rgba(255,176,0,0.08);--supply:#ffb000;--exhaust:#ffd966;--success:#ffb000;--warning:#ffd966;--error:#ff5555;--core:#ffb000;font-family:"Courier New",monospace;}
.theme-matrix,:host(.theme-matrix){--bg-gradient:#000000;--bg-panel:rgba(0,255,65,0.05);--bg-panel-solid:#000000;--bg-label:rgba(0,0,0,0.95);--text:#00ff41;--text-dim:rgba(0,255,65,0.55);--accent:#00ff41;--border:rgba(0,255,65,0.35);--border-soft:rgba(0,255,65,0.12);--input-bg:rgba(0,255,65,0.07);--supply:#00ff41;--exhaust:#008f11;--success:#00ff41;--warning:#00ff41;--error:#ff4444;--core:#00ff41;font-family:"Courier New",monospace;}
.theme-tron,:host(.theme-tron){--bg-gradient:linear-gradient(135deg,#000814,#001524);--bg-panel:rgba(41,182,246,0.07);--bg-panel-solid:#000814;--bg-label:rgba(0,8,20,0.95);--text:#b3e5fc;--text-dim:rgba(179,229,252,0.6);--accent:#29b6f6;--border:rgba(41,182,246,0.4);--border-soft:rgba(41,182,246,0.15);--input-bg:rgba(41,182,246,0.08);--supply:#00e5ff;--exhaust:#ff9100;--success:#00e5ff;--warning:#ff9100;--error:#ff5252;--core:#29b6f6;}
.theme-nostromo,:host(.theme-nostromo){--bg-gradient:#0d0a05;--bg-panel:rgba(230,149,0,0.07);--bg-panel-solid:#0d0a05;--bg-label:rgba(13,10,5,0.95);--text:#ffcc80;--text-dim:rgba(255,204,128,0.6);--accent:#e69500;--border:rgba(230,149,0,0.35);--border-soft:rgba(230,149,0,0.15);--input-bg:rgba(230,149,0,0.08);--supply:#e69500;--exhaust:#ffcc80;--success:#e69500;--warning:#ffcc80;--error:#ff5555;--core:#e69500;font-family:"Courier New",monospace;}
.theme-synthwave,:host(.theme-synthwave){--bg-gradient:linear-gradient(135deg,#10002b,#3c096c);--bg-panel:rgba(255,42,109,0.08);--bg-panel-solid:#10002b;--bg-label:rgba(16,0,43,0.95);--text:#e0aaff;--text-dim:rgba(224,170,255,0.65);--accent:#ff2a6d;--border:rgba(255,42,109,0.35);--border-soft:rgba(5,217,232,0.2);--input-bg:rgba(123,44,191,0.15);--supply:#05d9e8;--exhaust:#ff2a6d;--success:#05d9e8;--warning:#ff2a6d;--error:#ff2a6d;--core:#7b2cbf;}
.theme-hal,:host(.theme-hal){--bg-gradient:linear-gradient(135deg,#0a0a0a,#1a0a0a);--bg-panel:rgba(255,68,68,0.06);--bg-panel-solid:#0a0a0a;--bg-label:rgba(10,5,5,0.95);--text:#ffb3b3;--text-dim:rgba(255,179,179,0.6);--accent:#ff4444;--border:rgba(255,68,68,0.35);--border-soft:rgba(255,68,68,0.15);--input-bg:rgba(255,68,68,0.08);--supply:#ff6666;--exhaust:#cc3333;--success:#ff6666;--warning:#ff4444;--error:#ff4444;--core:#ff4444;}
.theme-flux,:host(.theme-flux){--bg-gradient:linear-gradient(135deg,#05070f,#0d1330);--bg-panel:rgba(255,215,0,0.06);--bg-panel-solid:#05070f;--bg-label:rgba(5,7,15,0.95);--text:#fff3b0;--text-dim:rgba(255,243,176,0.6);--accent:#ffd700;--border:rgba(255,215,0,0.35);--border-soft:rgba(255,215,0,0.15);--input-bg:rgba(255,215,0,0.08);--supply:#ffd700;--exhaust:#ff9800;--success:#ffd700;--warning:#ff9800;--error:#ff5555;--core:#ffd700;}

* { margin:0; padding:0; box-sizing:border-box; }
body, .container { font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;
  background:var(--bg-gradient); color:var(--text); }
body { min-height:100vh; }
:host(.transparent-background), :host(.transparent-background) .container,
body.transparent-background, body.transparent-background .container { background:transparent !important; }
.container { max-width:1200px; margin:0 auto; width:100%; padding:10px; box-sizing:border-box; container-type:inline-size; }
.dash-icon { width:1em; height:1em; fill:currentColor; display:inline-block; vertical-align:-0.125em; }

/* ==================== HEADER ==================== */
header { position:relative; display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;
  padding:10px 14px; background:var(--bg-panel); border-radius:15px; min-width:0; max-width:100%; }
header h1 { font-size:1.3em; display:flex; align-items:center; gap:10px; color:var(--accent); }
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

/* ==================== BOARD (two columns, drag + resize) ==================== */
.board { display:flex; gap:12px; align-items:flex-start; --left-w:60%; }
.column { display:flex; flex-direction:column; gap:12px; min-width:0; }
.column[data-column="left"] { flex:0 0 var(--left-w); }
.column[data-column="right"] { flex:1 1 0; }
.column > .block { position:relative; min-width:0; width:100%; }
.col-splitter { flex:0 0 8px; align-self:stretch; cursor:col-resize; position:relative; }
.col-splitter::after { content:""; position:absolute; left:3px; top:0; bottom:0; width:2px;
  background:var(--border); border-radius:2px; }
.col-splitter:hover::after { background:var(--accent); }
.block-handle { position:absolute; top:6px; left:6px; width:18px; height:18px; cursor:grab;
  opacity:0.35; transition:opacity 0.2s; z-index:6; color:var(--text-dim); }
.block-handle .dash-icon { width:18px; height:18px; }
.block:hover > .block-handle { opacity:0.9; }
.block.dragging { opacity:0.4; }
.resize-handle { position:absolute; right:2px; bottom:2px; width:18px; height:18px;
  cursor:nwse-resize; z-index:6; }
.resize-handle::after { content:""; position:absolute; right:0; bottom:0;
  border-style:solid; border-width:0 0 14px 14px;
  border-color:transparent transparent var(--accent) transparent; opacity:0.6; }

/* ==================== ERV IMAGE + AIRFLOW ==================== */
.erv-visualization { background:var(--bg-panel); border-radius:20px; padding:10px; }
.image-container { position:relative; width:100%; border-radius:15px; overflow:hidden; background:var(--bg-image); container-type:inline-size; }
.erv-image { width:100%; height:auto; display:block; }
.airflow-overlay { position:absolute; inset:0; width:100%; height:100%; pointer-events:none; }
.airflow-path { opacity:0; transition:opacity 0.5s; }
.airflow-path.active { opacity:1; }
.supply-arrow { fill:var(--air-supply); filter:drop-shadow(0 0 4px var(--air-supply)); }
.exhaust-arrow { fill:var(--air-exhaust); filter:drop-shadow(0 0 4px var(--air-exhaust)); }

/* --- On-image labels --- */
.sensor-label { position:absolute; display:flex; align-items:center; gap:10px; gap:clamp(4px,1.5cqw,10px); padding:10px 14px; padding:clamp(6px,2cqw,12px) clamp(8px,2.5cqw,16px);
  background:var(--bg-label); border-radius:12px; border:2px solid; box-shadow:0 4px 15px var(--shadow); backdrop-filter:blur(4px); }
.supply-label { bottom:8%; left:4%; border-color:var(--supply); }
.exhaust-label { top:10%; right:5%; border-color:var(--exhaust); }
.label-icon { width:36px; height:36px; width:clamp(26px,7cqw,42px); height:clamp(26px,7cqw,42px); display:flex; align-items:center; justify-content:center;
  border-radius:10px; font-size:1.3em; font-size:clamp(1rem,4.5cqw,1.5rem); }
.supply-label .label-icon { background:rgba(66,165,245,0.25); color:var(--supply); }
.exhaust-label .label-icon { background:rgba(255,167,38,0.25); color:var(--exhaust); }
.label-title { font-size:0.7em; font-size:clamp(0.6rem,2.4cqw,0.8rem); font-weight:600; text-transform:uppercase; letter-spacing:1px; opacity:0.85; text-shadow:0 1px 3px rgba(0,0,0,0.9); }
.label-value { font-size:1.2em; font-size:clamp(0.95rem,5cqw,1.6rem); font-weight:700; text-shadow:0 1px 4px rgba(0,0,0,0.9); }
.supply-label .label-value { color:var(--supply); } .exhaust-label .label-value { color:var(--exhaust); }
.label-subvalue { font-size:0.8em; font-size:clamp(0.65rem,3cqw,1rem); opacity:0.95; text-shadow:0 1px 3px rgba(0,0,0,0.9); }
.temp-label { position:absolute; display:flex; align-items:center; gap:6px; padding:6px 10px; padding:clamp(4px,1.5cqw,8px) clamp(6px,2cqw,12px);
  background:var(--bg-label); border-radius:8px; font-size:0.85em; font-size:clamp(0.65rem,3.2cqw,1rem); font-weight:600; text-shadow:0 1px 3px rgba(0,0,0,0.9); }
.temp-intake { top:45%; left:3%; color:var(--supply); }
.temp-exhaust { top:45%; right:3%; color:var(--exhaust); }
.core-label { position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); display:flex;
  align-items:center; gap:8px; padding:8px 14px; padding:clamp(4px,2cqw,8px) clamp(8px,3cqw,14px); background:var(--core); color:#fff;
  border-radius:10px; font-weight:bold; font-size:0.85em; font-size:clamp(0.65rem,3.4cqw,1rem); text-shadow:0 1px 3px rgba(0,0,0,0.6); }
.efficiency-badge { position:absolute; bottom:3%; right:3%; display:flex; align-items:center; gap:6px;
  padding:6px 12px; padding:clamp(3px,1.5cqw,6px) clamp(6px,2.5cqw,12px); background:var(--core); color:#fff; border-radius:10px; font-size:0.8em; font-size:clamp(0.6rem,3cqw,0.9rem); font-weight:600; }

/* ==================== PANELS ==================== */
.panel-section { background:var(--bg-panel); border-radius:15px; padding:12px; margin-bottom:12px; }
.board > .panel-section { margin-bottom:0; }
.column > .panel-section { margin-bottom:0; }
.panel-section h2 { font-size:1.05em; margin-bottom:12px; display:flex; align-items:center; gap:8px; color:var(--accent); }
.section-toggle { width:100%; display:flex; align-items:center; gap:8px; padding:0; border:0; background:transparent; color:inherit; font:inherit; text-align:left; cursor:pointer; }
.section-toggle:focus-visible { outline:2px solid var(--accent); outline-offset:4px; border-radius:4px; }
.section-content { min-width:0; }
.section-chevron { width:7px; height:7px; border-right:2px solid currentColor; border-bottom:2px solid currentColor; transform:rotate(45deg); margin-left:auto; flex-shrink:0; transition:transform 0.2s; }
.collapsible-section.collapsed > h2 { margin-bottom:0; }
.collapsible-section.collapsed .section-content { display:none; }
.collapsible-section.collapsed .section-chevron { transform:rotate(-45deg); }
.hint { font-size:0.65em; font-weight:normal; opacity:0.5; margin-left:auto; }

.control-group { margin-bottom:12px; }
.control-group label { display:block; margin-bottom:6px; font-size:0.85em; opacity:0.9; }
.control-select { width:100%; padding:8px; background:var(--input-bg); border:1px solid var(--border);
  border-radius:8px; color:var(--text); font-size:0.9em; }
.control-select option { background:var(--bg-panel-solid); }
.control-slider { width:100%; height:6px; border-radius:3px; background:var(--border); -webkit-appearance:none; }
.control-slider::-webkit-slider-thumb { -webkit-appearance:none; width:18px; height:18px; border-radius:50%;
  background:var(--accent); cursor:pointer; }
.control-group .toggle-label { display:flex; align-items:center; gap:10px; cursor:pointer; font-size:0.9em; }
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

.metrics-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(130px,1fr)); gap:8px; }
.metric-card { display:flex; align-items:center; gap:10px; padding:10px; background:var(--input-bg); border-radius:10px; }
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
.filter-section { margin-top:6px; padding:4px 6px; background:var(--input-bg); border-radius:8px;
  display:flex; flex-wrap:wrap; align-items:center; gap:3px 8px; }
.filter-section .filter-bar { flex:0 0 100%; height:10px; margin-bottom:0; }
.filter-section .filter-info { font-size:0.6em; margin-bottom:0; text-align:left; }
.filter-section .filter-prediction { font-size:0.55em; padding:2px 4px; gap:4px; }

.info-list { display:flex; flex-direction:column; gap:6px; }
.fan-reason-text { font-size:0.85em; line-height:1.4; overflow-wrap:anywhere; }
.info-item { display:flex; justify-content:space-between; gap:8px; padding:6px 0; border-bottom:1px solid var(--border-soft); }
.info-item:last-child { border-bottom:none; }
.info-label { opacity:0.7; font-size:0.85em; }
.info-value { font-weight:600; color:var(--accent); text-align:right; font-size:0.85em; word-break:break-all; }
.diagnostic-reason { margin-top:8px; padding:8px 10px; background:var(--input-bg); border-radius:8px;
  font-size:0.8em; line-height:1.4; overflow-wrap:anywhere; }
.diagnostic-reason strong { color:var(--accent); }

/* ==================== TRENDS ==================== */
.charts-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:10px; }
.chart-box { background:var(--input-bg); border-radius:10px; padding:10px; }
.chart-title { font-size:0.8em; margin-bottom:6px; opacity:0.8; text-align:center; }
.chart-box canvas { width:100%; height:auto; }

footer { text-align:center; padding:10px; opacity:0.7; font-size:0.8em; display:flex; flex-direction:column;
  align-items:center; gap:8px; }

#debug-panel { margin-top:12px; }
#debug-content p { font-size:0.85em; opacity:0.8; margin-bottom:8px; }

@container (max-width:640px){
  header { flex-direction:column; align-items:stretch; }
  .header-actions { flex-wrap:wrap; }
  .board { flex-direction:column; align-items:stretch; }
  .column, .column[data-column="left"], .column[data-column="right"] { flex:0 0 auto; width:100%; }
  .col-splitter { display:none; }
  .column > .block { width:100% !important; }
  .column > .block > .resize-handle { display:none; }
  .metrics-grid { grid-template-columns:repeat(auto-fit,minmax(110px,1fr)); }
  .charts-grid { grid-template-columns:1fr; }
}
:host(.section-compact) .charts-grid { grid-template-columns:1fr; }
:host(.section-narrow) header { flex-direction:column; align-items:stretch; }
:host(.section-narrow) .header-actions { flex-wrap:wrap; }
@media (max-width:768px){
  header{flex-direction:column;gap:10px}
  .panel-section{padding:12px}
}
@media (max-width:480px){
  .container{padding:6px}
  .erv-visualization{padding:8px}
  .panel-section{padding:10px}
  .btn{padding:8px;font-size:0.85em}
}
`;
const DASHBOARD_HTML = `
<div class="container">
  <div class="ha-notice" id="ha-notice"></div>

  <header>
    <h1><svg class="dash-icon" viewBox="0 0 24 24"><path d="M8.58 14C8.3 13.55 8.11 13.03 8.06 12.5H15.94C15.89 13.03 15.7 13.55 15.47 14H8.58M12 16C10.97 16 10.08 15.61 9.38 15H14.63C13.92 15.61 13.03 16 12 16M12 8C13.03 8 13.92 8.39 14.63 9H9.38C10.08 8.39 10.97 8 12 8M8.58 10H15.42C15.7 10.45 15.89 10.97 15.94 11.5H8.06C8.11 10.97 8.3 10.45 8.58 10M3 3V21H21V3H3M12 18C8.67 18 6 15.33 6 12S8.67 6 12 6 18 8.67 18 12 15.33 18 12 18Z"/></svg> House ERV</h1>
    <div class="header-actions">
      <div class="status-badge" id="status-badge"><span class="status-dot"></span><span id="status-text">Connecting...</span></div>
      <button id="debug-toggle" class="icon-btn" title="Entity diagnostics"><svg class="dash-icon" viewBox="0 0 24 24"><path d="M15.07,11.25L14.17,12.17C13.45,12.89 13,13.5 13,15H11V14.5C11,13.39 11.45,12.39 12.17,11.67L13.41,10.41C13.78,10.05 14,9.55 14,9C14,7.89 13.1,7 12,7A2,2 0 0,0 10,9H8A4,4 0 0,1 12,5A4,4 0 0,1 16,9C16,9.88 15.64,10.67 15.07,11.25M13,19H11V17H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12C22,6.47 17.5,2 12,2Z"/></svg></button>
      <button id="theme-toggle" class="icon-btn" title="Toggle dark/light (Default theme)"><svg class="dash-icon" viewBox="0 0 24 24" id="theme-icon"><path d="M3.55 19.09L4.96 20.5L6.76 18.71L5.34 17.29M12 6C8.69 6 6 8.69 6 12S8.69 18 12 18 18 15.31 18 12C18 8.68 15.31 6 12 6M20 13H23V11H20M17.24 18.71L19.04 20.5L20.45 19.09L18.66 17.29M20.45 5L19.04 3.6L17.24 5.39L18.66 6.81M13 1H11V4H13M6.76 5.39L4.96 3.6L3.55 5L5.34 6.81L6.76 5.39M1 13H4V11H1M13 20H11V23H13"/></svg></button>
    </div>
    <span class="resize-handle" id="header-resize-handle" title="Drag to resize top bar"></span>
  </header>

  <div class="board" id="board">
    <div class="column" id="column-left" data-column="left">
<div class="block erv-visualization" data-block="image">
      <div class="image-container">
        <img src="data:image/webp;base64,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" alt="ERV Cutaway" class="erv-image">
        <svg class="airflow-overlay" viewBox="0 0 1167 1094" preserveAspectRatio="none">
          <defs>
            <path id="supplyCurve" d="M 0 471 C 36.0 468.0 135.3 460.2 216 453 C 296.7 445.8 426.2 413.3 484 428 C 541.8 442.7 541.2 491.3 563 541 C 584.8 590.7 574.5 697.5 615 726 C 655.5 754.5 765.7 742.7 806 712 C 846.3 681.3 868.7 590.3 857 542 C 845.3 493.7 751.8 467.2 736 422 C 720.2 376.8 731.7 314.8 762 271 C 792.3 227.2 850.5 195.0 918 159 C 985.5 123.0 1125.5 72.3 1167 55" fill="none"/>
            <path id="exhaustCurve" d="M 0 312 C 32.2 320.7 130.8 325.7 193 364 C 255.2 402.3 295.2 514.0 373 542 C 450.8 570.0 608.3 514.8 660 532 C 711.7 549.2 663.5 621.8 683 645 C 702.5 668.2 739.8 699.2 777 671 C 814.2 642.8 875.0 531.0 906 476 C 937.0 421.0 919.5 378.2 963 341 C 1006.5 303.8 1133.0 267.7 1167 253" fill="none"/>
          </defs>
          <g class="airflow-path" id="supply-path">
            <path class="flow-arrow supply-arrow" d="M-18,-12 L18,0 L-18,12 L-8,0 Z"></path>
            <path class="flow-arrow supply-arrow" d="M-18,-12 L18,0 L-18,12 L-8,0 Z"></path>
            <path class="flow-arrow supply-arrow" d="M-18,-12 L18,0 L-18,12 L-8,0 Z"></path>
            <path class="flow-arrow supply-arrow" d="M-18,-12 L18,0 L-18,12 L-8,0 Z"></path>
          </g>
          <g class="airflow-path" id="exhaust-path">
            <path class="flow-arrow exhaust-arrow" d="M-18,-12 L18,0 L-18,12 L-8,0 Z"></path>
            <path class="flow-arrow exhaust-arrow" d="M-18,-12 L18,0 L-18,12 L-8,0 Z"></path>
            <path class="flow-arrow exhaust-arrow" d="M-18,-12 L18,0 L-18,12 L-8,0 Z"></path>
            <path class="flow-arrow exhaust-arrow" d="M-18,-12 L18,0 L-18,12 L-8,0 Z"></path>
          </g>
        </svg>
        <div class="sensor-label supply-label">
          <div class="label-icon"><svg class="dash-icon" viewBox="0 0 24 24"><path d="M5,6.41L6.41,5L17,15.59V9H19V19H9V17H15.59L5,6.41Z"/></svg></div>
          <div><div class="label-title">Supply Air</div>
            <div class="label-value"><span id="supply-cfm">--</span> CFM</div>
            <div class="label-subvalue"><span id="supply-rpm">--</span> RPM</div></div>
        </div>
        <div class="sensor-label exhaust-label">
          <div class="label-icon"><svg class="dash-icon" viewBox="0 0 24 24"><path d="M19,6.41L17.59,5L7,15.59V9H5V19H15V17H8.41L19,6.41Z"/></svg></div>
          <div><div class="label-title">Exhaust Air</div>
            <div class="label-value"><span id="exhaust-cfm">--</span> CFM</div>
            <div class="label-subvalue"><span id="exhaust-rpm">--</span> RPM</div></div>
        </div>
        <div class="temp-label temp-intake"><svg class="dash-icon" viewBox="0 0 24 24"><path d="M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5V12H11V5A1 1 0 0 1 12 4Z"/></svg><span id="temp-intake">--°F</span></div>
        <div class="temp-label temp-exhaust"><svg class="dash-icon" viewBox="0 0 24 24"><path d="M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5H11A1 1 0 0 1 12 4Z"/></svg><span id="temp-exhaust">--°F</span></div>
        <div class="core-label"><svg class="dash-icon" viewBox="0 0 24 24"><path d="M8.5 4.5L5.4 9.5L8.5 14.7L5.2 20.5L3.4 19.6L6.1 14.7L3 9.5L6.7 3.6L8.5 4.5M14.7 4.4L11.6 9.5L14.7 14.5L11.4 20.3L9.6 19.4L12.3 14.5L9.2 9.5L12.9 3.5L14.7 4.4M21 4.4L17.9 9.5L21 14.5L17.7 20.3L15.9 19.4L18.6 14.5L15.5 9.5L19.2 3.5L21 4.4"/></svg><span>Δ <span id="temp-delta">--</span><span id="temp-delta-unit">°F</span></span></div>
        <div class="efficiency-badge"><svg class="dash-icon" viewBox="0 0 24 24"><path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z"/></svg><span>Heat Reclaim <span id="heat-efficiency">--</span>%</span></div>
      </div>
      <div class="filter-section" data-filter-section>
      <div class="filter-bar"><div class="filter-bar-fill" id="filter-bar-fill"></div></div>
      <div class="filter-info"><span id="filter-percentage">--</span>% remaining (<span id="filter-days">--</span> days) | <span id="filter-status">--</span></div>
      <div class="filter-prediction"><svg class="dash-icon" viewBox="0 0 24 24"><path d="M15,13H16.5V15.82L18.94,17.23L18.19,18.53L15,16.69V13M19,8H5V19H9.67C9.24,18.09 9,17.07 9,16A7,7 0 0,1 16,9C17.07,9 18.09,9.24 19,9.67V8M5,21C3.89,21 3,20.1 3,19V5C3,3.89 3.89,3 5,3H6V1H8V3H16V1H18V3H19A2,2 0 0,1 21,5V11.1C22.24,12.36 23,14.09 23,16A7,7 0 0,1 16,23C14.09,23 12.36,22.24 11.1,21H5M16,11.15A4.85,4.85 0 0,0 11.15,16C11.15,18.68 13.32,20.85 16,20.85A4.85,4.85 0 0,0 20.85,16C20.85,13.32 18.68,11.15 16,11.15Z"/></svg> Predicted replacement: <span id="filter-prediction">Collecting data...</span></div>
      </div>
    </div>
<div class="block panel-section" data-block="controls" id="section-controls">
      <h2><svg class="dash-icon" viewBox="0 0 24 24"><path d="M3,17V19H9V17H3M3,5V7H13V5H3M13,21V19H21V17H13V15H11V21H13M7,9V11H3V13H7V15H9V9H7M21,13V11H11V13H21M15,9H17V7H21V5H17V3H15V9Z"/></svg> Controls</h2>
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
      <button id="filter-reset-btn" class="btn btn-warning"><svg class="dash-icon" viewBox="0 0 24 24"><path d="M14.76,20.83L17.6,18L14.76,15.17L16.17,13.76L19,16.57L21.83,13.76L23.24,15.17L20.43,18L23.24,20.83L21.83,22.24L19,19.4L16.17,22.24L14.76,20.83M12,12V19.88C12.04,20.18 11.94,20.5 11.71,20.71C11.32,21.1 10.69,21.1 10.3,20.71L8.29,18.7C8.06,18.47 7.96,18.16 8,17.87V12H7.97L2.21,4.62C1.87,4.19 1.95,3.56 2.38,3.22C2.57,3.08 2.78,3 3,3V3H17V3C17.22,3 17.43,3.08 17.62,3.22C18.05,3.56 18.13,4.19 17.79,4.62L12.03,12H12Z"/></svg> Reset Filter</button>
      <button id="boost-btn" class="btn btn-boost"><svg class="dash-icon" viewBox="0 0 24 24"><path d="M13 19C13 17.59 13.5 16.3 14.3 15.28C14.17 14.97 14.03 14.65 13.86 14.34C14.26 14 14.57 13.59 14.77 13.11C15.26 13.21 15.78 13.39 16.25 13.67C17.07 13.25 18 13 19 13C20.05 13 21.03 13.27 21.89 13.74C21.95 13.37 22 12.96 22 12.5C22 8.92 18.03 8.13 14.33 10.13C14 9.73 13.59 9.42 13.11 9.22C13.3 8.29 13.74 7.24 14.73 6.75C17.09 5.57 17 2 12.5 2C8.93 2 8.14 5.96 10.13 9.65C9.72 9.97 9.4 10.39 9.21 10.87C8.28 10.68 7.23 10.25 6.73 9.26C5.56 6.89 2 7 2 11.5C2 15.07 5.95 15.85 9.64 13.87C9.96 14.27 10.39 14.59 10.88 14.79C10.68 15.71 10.24 16.75 9.26 17.24C6.9 18.42 7 22 11.5 22C12.31 22 13 21.78 13.5 21.41C13.19 20.67 13 19.86 13 19M12 13C11.43 13 11 12.55 11 12S11.43 11 12 11C12.54 11 13 11.45 13 12S12.54 13 12 13M20 15V18H23V20H20V23H18V20H15V18H18V15H20Z"/></svg> Boost (30 min)</button>
    </div>
<div class="block panel-section" data-block="fan_reason" id="section-fan-reason">
      <h2><svg class="dash-icon" viewBox="0 0 24 24"><path d="M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11M12.5,2C17,2 17.11,5.57 14.75,6.75C13.76,7.24 13.32,8.29 13.13,9.22C13.61,9.42 14.03,9.73 14.35,10.13C18.05,8.13 22.03,8.92 22.03,12.5C22.03,17 18.46,17.1 17.28,14.73C16.78,13.74 15.72,13.3 14.79,13.11C14.59,13.59 14.28,14 13.88,14.34C15.87,18.03 15.08,22 11.5,22C7,22 6.91,18.42 9.27,17.24C10.25,16.75 10.69,15.71 10.89,14.79C10.4,14.59 9.97,14.27 9.65,13.87C5.96,15.85 2,15.07 2,11.5C2,7 5.56,6.89 6.74,9.26C7.24,10.25 8.29,10.68 9.22,10.87C9.41,10.39 9.73,9.97 10.14,9.65C8.15,5.96 8.94,2 12.5,2Z"/></svg> Fan Reason</h2>
      <div class="fan-reason-text" id="fan-reason">--</div>
    </div>
    </div>
    <div class="col-splitter" id="col-splitter" title="Drag to resize columns"></div>
    <div class="column" id="column-right" data-column="right">
<div class="block panel-section" data-block="metrics" id="section-metrics">
      <h2><svg class="dash-icon" viewBox="0 0 24 24"><path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12C20,14.4 19,16.5 17.3,18C15.9,16.7 14,16 12,16C10,16 8.2,16.7 6.7,18C5,16.5 4,14.4 4,12A8,8 0 0,1 12,4M14,5.89C13.62,5.9 13.26,6.15 13.1,6.54L11.81,9.77L11.71,10C11,10.13 10.41,10.6 10.14,11.26C9.73,12.29 10.23,13.45 11.26,13.86C12.29,14.27 13.45,13.77 13.86,12.74C14.12,12.08 14,11.32 13.57,10.76L13.67,10.5L14.96,7.29L14.97,7.26C15.17,6.75 14.92,6.17 14.41,5.96C14.28,5.91 14.15,5.89 14,5.89M10,6A1,1 0 0,0 9,7A1,1 0 0,0 10,8A1,1 0 0,0 11,7A1,1 0 0,0 10,6M7,9A1,1 0 0,0 6,10A1,1 0 0,0 7,11A1,1 0 0,0 8,10A1,1 0 0,0 7,9M17,9A1,1 0 0,0 16,10A1,1 0 0,0 17,11A1,1 0 0,0 18,10A1,1 0 0,0 17,9Z"/></svg> Live Metrics</h2>
      <div class="metrics-grid" id="metrics-grid">
        <div class="metric-card" id="metric-power">
          <div class="metric-icon power"><svg class="dash-icon" viewBox="0 0 24 24"><path d="M11 15H6L13 1V9H18L11 23V15Z"/></svg></div>
          <div><div class="metric-value"><span id="power">--</span> W</div><div class="metric-label">Power Draw</div></div></div>
        <div class="metric-card" id="metric-energy">
          <div class="metric-icon energy"><svg class="dash-icon" viewBox="0 0 24 24"><path d="M17.45,15.18L22,7.31V19L22,21H2V3H4V15.54L9.5,6L16,9.78L20.24,2.45L21.97,3.45L16.74,12.5L10.23,8.75L4.31,19H6.57L10.96,11.44L17.45,15.18Z"/></svg></div>
          <div><div class="metric-value"><span id="energy-total">--</span> kWh</div><div class="metric-label">Energy</div></div></div>
        <div class="metric-card" id="metric-cost">
          <div class="metric-icon cost"><svg class="dash-icon" viewBox="0 0 24 24"><path d="M7,15H9C9,16.08 10.37,17 12,17C13.63,17 15,16.08 15,15C15,13.9 13.96,13.5 11.76,12.97C9.64,12.44 7,11.78 7,9C7,7.21 8.47,5.69 10.5,5.18V3H13.5V5.18C15.53,5.69 17,7.21 17,9H15C15,7.92 13.63,7 12,7C10.37,7 9,7.92 9,9C9,10.1 10.04,10.5 12.24,11.03C14.36,11.56 17,12.22 17,15C17,16.79 15.53,18.31 13.5,18.82V21H10.5V18.82C8.47,18.31 7,16.79 7,15Z"/></svg></div>
          <div><div class="metric-value">$<span id="energy-cost">--</span></div><div class="metric-label">Energy Cost</div></div></div>
        <div class="metric-card" id="metric-airflow">
          <div class="metric-icon airflow"><svg class="dash-icon" viewBox="0 0 24 24"><path d="M4,10A1,1 0 0,1 3,9A1,1 0 0,1 4,8H12A2,2 0 0,0 14,6A2,2 0 0,0 12,4C11.45,4 10.95,4.22 10.59,4.59C10.2,5 9.56,5 9.17,4.59C8.78,4.2 8.78,3.56 9.17,3.17C9.9,2.45 10.9,2 12,2A4,4 0 0,1 16,6A4,4 0 0,1 12,10H4M19,12A1,1 0 0,0 20,11A1,1 0 0,0 19,10C18.72,10 18.47,10.11 18.29,10.29C17.9,10.68 17.27,10.68 16.88,10.29C16.5,9.9 16.5,9.27 16.88,8.88C17.42,8.34 18.17,8 19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14H5A1,1 0 0,1 4,13A1,1 0 0,1 5,12H19M18,18H4A1,1 0 0,1 3,17A1,1 0 0,1 4,16H18A3,3 0 0,1 21,19A3,3 0 0,1 18,22C17.17,22 16.42,21.66 15.88,21.12C15.5,20.73 15.5,20.1 15.88,19.71C16.27,19.32 16.9,19.32 17.29,19.71C17.47,19.89 17.72,20 18,20A1,1 0 0,0 19,19A1,1 0 0,0 18,18Z"/></svg></div>
          <div><div class="metric-value"><span id="total-cfm">--</span> CFM</div><div class="metric-label">Total Airflow</div></div></div>
        <div class="metric-card" id="metric-wifi">
          <div class="metric-icon wifi"><svg class="dash-icon" viewBox="0 0 24 24"><path d="M12,21L15.6,16.2C14.6,15.45 13.35,15 12,15C10.65,15 9.4,15.45 8.4,16.2L12,21M12,3C7.95,3 4.21,4.34 1.2,6.6L3,9C5.5,7.12 8.62,6 12,6C15.38,6 18.5,7.12 21,9L22.8,6.6C19.79,4.34 16.05,3 12,3M12,9C9.3,9 6.81,9.89 4.8,11.4L6.6,13.8C8.1,12.67 9.97,12 12,12C14.03,12 15.9,12.67 17.4,13.8L19.2,11.4C17.19,9.89 14.7,9 12,9Z"/></svg></div>
          <div><div class="metric-value"><span id="wifi-signal">--</span> dB</div><div class="metric-label">WiFi Signal</div></div></div>
      </div>
    </div>
<div class="block panel-section trends-section" data-block="trends">
      <h2><svg class="dash-icon" viewBox="0 0 24 24"><path d="M3,14L3.5,14.07L8.07,9.5C7.89,8.85 8.06,8.11 8.59,7.59C9.37,6.8 10.63,6.8 11.41,7.59C11.94,8.11 12.11,8.85 11.93,9.5L14.5,12.07L15,12C15.18,12 15.35,12 15.5,12.07L19.07,8.5C19,8.35 19,8.18 19,8A2,2 0 0,1 21,6A2,2 0 0,1 23,8A2,2 0 0,1 21,10C20.82,10 20.65,10 20.5,9.93L16.93,13.5C17,13.65 17,13.82 17,14A2,2 0 0,1 15,16A2,2 0 0,1 13,14L13.07,13.5L10.5,10.93C10.18,11 9.82,11 9.5,10.93L4.93,15.5L5,16A2,2 0 0,1 3,18A2,2 0 0,1 1,16A2,2 0 0,1 3,14Z"/></svg> Trends <span class="hint" id="trends-hint">~6h, 1-min averages, from Home Assistant history</span></h2>
      <div class="charts-grid">
        <div class="chart-box"><div class="chart-title">Airflow (CFM)</div><canvas id="chart-cfm" width="340" height="140"></canvas></div>
        <div class="chart-box"><div class="chart-title" id="temp-chart-title">Temperatures (°F)</div><canvas id="chart-temps" width="340" height="140"></canvas></div>
        <div class="chart-box"><div class="chart-title">Power (W)</div><canvas id="chart-power" width="340" height="140"></canvas></div>
      </div>
    </div>
<div class="block panel-section" data-block="diagnostics" id="section-diagnostics">
      <h2><svg class="dash-icon" viewBox="0 0 24 24"><path d="M19,8C19.56,8 20,8.43 20,9A1,1 0 0,1 19,10C18.43,10 18,9.55 18,9C18,8.43 18.43,8 19,8M2,2V11C2,13.96 4.19,16.5 7.14,16.91C7.76,19.92 10.42,22 13.5,22A6.5,6.5 0 0,0 20,15.5V11.81C21.16,11.39 22,10.29 22,9A3,3 0 0,0 19,6A3,3 0 0,0 16,9C16,10.29 16.84,11.4 18,11.81V15.41C18,17.91 16,19.91 13.5,19.91C11.5,19.91 9.82,18.7 9.22,16.9C12,16.3 14,13.8 14,11V2H10V5H12V11A4,4 0 0,1 8,15A4,4 0 0,1 4,11V5H6V2H2Z"/></svg> Diagnostics</h2>
      <div class="info-list">
        <div class="info-item"><span class="info-label">Overall:</span><span class="info-value" id="diagnostic-status">--</span></div>
        <div class="info-item"><span class="info-label">Fan Health:</span><span class="info-value" id="fan-health">--</span></div>
        <div class="info-item"><span class="info-label">Balance:</span><span class="info-value"><span id="airflow-imbalance">--</span>% (<span id="balance-status">--</span>)</span></div>
        <div class="info-item"><span class="info-label">Supply CFM/RPM:</span><span class="info-value" id="supply-eff">--</span></div>
        <div class="info-item"><span class="info-label">Exhaust CFM/RPM:</span><span class="info-value" id="exhaust-eff">--</span></div>
        <div class="info-item"><span class="info-label">Fault / Warning:</span><span class="info-value"><span id="fault-status">--</span> / <span id="warning-status">--</span></span></div>
      </div>
      <div class="diagnostic-reason"><strong>Airflow balance:</strong> <span id="imbalance-reason">--</span></div>
      <div class="diagnostic-reason"><strong>Why:</strong> <span id="diagnostic-reason">--</span></div>
    </div>
<div class="block panel-section" data-block="runtime" id="section-runtime">
      <h2><svg class="dash-icon" viewBox="0 0 24 24"><path d="M19.03 7.39L20.45 5.97C20 5.46 19.55 5 19.04 4.56L17.62 6C16.07 4.74 14.12 4 12 4C7.03 4 3 8.03 3 13S7.03 22 12 22C17 22 21 17.97 21 13C21 10.88 20.26 8.93 19.03 7.39M13 14H11V7H13V14M15 1H9V3H15V1Z"/></svg> Runtime</h2>
      <div class="info-list">
        <div class="info-item"><span class="info-label">Total:</span><span class="info-value"><span id="run-total">--</span> h</span></div>
        <div class="info-item"><span class="info-label">Min / Max:</span><span class="info-value"><span id="run-min">--</span> / <span id="run-max">--</span> h</span></div>
        <div class="info-item"><span class="info-label">Turbo / Manual:</span><span class="info-value"><span id="run-turbo">--</span> / <span id="run-manual">--</span> h</span></div>
        <div class="info-item"><span class="info-label">Auto / Humidity:</span><span class="info-value"><span id="run-auto">--</span> / <span id="run-humidity">--</span> h</span></div>
        <div class="info-item"><span class="info-label">Intermittent / Off:</span><span class="info-value"><span id="run-int">--</span> / <span id="run-off">--</span> h</span></div>
      </div>
      <button id="reset-counters-btn" class="btn btn-secondary"><svg class="dash-icon" viewBox="0 0 24 24"><path d="M17.65,6.35C16.2,4.9 14.21,4 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20C15.73,20 18.84,17.45 19.73,14H17.65C16.83,16.33 14.61,18 12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6C13.66,6 15.14,6.69 16.22,7.78L13,11H20V4L17.65,6.35Z"/></svg> Reset Counters</button>
    </div>
<div class="block panel-section" data-block="system" id="section-system">
      <h2><svg class="dash-icon" viewBox="0 0 24 24"><path d="M13,9H11V7H13M13,17H11V11H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z"/></svg> System</h2>
      <div class="info-list">
        <div class="info-item"><span class="info-label">Model:</span><span class="info-value" id="erv-model">--</span></div>
        <div class="info-item"><span class="info-label">Firmware:</span><span class="info-value" id="erv-firmware">--</span></div>
        <div class="info-item"><span class="info-label">Active Mode:</span><span class="info-value" id="active-mode">--</span></div>
      </div>
    </div>
    </div>
  </div>

  <div class="panel-section" id="debug-panel" style="display:none">
    <h2><svg class="dash-icon" viewBox="0 0 24 24"><path d="M13,9H11V7H13M13,17H11V11H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z"/></svg> Entity Diagnostics</h2>
    <div id="debug-content"></div>
  </div>

  <footer>
    <span>House ERV Dashboard | Drag blocks by their handle, resize from the corner; layout preferences are stored in this browser</span>
    <button id="layout-reset" class="btn btn-secondary btn-small"><svg class="dash-icon" viewBox="0 0 24 24"><path d="M13,3A9,9 0 0,0 4,12H1L4.89,15.89L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3Z"/></svg> Reset Layout</button>
  </footer>
</div>

`;











/* ==================== FALLBACK ENTITY IDs (used if auto-discovery finds nothing) ==================== */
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
  fan_reason: 'input_text.erv_fan_reason',
  humidity_control: 'switch.humidity_control', humidity_setpoint: 'number.humidity_setpoint',
  btn_filter_reset: 'button.reset_filter_life', btn_boost: 'button.boost_mode_30_min',
  btn_reset_counters: 'button.reset_energy_and_runtime'
};

/* ==================== AUTO-DISCOVERY RULES ==================== */
const ROLE_RULES = {
  supply_cfm: {domain:'sensor', all:['supply','cfm'], not:['per rpm']},
  supply_rpm: {domain:'sensor', all:['supply','rpm'], not:['cfm']},
  exhaust_cfm: {domain:'sensor', all:['exhaust','cfm'], not:['per rpm']},
  exhaust_rpm: {domain:'sensor', all:['exhaust','rpm'], not:['cfm']},
  temp_intake: {domain:'sensor', all:['intake','temp']},
  temp_exhaust: {domain:'sensor', all:['exhaust','temp']},
  temp_delta: {domain:'sensor', all:['delta']},
  power: {domain:'sensor', all:['power'], not:['energy','cost','battery'], deviceClass:'power'},
  energy_total: {domain:'sensor', all:['energy'], not:['cost'], deviceClass:'energy'},
  energy_cost: {domain:'sensor', all:['cost']},
  total_cfm: {domain:'sensor', all:['total','cfm']},
  wifi: {domain:'sensor', all:['wifi','signal'], deviceClass:'signal_strength'},
  filter_life: {domain:'sensor', all:['filter','remaining']},
  filter_pct: {domain:'sensor', all:['filter','percentage']},
  heat_eff: {domain:'sensor', all:['heat','efficiency']},
  imbalance: {domain:'sensor', all:['imbalance']},
  supply_eff: {domain:'sensor', all:['supply','per rpm']},
  exhaust_eff: {domain:'sensor', all:['exhaust','per rpm']},
  run_total: {domain:'sensor', all:['run time','total']},
  run_min: {domain:'sensor', all:['run time','min']},
  run_max: {domain:'sensor', all:['run time','max']},
  run_turbo: {domain:'sensor', all:['run time','turbo']},
  run_manual: {domain:'sensor', all:['run time','manual']},
  run_auto: {domain:'sensor', all:['run time','auto']},
  run_humidity: {domain:'sensor', all:['run time','humidity']},
  run_int: {domain:'sensor', all:['run time','intermittent']},
  run_off: {domain:'sensor', all:['run time','off']},
  erv_status: {domain:'sensor', all:['erv status']},
  model: {domain:'sensor', all:['erv model']},
  firmware: {domain:'sensor', all:['erv firmware']},
  active_mode: {domain:'sensor', all:['active mode']},
  fault: {domain:'sensor', all:['fault']},
  warning: {domain:'sensor', all:['warning']},
  filter_status: {domain:'sensor', all:['filter status']},
  balance_status: {domain:'sensor', all:['balance','status']},
  fan_health: {domain:'sensor', all:['fan health']},
  diagnostic: {domain:'sensor', all:['diagnostic status']},
  fan_mode: {domain:'select', all:['fan mode']},
  fan_reason: {domain:'input_text', all:['fan reason']},
  fan_speed: {domain:'number', all:['fan speed']},
  humidity_control: {domain:'switch', all:['humidity control']},
  humidity_setpoint: {domain:'number', all:['humidity setpoint']},
};
let roles = {};
const DEFAULT_TEMPERATURE_UNIT = '°F';
const DEFAULT_ENTITY_TEMPERATURE_UNIT = '°C';
let cardConfig = {};
let ROOT = document;
let CARD_HOST = null;
let THEME_ROOT = document.documentElement;
let regEntities = {}; let regDevices = {}; let preferredDevice = null;
let lastDiscover = 0;
const initializedElements = new WeakSet();
function markInitialized(element) {
  if (initializedElements.has(element)) return false;
  initializedElements.add(element);
  return true;
}

const THEME_ICONS = { dark: '<svg class="dash-icon" viewBox="0 0 24 24" id="theme-icon"><path d="M3.55 19.09L4.96 20.5L6.76 18.71L5.34 17.29M12 6C8.69 6 6 8.69 6 12S8.69 18 12 18 18 15.31 18 12C18 8.68 15.31 6 12 6M20 13H23V11H20M17.24 18.71L19.04 20.5L20.45 19.09L18.66 17.29M20.45 5L19.04 3.6L17.24 5.39L18.66 6.81M13 1H11V4H13M6.76 5.39L4.96 3.6L3.55 5L5.34 6.81L6.76 5.39M1 13H4V11H1M13 20H11V23H13"/></svg>', light: '<svg class="dash-icon" viewBox="0 0 24 24" id="theme-icon"><path d="M17.75,4.09L15.22,6.03L16.13,9.09L13.5,7.28L10.87,9.09L11.78,6.03L9.25,4.09L12.44,4L13.5,1L14.56,4L17.75,4.09M21.25,11L19.61,12.25L20.2,14.23L18.5,13.06L16.8,14.23L17.39,12.25L15.75,11L17.81,10.95L18.5,9L19.19,10.95L21.25,11M18.97,15.95C19.8,15.87 20.69,17.05 20.16,17.8C19.84,18.25 19.5,18.67 19.08,19.07C15.17,23 8.84,23 4.94,19.07C1.03,15.17 1.03,8.83 4.94,4.93C5.34,4.53 5.76,4.17 6.21,3.85C6.96,3.32 8.14,4.21 8.06,5.04C7.79,7.9 8.75,10.87 10.95,13.06C13.14,15.26 16.1,16.22 18.97,15.95M17.33,17.97C14.5,17.81 11.7,16.64 9.53,14.5C7.36,12.31 6.2,9.5 6.04,6.68C3.23,9.82 3.34,14.64 6.35,17.66C9.37,20.67 14.19,20.78 17.33,17.97Z"/></svg>' };
const DRAG_ICON_SVG = '<svg class="dash-icon" viewBox="0 0 24 24"><path d="M9,3H11V5H9V3M13,3H15V5H13V3M9,7H11V9H9V7M13,7H15V9H13V7M9,11H11V13H9V11M13,11H15V13H13V11M9,15H11V17H9V15M13,15H15V17H13V15M9,19H11V21H9V19M13,19H15V21H13V19Z"/></svg>';

/* ==================== CARD THEMES ==================== */
const THEMES = {
  default: {label: 'Default'},
  cyberpunk: {label: 'Cyberpunk'},
  lcars: {label: 'LCARS (starship console)'},
  pipboy: {label: 'Pip-Boy (wasteland terminal)'},
  'pipboy-amber': {label: 'Pip-Boy Amber (wasteland terminal)'},
  matrix: {label: 'Matrix (digital rain)'},
  tron: {label: 'Tron (the grid)'},
  nostromo: {label: 'Nostromo (MU/TH/UR terminal)'},
  synthwave: {label: 'Synthwave (neon sunset)'},
  hal: {label: 'HAL 9000 (calm and red)'},
  flux: {label: 'Back to the Future (flux capacitor)'},
};

function applyCardTheme(name) {
  const host = CARD_HOST || document.body;
  [...host.classList].filter(c => c.startsWith('theme-')).forEach(c => host.classList.remove(c));
  if (name && name !== 'default' && THEMES[name]) host.classList.add('theme-' + name);
  safeSet('erv_ha_card_theme', name || 'default');
}
function applyCardBackground() {
  const host = CARD_HOST || document.body;
  const transparent = cardConfig.transparent === true;
  host.classList.toggle('transparent-background', transparent);
  host.style.background = transparent ? 'transparent' : 'var(--bg-gradient)';
}

/* ==================== FEATURE VISIBILITY ==================== */
function featureEnabled(name) {
  const f = cardConfig.features || {};
  return f[name] !== false;
}
function applyFeatures() {
  const toggle = (selector, enabled) => {
    ROOT.querySelectorAll(selector).forEach(el => { el.style.display = enabled ? '' : 'none'; });
  };
  toggle('.temp-exhaust', featureEnabled('exhaust_temp'));
  toggle('.core-label', featureEnabled('temp_delta'));
  toggle('.efficiency-badge', featureEnabled('heat_efficiency'));
  toggle('.airflow-overlay', featureEnabled('airflow'));
  ['controls', 'fan_reason', 'metrics', 'trends', 'diagnostics', 'runtime', 'system'].forEach(block => {
    toggle(`[data-block="${block}"]`, featureEnabled(block));
  });
  toggle('[data-filter-section]', featureEnabled('filter'));
}

/* ==================== SAFE STORAGE ==================== */
function safeGet(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
function safeSet(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* storage unavailable */ } }
function safeRemove(key) { try { localStorage.removeItem(key); } catch (e) { /* storage unavailable */ } }
function safeGetArray(key) {
  try { const parsed = JSON.parse(safeGet(key) || '[]'); return Array.isArray(parsed) ? parsed : []; }
  catch (e) { return []; }
}
function safeGetObject(key) {
  try { const parsed = JSON.parse(safeGet(key) || '{}'); return (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) ? parsed : {}; }
  catch (e) { return {}; }
}

let trends = [], filterLog = [], currentMinuteBucket = null, updateTimer = null, historyTimer = null, hass = null;


/* ==================== ENTITY RESOLUTION ==================== */
function deviceHaystack(entityId) {
  const e = regEntities[entityId];
  if (!e) return '';
  const d = regDevices[e.device_id];
  return [e.original_name, e.name, d && d.name, d && d.name_by_user, d && d.model, d && d.manufacturer]
    .filter(Boolean).join(' ');
}
function haystack(entityId, st) {
  const raw = entityId + ' ' + ((st && st.attributes && st.attributes.friendly_name) || '') + ' ' + deviceHaystack(entityId);
  return (raw + ' ' + raw.replace(/[_-]+/g, ' ')).toLowerCase();
}
function ruleMatches(def, hay) {
  if (def.not && def.not.some(k => hay.includes(k))) return false;
  return def.all.every(k => hay.includes(k));
}
async function loadRegistries() {
  if (!hass.connection) return;
  try {
    const [entities, devices] = await Promise.all([
      hass.connection.sendMessage({type: 'config/entity_registry/list'}),
      hass.connection.sendMessage({type: 'config/device_registry/list'}),
    ]);
    regEntities = {}; regDevices = {};
    entities.forEach(e => { regEntities[e.entity_id] = e; });
    devices.forEach(d => { regDevices[d.id] = d; });
  } catch (e) { console.warn('ERV: registry load failed', e); }
}
function deviceScores(allowed) {
  const scores = {};
  for (const [entityId, st] of Object.entries(hass.states)) {
    const e = regEntities[entityId];
    if (!e || !e.device_id) continue;
    if (allowed && !allowed.has(entityId)) continue;
    const hay = haystack(entityId, st);
    const domain = entityId.split('.')[0];
    for (const def of Object.values(ROLE_RULES)) {
      if (def.domain && def.domain !== domain) continue;
      if (ruleMatches(def, hay)) { scores[e.device_id] = (scores[e.device_id] || 0) + 1; break; }
    }
  }
  return scores;
}
function findEntity(def, allowed) {
  const matches = [];
  for (const [entityId, st] of Object.entries(hass.states)) {
    if (def.domain && !entityId.startsWith(def.domain + '.')) continue;
    if (allowed && !allowed.has(entityId)) continue;
    const attrs = (st && st.attributes) || {};
    const byName = ruleMatches(def, haystack(entityId, st));
    const byDeviceClass = def.deviceClass && attrs.device_class === def.deviceClass;
    if (byName || byDeviceClass) matches.push(entityId);
  }
  matches.sort((a, b) => {
    const ea = regEntities[a], eb = regEntities[b];
    const pa = preferredDevice && ea && ea.device_id === preferredDevice ? 1 : 0;
    const pb = preferredDevice && eb && eb.device_id === preferredDevice ? 1 : 0;
    if (pa !== pb) return pb - pa;
    const na = ruleMatches(def, haystack(a, hass.states[a])) ? 1 : 0;
    const nb = ruleMatches(def, haystack(b, hass.states[b])) ? 1 : 0;
    if (na !== nb) return nb - na;
    return (b.includes('erv') ? 1 : 0) - (a.includes('erv') ? 1 : 0);
  });
  return matches[0] || null;
}
async function resolveRoles() {
  if (!hass) return;
  lastDiscover = Date.now();
  await loadRegistries();
  let allowed = null;
  if (cardConfig.device) {
    const ids = Object.values(regEntities).filter(e => e.device_id === cardConfig.device).map(e => e.entity_id);
    if (ids.length) allowed = new Set(ids);
  }
  const scores = deviceScores(allowed);
  const best = Object.entries(scores).sort((a, b) => b[1] - a[1])[0];
  preferredDevice = cardConfig.device || (best ? best[0] : null);
  const next = {};
  for (const [role, def] of Object.entries(ROLE_RULES)) next[role] = findEntity(def, allowed);
  const overrides = cardConfig.entities || {};
  for (const [role, id] of Object.entries(overrides)) {
    if (id && hass.states[id]) next[role] = id;
  }
  roles = next;
  const found = Object.values(next).filter(Boolean).length;
  const missing = Object.entries(next).filter(([, v]) => !v).map(([k]) => k);
  console.info(`ERV: auto-discovered ${found}/${Object.keys(ROLE_RULES).length} entities (device: ${preferredDevice || 'any'})`);
  if (missing.length) console.warn('ERV: unmatched roles:', missing.join(', '));
  const unavailable = Object.entries(next)
    .filter(([, id]) => id && hass.states[id] && ['unavailable', 'unknown'].includes(hass.states[id].state))
    .map(([k]) => k);
  if (unavailable.length) console.warn('ERV: matched but unavailable:', unavailable.join(', '));
}

function state(key) {
  if (!hass) return null;
  const id = roles[key] || ENT[key];
  const el = id ? hass.states[id] : null;
  return el ? el.state : null;
}
function num(key) { const v = parseFloat(state(key)); return isNaN(v) ? null : v; }
function txt(key) { const v = state(key); return (v === null || v === undefined || v === 'unknown' || v === 'unavailable') ? null : v; }

/* ==================== INIT ==================== */
async function initDashboard() {
  const errors = [];
  const step = (name, fn) => {
    try { fn(); } catch (e) { errors.push(name + ': ' + e.message); console.error('ERV init ' + name, e); }
  };
  applyCardTheme(cardConfig.theme || safeGet('erv_ha_card_theme') || 'default');
  applyCardBackground();
  step('theme', initTheme);
  step('layout', initLayout);
  step('features', applyFeatures);
  step('controls', initControls);
  step('debug', initDebug);
  step('flow', initFlow);
  step('filterLog', loadFilterLog);
  try { await resolveRoles(); } catch (e) { errors.push('discovery: ' + e.message); console.error(e); }
  try { await loadHistoryTrends(); } catch (e) { console.warn('ERV: history load failed', e); }
  if (historyTimer) clearInterval(historyTimer);
  historyTimer = setInterval(() => {
    loadHistoryTrends().catch(err => console.warn('ERV: history refresh failed', err));
  }, CONFIG.historyRefreshInterval);
  const foundCount = Object.values(roles).filter(Boolean).length;
  if (hass && foundCount === 0) {
    const notice = ROOT.getElementById('ha-notice');
    if (notice) {
      notice.style.display = 'block';
      notice.textContent = 'No ERV entities matched (' + Object.keys(hass.states).length +
        ' states available). Hard-refresh your browser (Ctrl+F5) if you just updated the card.';
    }
  }
  const statusEl = ROOT.getElementById('status-text');
  if (statusEl) statusEl.textContent = hass ? 'Connected to Home Assistant' : 'No HA connection';
  try { updateDashboard(); } catch (e) { errors.push('update: ' + e.message); console.error(e); }
  if (updateTimer) clearInterval(updateTimer);
  updateTimer = setInterval(() => {
    try { updateDashboard(); } catch (e) { console.error('ERV update error', e); }
  }, CONFIG.updateInterval);
  if (errors.length) {
    const notice = ROOT.getElementById('ha-notice');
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
const DIAGNOSTIC_HIGH_LOAD_CFM = 100;
const DIAGNOSTIC_MIN_CFM = 35;
function diagnosticLowLoad(sc, ec) {
  const cfm = Math.max(sc || 0, ec || 0);
  return cfm >= DIAGNOSTIC_MIN_CFM && cfm < DIAGNOSTIC_HIGH_LOAD_CFM;
}
function diagnosticHighLoad(sc, ec) {
  return Math.max(sc || 0, ec || 0) >= DIAGNOSTIC_HIGH_LOAD_CFM;
}
function lowLoadDiagnosticExplanation(sc, ec, balance) {
  const balanceText = balance && balance !== '--' ? ` Airflow balance is ${balance}.` : '';
  const difference = Math.abs(sc - ec);
  const average = (sc + ec) / 2;
  const lowSpeed = average >= 40 && average <= 50;
  const action = lowSpeed && difference > 7
    ? ' The low-speed difference is above the 5–7 CFM practical target; re-check at a higher speed before adjusting dampers.'
    : ' These readings do not indicate a restriction; leave dampers alone and re-check at 100+ CFM.';
  return `Low-load operation at ${fmt(sc, 0)}/${fmt(ec, 0)} CFM: CFM/RPM and RPM differences are not reliable health indicators at this load.${balanceText}${action}`;
}
const IMBALANCE_IDEAL_PCT = 5;
const IMBALANCE_ACCEPTABLE_PCT = 10;
const IMBALANCE_WARNING_PCT = 15;
function imbalanceLevel(imbalance) {
  const value = Math.abs(Number.isFinite(imbalance) ? imbalance : 0);
  if (value <= IMBALANCE_IDEAL_PCT) return { key: 'ideal', label: 'Ideal', impact: 'Peak heat and moisture recovery.' };
  if (value <= IMBALANCE_ACCEPTABLE_PCT) return { key: 'acceptable', label: 'Acceptable', impact: 'Standard manufacturer tolerance with negligible impact on efficiency.' };
  if (value <= IMBALANCE_WARNING_PCT) return { key: 'warning', label: 'Warning Zone', impact: 'Noticeable drop in core heat/moisture transfer; begins pressurizing or depressurizing the house.' };
  return { key: 'action', label: 'Action Needed', impact: 'Core efficiency can drop sharply, defrost cycles can fail, and building-pressure risks increase.' };
}
function imbalanceFeedback(d) {
  const sc = d.supplyCfm || 0, ec = d.exhaustCfm || 0;
  const total = sc + ec;
  if (total < 1) return 'No airflow to evaluate.';
  const imbalance = Number.isFinite(d.imbalance) ? d.imbalance : (sc - ec) / total * 100;
  const level = imbalanceLevel(imbalance);
  const difference = Math.abs(sc - ec);
  let text = `${level.label}: ${fmt(sc, 0)} supply / ${fmt(ec, 0)} exhaust CFM (total ${fmt(total, 0)}); ${fmt(imbalance, 1)}% imbalance, ${fmt(difference, 1)} CFM difference. ${level.impact}`;
  if (level.key === 'warning' || level.key === 'action') {
    if (imbalance > 0) text += ' Supply is higher: in cold weather, positive pressure can push warm, humid indoor air into wall cavities or attics, causing condensation, mold, or rot.';
    else text += ' Exhaust is higher: negative pressure can draw soil gases such as radon into the home or backdraft carbon monoxide from atmospheric-vented appliances.';
    text += ' Freezing weather can also worsen frost buildup and defrost/drain-pan problems. Check filters, the core and exterior insect screens, frost accumulation, and HVAC blower/filter/static-pressure changes before adjusting fan speeds or dampers.';
  }
  const average = total / 2;
  if (average >= 40 && average <= 50) {
    const targetText = difference <= 7 ? `within the target at ${fmt(difference, 1)} CFM` : `above the target at ${fmt(difference, 1)} CFM`;
    text += ` At low continuous speeds (about 40–50 CFM per side), a 10% margin is only about 4–5 CFM, so measurement error is significant; aim for a 5–7 CFM difference (${targetText}).`;
  }
  return text;
}
function fanHealthLabel(value, supplyCfm = 0, exhaustCfm = 0) {
  const health = value || '';
  if (health.includes('Degradation')) {
    if (diagnosticLowLoad(supplyCfm, exhaustCfm)) return 'OK';
    return 'Low airflow per RPM';
  }
  if (health === 'Low Airflow') return 'Low fan airflow';
  if (health === 'Sensor Fault') return 'Fan sensor fault';
  return health || '--';
}
function diagnosticLabel(value, health, supplyCfm = 0, exhaustCfm = 0, imbalance) {
  if ((value || '') === 'Fan Issue') {
    if ((health || '').includes('Degradation')) {
      if (Number.isFinite(imbalance) && Math.abs(imbalance) > IMBALANCE_ACCEPTABLE_PCT) return imbalanceLevel(imbalance).label;
      if (diagnosticLowLoad(supplyCfm, exhaustCfm)) return 'OK';
      return 'Fan efficiency warning';
    }
    if (health === 'Low Airflow') return 'Low fan airflow';
    if (health === 'Sensor Fault') return 'Fan sensor fault';
    return 'Fan issue';
  }
  return value || '--';
}
function diagnosticExplanation(d) {
  const health = d.fanHealth || '';
  const status = d.diagnostic || '';
  const fault = d.fault || 'OK';
  const warning = d.warning || 'OK';
  const sc = d.supplyCfm || 0, sr = d.supplyRpm || 0;
  const ec = d.exhaustCfm || 0, er = d.exhaustRpm || 0;
  const supplyRatio = sr > 1 ? sc / sr : null;
  const exhaustRatio = er > 1 ? ec / er : null;
  const balance = d.balance || '--';
  const imbalance = d.imbalance;
  const lowLoad = diagnosticLowLoad(sc, ec);
  const highLoad = diagnosticHighLoad(sc, ec);
  const running = sr > 0 || er > 0;
  if (fault !== 'OK') return `ERV reports fault "${fault}". Check the ERV controller or display for the fault code.`;
  if (warning !== 'OK') return `ERV reports warning "${warning}". Check the ERV controller or display for the warning code.`;
  if (health.includes('Degradation')) {
    if (lowLoad) return lowLoadDiagnosticExplanation(sc, ec, balance);
    if (highLoad) return `High-load fan efficiency warning: supply ${fmt(supplyRatio, 3)} and exhaust ${fmt(exhaustRatio, 3)} CFM/RPM. One fan may be at its ceiling while CFM falls below target. Check that side's duct run or filter and the ERV W/E or flashing house icon.`;
    return `Low airflow at ${fmt(sc, 0)}/${fmt(ec, 0)} CFM: readings are below the ${DIAGNOSTIC_MIN_CFM} CFM minimum. Check for a blocked port or heavy filter restriction, then verify the airflow sensor.`;
  }
  if (health === 'Low Airflow') {
    const low = [];
    if (sr > 100 && sc < 5) low.push(`supply ${fmt(sr, 0)} RPM but only ${fmt(sc, 0)} CFM`);
    else if (highLoad && sc < DIAGNOSTIC_MIN_CFM) low.push(`supply ${fmt(sc, 0)} CFM at high load`);
    if (er > 100 && ec < 5) low.push(`exhaust ${fmt(er, 0)} RPM but only ${fmt(ec, 0)} CFM`);
    else if (highLoad && ec < DIAGNOSTIC_MIN_CFM) low.push(`exhaust ${fmt(ec, 0)} CFM at high load`);
    if (highLoad) return `High-load airflow restriction possible: ${low.join(' and ') || ('one fan is below the ' + DIAGNOSTIC_MIN_CFM + ' CFM minimum')}. Check that side's duct run or filter and the ERV W/E or flashing house icon.`;
    return `Low airflow despite fan rotation: ${low.join(' and ') || 'one fan reports very little airflow'}. Check for a blocked port or heavy filter restriction, then verify the airflow sensor.`;
  }
  if (health === 'Sensor Fault') {
    return `RPM and CFM readings disagree: supply ${fmt(sc, 0)} CFM at ${fmt(sr, 0)} RPM; exhaust ${fmt(ec, 0)} CFM at ${fmt(er, 0)} RPM. Check sensor wiring and calibration.`;
  }
  if (Number.isFinite(imbalance) && Math.abs(imbalance) > IMBALANCE_ACCEPTABLE_PCT) {
    const level = imbalanceLevel(imbalance);
    return `${level.label}: airflow imbalance exceeds the acceptable ±10% limit. See Airflow balance feedback for measured CFM, impacts, and likely causes.`;
  }
  if (running && lowLoad && (health === 'OK' || health === 'Idle')) return lowLoadDiagnosticExplanation(sc, ec, balance);
  if (status === 'Fan Issue' || (health && health !== 'OK' && health !== 'Idle')) {
    return `ESPHome reports ${health || status || 'a fan issue'}. Supply: ${fmt(sc, 0)} CFM at ${fmt(sr, 0)} RPM; exhaust: ${fmt(ec, 0)} CFM at ${fmt(er, 0)} RPM. Check fan operation and airflow sensors.`;
  }
  return 'No fan, airflow-balance, fault, or warning issue is currently detected.';
}
function updateDashboardUnsafe() {
  setText('supply-cfm', fmt(num('supply_cfm'), 0));
  setText('supply-rpm', fmt(num('supply_rpm'), 0));
  setText('exhaust-cfm', fmt(num('exhaust_cfm'), 0));
  setText('exhaust-rpm', fmt(num('exhaust_rpm'), 0));
  setText('temp-intake', fmtTemp(num('temp_intake'), 'temp_intake'));
  setText('temp-exhaust', fmtTemp(num('temp_exhaust'), 'temp_exhaust'));
  setText('temp-delta', fmt(temperatureValue('temp_delta', num('temp_delta'), true), 1));
  setText('temp-delta-unit', temperatureUnit());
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
  ROOT.getElementById('filter-bar-fill').style.width = Math.min(100, Math.max(0, filterPct)) + '%';

  const sc = num('supply_cfm') || 0, ec = num('exhaust_cfm') || 0;
  const sr = num('supply_rpm') || 0, er = num('exhaust_rpm') || 0;
  const running = sr > 0 || er > 0;
  const imb = (sc + ec) < 1 ? 0 : (sc - ec) / (sc + ec) * 100;
  const fanHealth = txt('fan_health');
  const diagnostic = txt('diagnostic');
  const fault = txt('fault') || 'OK';
  const warning = txt('warning') || 'OK';
  const balance = txt('balance_status') || '--';
  setText('airflow-imbalance', fmt(imb, 1));
  setText('balance-status', balance);
  setText('fan-health', fanHealthLabel(fanHealth, sc, ec));
  setText('supply-eff', fmt(num('supply_eff') ?? (sr > 1 ? sc / sr : null), 3));
  setText('exhaust-eff', fmt(num('exhaust_eff') ?? (er > 1 ? ec / er : null), 3));
  setText('fault-status', fault);
  setText('warning-status', warning);
  setText('diagnostic-status', diagnosticLabel(diagnostic, fanHealth, sc, ec, imb));
  setText('diagnostic-reason', diagnosticExplanation({
    fanHealth, diagnostic, fault, warning, balance,
    supplyCfm: sc, supplyRpm: sr, exhaustCfm: ec, exhaustRpm: er, imbalance: imb,
  }));
  setText('imbalance-reason', imbalanceFeedback({ supplyCfm: sc, exhaustCfm: ec, imbalance: imb }));

  setText('run-total', fmt(num('run_total'), 2)); setText('run-min', fmt(num('run_min'), 2));
  setText('run-max', fmt(num('run_max'), 2)); setText('run-turbo', fmt(num('run_turbo'), 2));
  setText('run-manual', fmt(num('run_manual'), 2)); setText('run-auto', fmt(num('run_auto'), 2));
  setText('run-humidity', fmt(num('run_humidity'), 2)); setText('run-int', fmt(num('run_int'), 2));
  setText('run-off', fmt(num('run_off'), 2));

  setText('erv-model', txt('model') || '--');
  setText('erv-firmware', txt('firmware') || '--');
  setText('active-mode', txt('active_mode') || '--');
  setText('fan-reason', txt('fan_reason') || '--');

  updateERVStatus(running);
  updateFlowSpeed();
  syncControls();
  recordTrendPoint(); recordFilterPoint(); drawAllCharts(); updateFilterPrediction();
}

function updateERVStatus(running) {
  const badge = ROOT.getElementById('status-badge');
  badge.className = 'status-badge ' + (running ? 'running' : 'stopped');
  ROOT.getElementById('status-text').textContent = running ? 'ERV Running' : 'ERV Standby';
  ROOT.getElementById('supply-path').classList.toggle('active', running);
  ROOT.getElementById('exhaust-path').classList.toggle('active', running);
}

const flow = { supply: null, exhaust: null, duration: 4,
  supplyColor: '#ec1f26', exhaustColor: '#144683',
  supplyMixedColor: '#144683', exhaustMixedColor: '#ec1f26', rafId: null };

function findMixPhase(curve, length) {
  let bestPhase = 0.5, bestDistance = Infinity;
  for (let i = 0; i <= 100; i++) {
    const distance = length * i / 100;
    const p = curve.getPointAtLength(distance);
    const d = Math.hypot(p.x - 586, p.y - 547);
    if (d < bestDistance) { bestDistance = d; bestPhase = length ? distance / length : 0.5; }
  }
  return bestPhase;
}

function initFlow() {
  const setup = (groupId, curveId) => {
    const curve = ROOT.getElementById(curveId);
    const group = ROOT.getElementById(groupId);
    const arrows = Array.from(ROOT.querySelectorAll(`#${groupId} .flow-arrow`));
    if (!curve || !group || !arrows.length || typeof curve.getTotalLength !== 'function') return null;
    const length = curve.getTotalLength();
    return { curve, group, arrows, length, phase: 0,
      mixPhase: findMixPhase(curve, length) };
  };
  flow.supply = setup('supply-path', 'supplyCurve');
  flow.exhaust = setup('exhaust-path', 'exhaustCurve');
  if (!flow.rafId) flow.rafId = requestAnimationFrame(animateFlow);
}
function animateFlow(time) {
  flow.rafId = requestAnimationFrame(animateFlow);
  if (!flow.lastTime) flow.lastTime = time;
  const dt = Math.min(0.1, (time - flow.lastTime) / 1000);
  flow.lastTime = time;
  animateStream(flow.supply, dt, flow.supplyColor, flow.supplyMixedColor);
  animateStream(flow.exhaust, dt, flow.exhaustColor, flow.exhaustMixedColor);
}
function animateStream(stream, dt, from, to) {
  if (!stream || !stream.group.classList.contains('active')) return;
  stream.phase = (stream.phase + dt / flow.duration) % 1;
  stream.arrows.forEach((arrow, i) => {
    const phase = (stream.phase + i / stream.arrows.length) % 1;
    const dist = phase * stream.length;
    const p = stream.curve.getPointAtLength(dist);
    const p2 = stream.curve.getPointAtLength(Math.min(stream.length, dist + 2));
    const angle = Math.atan2(p2.y - p.y, p2.x - p.x) * 180 / Math.PI;
    arrow.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${angle.toFixed(1)})`);
    const mixPhase = stream.mixPhase ?? 0.5;
    const mixStart = Math.max(0, mixPhase - 0.12), mixEnd = Math.min(1, mixPhase + 0.12);
    const mix = phase <= mixStart ? 0 : phase >= mixEnd ? 1 : (phase - mixStart) / (mixEnd - mixStart);
    arrow.style.fill = lerpColor(from, to, mix);
  });
}
function parseHex(c) {
  const m = /^#([0-9a-f]{6})$/i.exec((c || '').trim());
  if (!m) return null;
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function lerpColor(a, b, t) {
  const pa = parseHex(a), pb = parseHex(b);
  if (!pa || !pb) return a;
  const c = pa.map((v, i) => Math.round(v + (pb[i] - v) * t));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}
function flowDurationForCfm(cfm) {
  const c = Math.max(0, cfm || 0);
  if (c <= 40) return 5;
  if (c >= 110) return 1;
  return 5 - (c - 40) * (4 / 70);
}
function updateFlowSpeed() {
  const cfm = num('total_cfm') || num('supply_cfm') || num('exhaust_cfm') || 0;
  flow.duration = flowDurationForCfm(cfm);
  const styles = getComputedStyle(THEME_ROOT);
  flow.supplyColor = styles.getPropertyValue('--air-supply').trim() || '#ec1f26';
  flow.exhaustColor = styles.getPropertyValue('--air-exhaust').trim() || '#144683';
  flow.supplyMixedColor = styles.getPropertyValue('--air-supply-mixed').trim() || '#144683';
  flow.exhaustMixedColor = styles.getPropertyValue('--air-exhaust-mixed').trim() || '#ec1f26';
}

const pendingSelects = new Map();
function markSelectPending(sel) { pendingSelects.set(sel.id, Date.now()); }
function selectPending(sel) {
  const t = pendingSelects.get(sel.id);
  if (t && Date.now() - t < 4000) return true;
  pendingSelects.delete(sel.id);
  return false;
}
function syncSelectOptions(sel, options) {
  const current = Array.from(sel.options).map(o => o.value);
  if (current.length === options.length && current.every((v, i) => v === options[i])) return;
  sel.innerHTML = '';
  options.forEach(o => {
    const opt = document.createElement('option');
    opt.value = o; opt.textContent = o;
    sel.appendChild(opt);
  });
}

function syncControls() {
  const mode = txt('fan_mode');
  const sel = ROOT.getElementById('fan-mode');
  if (sel) {
    const st = roles.fan_mode && hass ? hass.states[roles.fan_mode] : null;
    const options = st && st.attributes && Array.isArray(st.attributes.options) ? st.attributes.options : null;
    if (options && options.length) syncSelectOptions(sel, options);
    if (mode && document.activeElement !== sel && !selectPending(sel)) sel.value = mode;
  }
  const speed = num('fan_speed');
  const slider = ROOT.getElementById('fan-speed');
  if (speed !== null && slider && document.activeElement !== slider) {
    slider.value = speed; setText('fan-speed-value', fmt(speed, 0));
  }
  const hc = state('humidity_control');
  if (hc !== null) {
    const on = hc === 'on' || hc === true || hc === '1';
    const cb = ROOT.getElementById('humidity-control');
    if (cb && document.activeElement !== cb) { cb.checked = on; toggleHumiditySetpoint(on); }
  }
  const hs = num('humidity_setpoint');
  const hslider = ROOT.getElementById('humidity-setpoint');
  if (hs !== null && hslider && document.activeElement !== hslider) {
    hslider.value = hs; setText('humidity-setpoint-value', fmt(hs, 0));
  }
}

function setText(id, value) { const el = ROOT.getElementById(id); if (el) el.textContent = value; }
function fmt(v, d = 0) { return (v === null || v === undefined || isNaN(v)) ? '--' : Number(v).toFixed(d); }
function normalizeTemperatureUnit(unit) {
  const value = String(unit || '').toLowerCase().replace('°', '');
  if (value === 'f' || value === 'fahrenheit') return '°F';
  if (value === 'c' || value === 'celsius') return '°C';
  return null;
}
function entityTemperatureUnit(role) {
  const id = roles[role] || ENT[role];
  const entity = hass && hass.states && id ? hass.states[id] : null;
  const unit = entity && entity.attributes && normalizeTemperatureUnit(entity.attributes.unit_of_measurement);
  return unit || DEFAULT_ENTITY_TEMPERATURE_UNIT;
}
function temperatureUnit() {
  return normalizeTemperatureUnit(cardConfig.temperature_unit) || DEFAULT_TEMPERATURE_UNIT;
}
function convertTemperature(value, fromUnit, toUnit, delta = false) {
  if (value === null || value === undefined || isNaN(value) || fromUnit === toUnit) return value;
  if (delta) return fromUnit === '°C' ? value * 9 / 5 : value * 5 / 9;
  return fromUnit === '°C' ? value * 9 / 5 + 32 : (value - 32) * 5 / 9;
}
function temperatureValue(role, value, delta = false) {
  return convertTemperature(value, entityTemperatureUnit(role), temperatureUnit(), delta);
}
function fmtTemp(v, role = 'temp_intake') {
  const unit = temperatureUnit();
  const converted = convertTemperature(v, entityTemperatureUnit(role), unit);
  return (converted === null || converted === undefined || isNaN(converted)) ? '--' + unit : Number(converted).toFixed(1) + unit;
}
function toggleHumiditySetpoint(show) { ROOT.getElementById('humidity-setpoint-group').style.display = show ? 'block' : 'none'; }

/* ==================== CONTROLS (via Home Assistant services) ==================== */
function initControls() {
  const fanMode = ROOT.getElementById('fan-mode');
  if (!fanMode || !markInitialized(fanMode)) return;
  fanMode.addEventListener('change', e => {
    const sel = e.target;
    markSelectPending(sel);
    callService('select', 'select_option', { entity_id: roles.fan_mode || ENT.fan_mode, option: sel.value },
      () => pendingSelects.delete(sel.id));
  });
  const fs = ROOT.getElementById('fan-speed');
  fs.addEventListener('input', e => setText('fan-speed-value', e.target.value));
  fs.addEventListener('change', e =>
    callService('number', 'set_value', { entity_id: roles.fan_speed || ENT.fan_speed, value: Number(e.target.value) }));
  ROOT.getElementById('humidity-control').addEventListener('change', e => {
    callService('switch', e.target.checked ? 'turn_on' : 'turn_off', { entity_id: roles.humidity_control || ENT.humidity_control });
    toggleHumiditySetpoint(e.target.checked);
  });
  const hs = ROOT.getElementById('humidity-setpoint');
  hs.addEventListener('input', e => setText('humidity-setpoint-value', e.target.value));
  hs.addEventListener('change', e =>
    callService('number', 'set_value', { entity_id: roles.humidity_setpoint || ENT.humidity_setpoint, value: Number(e.target.value) }));
  ROOT.getElementById('filter-reset-btn').addEventListener('click', () => {
    if (confirm('Reset filter life to default (90 days)?'))
      callService('button', 'press', { entity_id: ENT.btn_filter_reset });
  });
  ROOT.getElementById('boost-btn').addEventListener('click', () => {
    if (confirm('Activate boost mode for 30 minutes?'))
      callService('button', 'press', { entity_id: ENT.btn_boost });
  });
  ROOT.getElementById('reset-counters-btn').addEventListener('click', () => {
    if (confirm('Reset energy and runtime counters?'))
      callService('button', 'press', { entity_id: ENT.btn_reset_counters });
  });
}
function callService(domain, service, data, onError) {
  if (!hass) { notify('Not connected to Home Assistant', 'error'); if (onError) onError(); return; }
  hass.callService(domain, service, data).then(() => notify('Command sent', 'success'))
    .catch(err => { notify('Command failed: ' + err, 'error'); if (onError) onError(); });
}

/* ==================== THEME ==================== */
function initTheme() {
  const toggle = ROOT.getElementById('theme-toggle');
  if (!toggle || !markInitialized(toggle)) return;
  applyTheme(safeGet(CONFIG.themeKey) || 'dark');
  toggle.addEventListener('click', () => {
    const next = THEME_ROOT.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next); safeSet(CONFIG.themeKey, next); drawAllCharts();
  });
}
function applyTheme(t) {
  THEME_ROOT.setAttribute('data-theme', t);
  const icon = ROOT.getElementById('theme-icon');
  if (icon && THEME_ICONS[t]) icon.outerHTML = THEME_ICONS[t];
}

/* ==================== ENTITY DIAGNOSTICS ==================== */
function initDebug() {
  const toggle = ROOT.getElementById('debug-toggle');
  if (!toggle || !markInitialized(toggle)) return;
  toggle.addEventListener('click', () => {
    const panel = ROOT.getElementById('debug-panel');
    const show = panel.style.display === 'none';
    panel.style.display = show ? 'block' : 'none';
    if (show) renderDebug();
  });
}
function renderDebug() {
  const rows = Object.keys(ROLE_RULES).map(role => {
    const id = roles[role];
    const st = id && hass ? hass.states[id] : null;
    const status = id ? (st ? ' = ' + st.state : ' (not in states)') : '';
    return `<div class="info-item"><span class="info-label">${role}</span>` +
      `<span class="info-value">${id || 'NOT FOUND'}${status}</span></div>`;
  }).join('');
  ROOT.getElementById('debug-content').innerHTML =
    `<p>States available: ${hass ? Object.keys(hass.states).length : 0} | Device: ${preferredDevice || 'any'}` +
    ` | Tip: if a value shows -- even though its entity is listed, that entity is unavailable on the device.</p>` + rows;
}

/* ==================== BOARD LAYOUT (two columns, drag anywhere + resize) ==================== */
const BOARD_LAYOUT_KEY = 'erv_ha_board_layout';
const COLLAPSED_SECTIONS_KEY = 'erv_ha_collapsed_sections';
const HEADER_WIDTH_KEY = 'erv_ha_header_width';
const DEFAULT_LAYOUT = {
  left: ['image', 'controls', 'fan_reason'],
  right: ['metrics', 'trends', 'diagnostics', 'runtime', 'system'],
  leftWidth: 60
};
let draggedBlock = null;

function initCollapsibleSections() {
  const board = ROOT.getElementById('board');
  if (!board) return;
  const collapsedSections = safeGetObject(COLLAPSED_SECTIONS_KEY);
  board.querySelectorAll('.block.panel-section').forEach(block => {
    const heading = block.querySelector(':scope > h2');
    if (!heading || block.querySelector(':scope > .section-content')) return;
    const content = document.createElement('div');
    content.className = 'section-content';
    content.id = `section-${block.dataset.block}-content`;
    Array.from(block.children).forEach(child => {
      if (child !== heading) content.appendChild(child);
    });
    block.appendChild(content);
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'section-toggle';
    toggle.setAttribute('aria-controls', content.id);
    toggle.innerHTML = heading.innerHTML + '<span class="section-chevron" aria-hidden="true"></span>';
    heading.innerHTML = '';
    heading.appendChild(toggle);
    block.classList.add('collapsible-section');
    const collapsed = collapsedSections[block.dataset.block] === true;
    block.classList.toggle('collapsed', collapsed);
    toggle.setAttribute('aria-expanded', String(!collapsed));
    toggle.addEventListener('click', () => {
      const isCollapsed = block.classList.toggle('collapsed');
      collapsedSections[block.dataset.block] = isCollapsed;
      safeSet(COLLAPSED_SECTIONS_KEY, JSON.stringify(collapsedSections));
      toggle.setAttribute('aria-expanded', String(!isCollapsed));
    });
  });
}
function initHeaderResize() {
  const header = ROOT.querySelector('header');
  if (!header || !ROOT.getElementById('header-resize-handle')) return;
  const savedWidth = parseFloat(safeGet(HEADER_WIDTH_KEY));
  if (savedWidth) header.style.width = Math.max(30, Math.min(100, savedWidth)) + '%';
  initBlockResize(header, () => safeSet(HEADER_WIDTH_KEY, String(currentBlockWidth(header))));
}
function initLayout() {
  const board = ROOT.getElementById('board');
  if (!board || !markInitialized(board)) return;
  initCollapsibleSections();
  initHeaderResize();
  board.querySelectorAll('.block').forEach(block => {
    if (!block.querySelector(':scope > .block-handle')) {
      const handle = document.createElement('span');
      handle.className = 'block-handle';
      handle.innerHTML = DRAG_ICON_SVG;
      block.appendChild(handle);
      const rz = document.createElement('span');
      rz.className = 'resize-handle';
      block.appendChild(rz);
    }
    initBlockDrag(block);
    initBlockResize(block);
  });
  board.querySelectorAll('.column').forEach(c => c.addEventListener('dragover', onColumnDragover));
  applyBoardLayout();
  ROOT.getElementById('col-splitter').addEventListener('pointerdown', onSplitterDown);
  ROOT.getElementById('layout-reset').addEventListener('click', resetLayout);
}
function initBlockDrag(block) {
  const handle = block.querySelector(':scope > .block-handle');
  handle.addEventListener('mousedown', () => { block.draggable = true; });
  handle.addEventListener('mouseup', () => { block.draggable = false; });
  block.addEventListener('dragstart', e => {
    draggedBlock = block;
    block.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
  });
  block.addEventListener('dragend', () => {
    block.classList.remove('dragging');
    block.draggable = false;
    draggedBlock = null;
    persistBoardLayout();
  });
}
function onColumnDragover(e) {
  e.preventDefault();
  if (!draggedBlock) return;
  const column = e.currentTarget;
  const blocks = Array.from(column.querySelectorAll(':scope > .block')).filter(b => b !== draggedBlock);
  let after = null;
  for (const b of blocks) {
    const r = b.getBoundingClientRect();
    if (e.clientY < r.top + r.height / 2) { after = b; break; }
  }
  if (after == null) column.appendChild(draggedBlock);
  else column.insertBefore(draggedBlock, after);
}
function initBlockResize(block, onResize = persistBoardLayout) {
  const handle = block.querySelector(':scope > .resize-handle');
  handle.addEventListener('pointerdown', e => {
    e.preventDefault();
    const column = block.parentElement;
    const startX = e.clientX;
    const startWidth = currentBlockWidth(block);
    const colWidth = column.clientWidth;
    const onMove = ev => {
      const pct = Math.max(30, Math.min(100, startWidth + (ev.clientX - startX) / colWidth * 100));
      block.style.width = pct + '%';
    };
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      onResize();
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  });
}
function currentBlockWidth(block) {
  const m = /([\d.]+)%/.exec(block.style.width || '');
  return m ? parseFloat(m[1]) : 100;
}
function onSplitterDown(e) {
  e.preventDefault();
  const board = ROOT.getElementById('board');
  const startX = e.clientX;
  const startWidth = parseFloat(board.style.getPropertyValue('--left-w')) || DEFAULT_LAYOUT.leftWidth;
  const boardWidth = board.clientWidth;
  const onMove = ev => {
    const pct = Math.max(30, Math.min(80, startWidth + (ev.clientX - startX) / boardWidth * 100));
    board.style.setProperty('--left-w', pct + '%');
  };
  const onUp = () => {
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', onUp);
    persistBoardLayout();
  };
  window.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp);
}
function applyBoardLayout() {
  const board = ROOT.getElementById('board');
  const saved = safeGetObject(BOARD_LAYOUT_KEY);
  const leftOrder = Array.isArray(saved.left) && saved.left.length ? saved.left : DEFAULT_LAYOUT.left;
  const rightOrder = Array.isArray(saved.right) && saved.right.length ? saved.right : DEFAULT_LAYOUT.right;
  const placed = new Set();
  leftOrder.concat(rightOrder).forEach(name => {
    const block = board.querySelector(`[data-block="${name}"]`);
    if (!block || placed.has(name)) return;
    placed.add(name);
    const col = leftOrder.includes(name) ? 'left' : 'right';
    ROOT.getElementById('column-' + col).appendChild(block);
    const w = saved.widths && saved.widths[name];
    block.style.width = (w || 100) + '%';
  });
  board.querySelectorAll('.block').forEach(block => {
    if (placed.has(block.dataset.block)) return;
    const defCol = DEFAULT_LAYOUT.left.includes(block.dataset.block) ? 'left' : 'right';
    ROOT.getElementById('column-' + defCol).appendChild(block);
    block.style.width = '100%';
  });
  board.style.setProperty('--left-w', (saved.leftWidth || DEFAULT_LAYOUT.leftWidth) + '%');
}
function persistBoardLayout() {
  const board = ROOT.getElementById('board');
  const layout = { left: [], right: [], widths: {},
    leftWidth: parseFloat(board.style.getPropertyValue('--left-w')) || DEFAULT_LAYOUT.leftWidth };
  ['left', 'right'].forEach(col => {
    ROOT.getElementById('column-' + col).querySelectorAll(':scope > .block').forEach(b => {
      layout[col].push(b.dataset.block);
      layout.widths[b.dataset.block] = currentBlockWidth(b);
    });
  });
  safeSet(BOARD_LAYOUT_KEY, JSON.stringify(layout));
}
function resetLayout() {
  safeRemove(BOARD_LAYOUT_KEY);
  safeRemove(COLLAPSED_SECTIONS_KEY);
  safeRemove(HEADER_WIDTH_KEY);
  safeRemove('erv_ha_header_height');
  safeRemove(CONFIG.layoutSectionsKey); safeRemove(CONFIG.layoutMetricsKey);
  const board = ROOT.getElementById('board');
  const header = ROOT.querySelector('header');
  if (header) { header.style.width = ''; header.style.height = ''; }
  if (board) board.querySelectorAll('.collapsible-section').forEach(block => {
    block.classList.remove('collapsed');
    const toggle = block.querySelector(':scope > h2 > .section-toggle');
    if (toggle) toggle.setAttribute('aria-expanded', 'true');
  });
  if (!CARD_HOST) { location.reload(); return; }
  DEFAULT_LAYOUT.left.concat(DEFAULT_LAYOUT.right).forEach(name => {
    const block = board.querySelector(`[data-block="${name}"]`);
    const col = DEFAULT_LAYOUT.left.includes(name) ? 'left' : 'right';
    ROOT.getElementById('column-' + col).appendChild(block);
    block.style.width = '100%';
  });
  board.style.setProperty('--left-w', DEFAULT_LAYOUT.leftWidth + '%');
}

/* ==================== TRENDS ==================== */
const CONFIG = { updateInterval: 2000, trendsMaxPoints: 360, historyRefreshInterval: 300000,
  filterLogKey: 'erv_ha_filter_log', themeKey: 'erv_ha_theme',
  layoutSectionsKey: 'erv_ha_layout_sections', layoutMetricsKey: 'erv_ha_layout_metrics' };

function historyEntityStates(response, entityId, index) {
  if (!response) return [];
  if (Array.isArray(response)) {
    const entry = response[index];
    if (Array.isArray(entry)) return entry;
    return response.filter(item => item && !Array.isArray(item) && item.entity_id === entityId);
  }
  const result = response.result && typeof response.result === 'object' ? response.result : response;
  if (Array.isArray(result)) return historyEntityStates(result, entityId, index);
  return result[entityId] || [];
}

function historyTimestamp(state) {
  const raw = state.last_changed || state.last_updated || state.lc || state.lu;
  if (typeof raw === 'number' || (typeof raw === 'string' && /^\d+$/.test(raw))) {
    const value = Number(raw);
    return value < 100000000000 ? value * 1000 : value;
  }
  const value = new Date(raw).getTime();
  return isNaN(value) ? null : value;
}

async function loadHistoryTrends() {
  if (!hass) return;
  const hint = ROOT.getElementById('trends-hint');
  const callWS = typeof hass.callWS === 'function'
    ? (msg) => hass.callWS(msg)
    : (hass.connection ? (msg) => hass.connection.sendMessage(msg) : null);
  if (!callWS) {
    if (hint) hint.textContent = 'HA history unavailable (live updates only)';
    return;
  }
  const specs = [
    { key: 'cfm', id: roles.total_cfm || ENT.total_cfm },
    { key: 'tempIn', id: roles.temp_intake || ENT.temp_intake, role: 'temp_intake' },
    { key: 'tempEx', id: roles.temp_exhaust || ENT.temp_exhaust, role: 'temp_exhaust' },
    { key: 'power', id: roles.power || ENT.power },
  ].filter(s => s.id && hass.states[s.id]);
  if (!specs.length) {
    trends = [];
    currentMinuteBucket = null;
    if (hint) hint.textContent = 'No trend entities matched';
    drawAllCharts();
    return;
  }
  const end = new Date();
  const start = new Date(end.getTime() - 6 * 3600 * 1000);
  let res;
  try {
    res = await callWS({
      type: 'history/history_during_period',
      start_time: start.toISOString(),
      end_time: end.toISOString(),
      entity_ids: specs.map(s => s.id),
      include_start_time_state: true,
      significant_changes_only: false,
      minimal_response: false,
      no_attributes: true,
    });
  } catch (e) {
    if (hint) hint.textContent = trends.length
      ? 'HA history unavailable; showing last HA history'
      : 'HA history unavailable (live updates only)';
    throw e;
  }
  const statesByEntity = res || {};
  const buckets = new Map();
  specs.forEach((s, index) => {
    const states = historyEntityStates(statesByEntity, s.id, index);
    if (!Array.isArray(states)) return;
    states.forEach(st => {
      if (!st || typeof st !== 'object') return;
      const t = historyTimestamp(st);
      let v = parseFloat(st.state !== undefined ? st.state : st.s);
      if (t === null || isNaN(t) || isNaN(v)) return;
      if (s.role) v = temperatureValue(s.role, v);
      const minute = Math.floor(t / 60000);
      if (!buckets.has(minute)) buckets.set(minute, { t: minute * 60000, sums: {}, counts: {} });
      const b = buckets.get(minute);
      b.sums[s.key] = (b.sums[s.key] || 0) + v;
      b.counts[s.key] = (b.counts[s.key] || 0) + 1;
    });
  });
  const points = Array.from(buckets.values()).map(b => {
    const p = { t: b.t };
    ['cfm', 'tempIn', 'tempEx', 'power'].forEach(k => {
      p[k] = b.counts[k] ? b.sums[k] / b.counts[k] : null;
    });
    return p;
  }).sort((a, b) => a.t - b.t);
  if (!points.length) {
    trends = [];
    currentMinuteBucket = null;
    if (hint) hint.textContent = 'No HA history found (live updates only)';
    drawAllCharts();
    return;
  }
  trends = points.slice(-CONFIG.trendsMaxPoints);
  currentMinuteBucket = Math.floor(trends[trends.length - 1].t / 60000);
  console.info(`ERV: loaded ${trends.length} trend points from Home Assistant history`);
  if (hint) hint.textContent = `~6h, 1-min averages, HA history (${trends.length} pts)`;
  drawAllCharts();
}

function recordTrendPoint() {
  const point = { t: Date.now(), cfm: num('total_cfm') ?? 0, tempIn: temperatureValue('temp_intake', num('temp_intake')), tempEx: temperatureValue('temp_exhaust', num('temp_exhaust')), power: num('power') };
  const minute = Math.floor(point.t / 60000);
  if (currentMinuteBucket === minute && trends.length) trends[trends.length - 1] = point;
  else {
    currentMinuteBucket = minute; trends.push(point);
    if (trends.length > CONFIG.trendsMaxPoints) trends = trends.slice(-CONFIG.trendsMaxPoints);
  }
}
function drawAllCharts() {
  const accent = getComputedStyle(THEME_ROOT).getPropertyValue('--supply').trim() || '#42a5f5';
  setText('temp-chart-title', `Temperatures (${temperatureUnit()})`);
  drawChart(ROOT.getElementById('chart-cfm'), [{ key: 'cfm', color: accent, label: 'Total CFM' }]);
  drawChart(ROOT.getElementById('chart-temps'), [{ key: 'tempIn', color: '#42a5f5', label: 'Intake' }, { key: 'tempEx', color: '#ffa726', label: 'Exhaust' }]);
  drawChart(ROOT.getElementById('chart-power'), [{ key: 'power', color: '#66bb6a', label: 'Power' }]);
}
function drawChart(canvas, series) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);
  const styles = getComputedStyle(THEME_ROOT);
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
  const el = ROOT.getElementById('filter-prediction'); if (!el) return;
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

window.addEventListener('beforeunload', () => {
  if (updateTimer) clearInterval(updateTimer);
  if (historyTimer) clearInterval(historyTimer);
  if (flow.rafId) cancelAnimationFrame(flow.rafId);
});
/* ==================== CARD ELEMENT (Shadow DOM: styles + markup encapsulated) ==================== */
class ERVDashboardCard extends HTMLElement {
  constructor() { super(); this._built = false; this._root = this.attachShadow({ mode: 'open' }); }

  static getConfigElement() { return document.createElement('erv-dashboard-card-editor'); }
  static getStubConfig() { return { theme: 'default', device: '' }; }

  setConfig(config) {
    const prevDevice = cardConfig.device;
    const prevEntities = JSON.stringify(cardConfig.entities || {});
    const prevFeatures = JSON.stringify(cardConfig.features || {});
    cardConfig = config || {};
    if (this._built) {
      applyCardTheme(cardConfig.theme || 'default');
      applyCardBackground();
      if (prevFeatures !== JSON.stringify(cardConfig.features || {})) applyFeatures();
      if (prevDevice !== cardConfig.device || prevEntities !== JSON.stringify(cardConfig.entities || {})) {
        resolveRoles().then(() => loadHistoryTrends()).then(() => updateDashboard()).catch(err => console.error(err));
      }
    }
  }

  set hass(value) {
    hass = value;
    if (!this._built) {
      this._built = true;
      this._build();
      initDashboard();
    } else if (Object.values(roles).some(r => !r) && Date.now() - lastDiscover > 4000) {
      // Retry discovery while roles are unresolved (HA may set hass before states arrive)
      resolveRoles().then(() => loadHistoryTrends()).then(() => updateDashboard()).catch(err => console.error(err));
    }
  }

  getCardSize() {
    const height = this.getBoundingClientRect().height;
    return Math.max(1, Math.ceil((height || 500) / 50));
  }

  getGridOptions() { return { columns: 'full', rows: 'auto' }; }
  getLayoutOptions() { return { grid_columns: 12, grid_rows: 'auto', grid_min_columns: 3 }; }

  _updateSectionLayout() {
    const width = this.getBoundingClientRect().width;
    if (!width || width === this._lastSectionWidth) return;
    this._lastSectionWidth = width;
    this.classList.toggle('section-compact', width <= 1024);
    this.classList.toggle('section-narrow', width <= 640);
  }

  disconnectedCallback() {
    if (this._resizeObserver) this._resizeObserver.disconnect();
  }

  _build() {
    ROOT = this._root;
    CARD_HOST = this;
    THEME_ROOT = this;
    this._root.innerHTML =
      '<style>' + DASHBOARD_CSS + '</style>' + DASHBOARD_HTML;
    this.style.display = 'block';
    this.style.width = '100%';
    this.style.minWidth = '0';
    this.style.maxWidth = '100%';
    this.style.boxSizing = 'border-box';
    applyCardBackground();
    this.style.color = 'var(--text)';
    this._updateSectionLayout();
    if (typeof ResizeObserver === 'function') {
      this._resizeObserver = new ResizeObserver(() => this._updateSectionLayout());
      this._resizeObserver.observe(this);
    }
  }
}

/* ==================== CARD SETTINGS EDITOR ==================== */
const FEATURE_DEFS = [
  ['exhaust_temp', 'Exhaust temperature'],
  ['temp_delta', 'Temperature delta'],
  ['heat_efficiency', 'Heat reclaim efficiency'],
  ['airflow', 'Airflow animation'],
  ['controls', 'Controls panel'],
  ['fan_reason', 'Fan Reason panel'],
  ['metrics', 'Live metrics panel'],
  ['trends', 'Trends panel'],
  ['filter', 'Filter information'],
  ['diagnostics', 'Diagnostics panel'],
  ['runtime', 'Runtime panel'],
  ['system', 'System panel'],
];

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

class ERVDashboardCardEditor extends HTMLElement {
  setConfig(config) { this._config = config || {}; this._render(); }
  set hass(value) { this._hass = value; this._loadDevices(); }

  _valueChanged(key, value) {
    const config = Object.assign({}, this._config, { [key]: value });
    this.dispatchEvent(new CustomEvent('config-changed', {
      detail: { config }, bubbles: true, composed: true,
    }));
  }

  _entityOptions(role, def, current) {
    const states = (this._hass && this._hass.states) || {};
    const ids = new Set();
    for (const [id, st] of Object.entries(states)) {
      if (def.domain && !id.startsWith(def.domain + '.')) continue;
      const raw = id + ' ' + ((st.attributes && st.attributes.friendly_name) || '');
      const hay = (raw + ' ' + raw.replace(/[_-]+/g, ' ')).toLowerCase();
      const attrs = st.attributes || {};
      if (ruleMatches(def, hay) || (def.deviceClass && attrs.device_class === def.deviceClass) || id.includes('erv')) ids.add(id);
    }
    if (current) ids.add(current);
    return Array.from(ids).sort().map(id =>
      `<option value="${escapeHtml(id)}"${id === current ? ' selected' : ''}>${escapeHtml(id)}</option>`).join('');
  }

  _entityChanged(select) {
    const role = select.dataset.ervRole;
    const entities = Object.assign({}, this._config.entities || {});
    if (select.value) entities[role] = select.value; else delete entities[role];
    const config = Object.assign({}, this._config, { entities });
    this.dispatchEvent(new CustomEvent('config-changed', {
      detail: { config }, bubbles: true, composed: true,
    }));
  }

  _featureChanged(cb) {
    const features = Object.assign({}, this._config.features || {});
    features[cb.dataset.ervFeature] = cb.checked;
    const config = Object.assign({}, this._config, { features });
    this.dispatchEvent(new CustomEvent('config-changed', {
      detail: { config }, bubbles: true, composed: true,
    }));
  }

  _render() {
    if (!this._config) return;
    const theme = this._config.theme || 'default';
    const transparent = this._config.transparent === true;
    const device = this._config.device || '';
    const themeOptions = Object.entries(THEMES).map(([key, t]) =>
      `<option value="${key}"${key === theme ? ' selected' : ''}>${escapeHtml(t.label)}</option>`).join('');
    const deviceOptions = ['<option value="">Auto (detect device)</option>'].concat(
      (this._devices || []).map(d =>
        `<option value="${escapeHtml(d.id)}"${d.id === device ? ' selected' : ''}>${escapeHtml(d.label)}</option>`)
    ).join('');
    const overrides = this._config.entities || {};
    const overrideCount = Object.keys(overrides).filter(k => overrides[k]).length;
    const entityRows = Object.entries(ROLE_RULES).map(([role, def]) => {
      const current = overrides[role] || '';
      const auto = roles[role] || '';
      const options = this._entityOptions(role, def, current);
      return `<div style="margin-bottom:8px;">
        <label style="display:block;font-size:0.85em;">${escapeHtml(role)}${auto ? ` <span style="opacity:0.6;">(auto: ${escapeHtml(auto)})</span>` : ''}</label>
        <select data-erv-role="${escapeHtml(role)}" style="width:100%;padding:4px;">
          <option value="">Auto</option>${options}</select></div>`;
    }).join('');
    const entitiesHtml = `<details id="erv-entities-details" style="margin-bottom:12px;"${this._detailsOpen ? ' open' : ''}>
      <summary style="cursor:pointer;font-weight:bold;">Entity overrides (${overrideCount})</summary>
      <div style="max-height:320px;overflow-y:auto;margin-top:8px;">${entityRows}</div>
    </details>`;
    const features = this._config.features || {};
    const featuresHtml = `<details id="erv-features-details" style="margin-bottom:12px;"${this._featuresOpen ? ' open' : ''}>
      <summary style="cursor:pointer;font-weight:bold;">Features</summary>
      <div style="margin-top:8px;">${FEATURE_DEFS.map(([key, label]) =>
        `<label style="display:flex;align-items:center;gap:6px;margin-bottom:6px;font-size:0.9em;">
          <input type="checkbox" data-erv-feature="${key}"${features[key] !== false ? ' checked' : ''}> ${escapeHtml(label)}
        </label>`).join('')}</div>
    </details>`;
    this.innerHTML = `
      <div style="padding:8px 0;">
        <div style="margin-bottom:12px;">
          <label style="display:block;font-weight:bold;margin-bottom:4px;">Theme</label>
          <select id="erv-theme-select" style="width:100%;padding:6px;">${themeOptions}</select>
        </div>
        <label style="display:flex;align-items:center;gap:6px;margin-bottom:12px;font-size:0.9em;">
          <input type="checkbox" data-erv-transparent${transparent ? ' checked' : ''}> Transparent card background
        </label>
        ${featuresHtml}
        <div style="margin-bottom:12px;">
          <label style="display:block;font-weight:bold;margin-bottom:4px;">ERV Device</label>
          <select id="erv-device-select" style="width:100%;padding:6px;">${deviceOptions}</select>
          <div style="font-size:0.85em;opacity:0.7;margin-top:4px;">
            Entities are matched automatically by name. Pick a device to restrict the card to a single unit.
          </div>
        </div>
        ${entitiesHtml}
      </div>`;
    this.querySelector('#erv-theme-select').addEventListener('change', e => this._valueChanged('theme', e.target.value));
    this.querySelector('[data-erv-transparent]').addEventListener('change', e => this._valueChanged('transparent', e.target.checked));
    this.querySelector('#erv-device-select').addEventListener('change', e => this._valueChanged('device', e.target.value));
    this.querySelectorAll('select[data-erv-role]').forEach(sel =>
      sel.addEventListener('change', e => this._entityChanged(e.target)));
    this.querySelectorAll('input[data-erv-feature]').forEach(cb =>
      cb.addEventListener('change', e => this._featureChanged(e.target)));
    const entitiesDetails = this.querySelector('#erv-entities-details');
    if (entitiesDetails) entitiesDetails.addEventListener('toggle', () => { this._detailsOpen = entitiesDetails.open; });
    const featuresDetails = this.querySelector('#erv-features-details');
    if (featuresDetails) featuresDetails.addEventListener('toggle', () => { this._featuresOpen = featuresDetails.open; });
  }

  async _loadDevices() {
    if (!this._hass || !this._hass.connection) return;
    try {
      const [devices, entities] = await Promise.all([
        this._hass.connection.sendMessage({ type: 'config/device_registry/list' }),
        this._hass.connection.sendMessage({ type: 'config/entity_registry/list' }),
      ]);
      const counts = {};
      for (const e of entities) {
        if (!e.device_id) continue;
        const domain = e.entity_id.split('.')[0];
        const raw = e.entity_id + ' ' + (e.original_name || '') + ' ' + (e.name || '');
        const hay = (raw + ' ' + raw.replace(/[_-]+/g, ' ')).toLowerCase();
        for (const def of Object.values(ROLE_RULES)) {
          if (def.domain && def.domain !== domain) continue;
          if (ruleMatches(def, hay)) { counts[e.device_id] = (counts[e.device_id] || 0) + 1; break; }
        }
      }
      this._devices = devices
        .filter(d => counts[d.id])
        .map(d => ({ id: d.id, label: d.name_by_user || d.name || d.model || d.id }));
      this._render();
    } catch (err) { console.error('ERV editor: could not list devices', err); }
  }
}

customElements.define('erv-dashboard-card-editor', ERVDashboardCardEditor);
customElements.define('erv-dashboard-card', ERVDashboardCard);
window.customCards = window.customCards || [];
window.customCards.push({
  type: 'erv-dashboard-card',
  name: 'ERV Dashboard Card',
  description: 'Graphical Broan ERV dashboard: animated airflow cutaway, live sensors, controls, and themes.',
  preview: true,
});
