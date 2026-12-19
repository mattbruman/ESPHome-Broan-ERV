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
.container { max-width:1200px; margin:0 auto; width:100%; padding:10px; box-sizing:border-box; }
.dash-icon { width:1em; height:1em; fill:currentColor; display:inline-block; vertical-align:-0.125em; }

/* ==================== HEADER ==================== */
header { display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;
  padding:10px 14px; background:var(--bg-panel); border-radius:15px; }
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
.supply-arrow { fill:var(--supply); filter:drop-shadow(0 0 4px var(--supply)); }
.exhaust-arrow { fill:var(--exhaust); filter:drop-shadow(0 0 4px var(--exhaust)); }

/* --- On-image labels --- */
.sensor-label { position:absolute; display:flex; align-items:center; gap:10px; gap:clamp(4px,1.5cqw,10px); padding:10px 14px; padding:clamp(6px,2cqw,12px) clamp(8px,2.5cqw,16px);
  background:var(--bg-label); border-radius:12px; border:2px solid; box-shadow:0 4px 15px var(--shadow); backdrop-filter:blur(4px); }
.supply-label { top:10%; left:5%; border-color:var(--supply); }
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
.panel-section h2 { font-size:1.05em; margin-bottom:12px; display:flex; align-items:center; gap:8px; color:var(--accent); }
.hint { font-size:0.65em; font-weight:normal; opacity:0.5; margin-left:auto; }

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

.info-list { display:flex; flex-direction:column; gap:6px; }
.info-item { display:flex; justify-content:space-between; gap:8px; padding:6px 0; border-bottom:1px solid var(--border-soft); }
.info-item:last-child { border-bottom:none; }
.info-label { opacity:0.7; font-size:0.85em; }
.info-value { font-weight:600; color:var(--accent); text-align:right; font-size:0.85em; word-break:break-all; }

/* ==================== TRENDS ==================== */
.charts-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:10px; }
.chart-box { background:var(--input-bg); border-radius:10px; padding:10px; }
.chart-title { font-size:0.8em; margin-bottom:6px; opacity:0.8; text-align:center; }
.chart-box canvas { width:100%; height:auto; }

footer { text-align:center; padding:10px; opacity:0.7; font-size:0.8em; display:flex; flex-direction:column;
  align-items:center; gap:8px; }

#debug-panel { margin-top:12px; }
#debug-content p { font-size:0.85em; opacity:0.8; margin-bottom:8px; }

@media (max-width:1024px){
  .board { flex-direction:column; }
  .col-splitter { display:none; }
  .column, .column[data-column="left"] { flex:1 1 auto; width:100%; }
}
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
  </header>

  <div class="board" id="board">
    <div class="column" id="column-left" data-column="left">
<div class="block erv-visualization" data-block="image">
      <div class="image-container">
        <img src="data:image/webp;base64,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" alt="ERV Cutaway" class="erv-image">
        <svg class="airflow-overlay" viewBox="0 0 960 540" preserveAspectRatio="none">
          <defs>
            <path id="supplyCurve" d="M 0 165 C 320 165 640 316 960 316" fill="none"/>
            <path id="exhaustCurve" d="M 960 131 C 640 131 320 342 0 342" fill="none"/>
          </defs>
          <g class="airflow-path" id="supply-path">
            <path class="flow-arrow supply-arrow" d="M-18,-12 L18,0 L-18,12 L-8,0 Z"><animate attributeName="fill" values="#42a5f5;#ffa726" dur="4s" repeatCount="indefinite" begin="0s"/><animateMotion dur="4s" repeatCount="indefinite" rotate="auto" begin="0s"><mpath href="#supply"/></animateMotion></path>
            <path class="flow-arrow supply-arrow" d="M-18,-12 L18,0 L-18,12 L-8,0 Z"><animate attributeName="fill" values="#42a5f5;#ffa726" dur="4s" repeatCount="indefinite" begin="1s"/><animateMotion dur="4s" repeatCount="indefinite" rotate="auto" begin="1s"><mpath href="#supply"/></animateMotion></path>
            <path class="flow-arrow supply-arrow" d="M-18,-12 L18,0 L-18,12 L-8,0 Z"><animate attributeName="fill" values="#42a5f5;#ffa726" dur="4s" repeatCount="indefinite" begin="2s"/><animateMotion dur="4s" repeatCount="indefinite" rotate="auto" begin="2s"><mpath href="#supply"/></animateMotion></path>
            <path class="flow-arrow supply-arrow" d="M-18,-12 L18,0 L-18,12 L-8,0 Z"><animate attributeName="fill" values="#42a5f5;#ffa726" dur="4s" repeatCount="indefinite" begin="3s"/><animateMotion dur="4s" repeatCount="indefinite" rotate="auto" begin="3s"><mpath href="#supply"/></animateMotion></path>
          </g>
          <g class="airflow-path" id="exhaust-path">
            <path class="flow-arrow exhaust-arrow" d="M-18,-12 L18,0 L-18,12 L-8,0 Z"><animate attributeName="fill" values="#ffa726;#42a5f5" dur="4s" repeatCount="indefinite" begin="0s"/><animateMotion dur="4s" repeatCount="indefinite" rotate="auto" begin="0s"><mpath href="#exhaust"/></animateMotion></path>
            <path class="flow-arrow exhaust-arrow" d="M-18,-12 L18,0 L-18,12 L-8,0 Z"><animate attributeName="fill" values="#ffa726;#42a5f5" dur="4s" repeatCount="indefinite" begin="1s"/><animateMotion dur="4s" repeatCount="indefinite" rotate="auto" begin="1s"><mpath href="#exhaust"/></animateMotion></path>
            <path class="flow-arrow exhaust-arrow" d="M-18,-12 L18,0 L-18,12 L-8,0 Z"><animate attributeName="fill" values="#ffa726;#42a5f5" dur="4s" repeatCount="indefinite" begin="2s"/><animateMotion dur="4s" repeatCount="indefinite" rotate="auto" begin="2s"><mpath href="#exhaust"/></animateMotion></path>
            <path class="flow-arrow exhaust-arrow" d="M-18,-12 L18,0 L-18,12 L-8,0 Z"><animate attributeName="fill" values="#ffa726;#42a5f5" dur="4s" repeatCount="indefinite" begin="3s"/><animateMotion dur="4s" repeatCount="indefinite" rotate="auto" begin="3s"><mpath href="#exhaust"/></animateMotion></path>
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
        <div class="temp-label temp-intake"><svg class="dash-icon" viewBox="0 0 24 24"><path d="M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5V12H11V5A1 1 0 0 1 12 4Z"/></svg><span id="temp-intake">--°C</span></div>
        <div class="temp-label temp-exhaust"><svg class="dash-icon" viewBox="0 0 24 24"><path d="M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5H11A1 1 0 0 1 12 4Z"/></svg><span id="temp-exhaust">--°C</span></div>
        <div class="core-label"><svg class="dash-icon" viewBox="0 0 24 24"><path d="M8.5 4.5L5.4 9.5L8.5 14.7L5.2 20.5L3.4 19.6L6.1 14.7L3 9.5L6.7 3.6L8.5 4.5M14.7 4.4L11.6 9.5L14.7 14.5L11.4 20.3L9.6 19.4L12.3 14.5L9.2 9.5L12.9 3.5L14.7 4.4M21 4.4L17.9 9.5L21 14.5L17.7 20.3L15.9 19.4L18.6 14.5L15.5 9.5L19.2 3.5L21 4.4"/></svg><span>Δ <span id="temp-delta">--</span>°C</span></div>
        <div class="efficiency-badge"><svg class="dash-icon" viewBox="0 0 24 24"><path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z"/></svg><span>Heat Reclaim <span id="heat-efficiency">--</span>%</span></div>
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
<div class="block panel-section" data-block="filter" id="section-filter">
      <h2><svg class="dash-icon" viewBox="0 0 24 24"><path d="M19,18.31V20A2,2 0 0,1 17,22H7A2,2 0 0,1 5,20V16.3C4.54,16.12 3.95,16 3,16A1,1 0 0,1 2,15A1,1 0 0,1 3,14C3.82,14 4.47,14.08 5,14.21V12.3C4.54,12.12 3.95,12 3,12A1,1 0 0,1 2,11A1,1 0 0,1 3,10C3.82,10 4.47,10.08 5,10.21V8.3C4.54,8.12 3.95,8 3,8A1,1 0 0,1 2,7A1,1 0 0,1 3,6C3.82,6 4.47,6.08 5,6.21V4A2,2 0 0,1 7,2H17A2,2 0 0,1 19,4V6.16C20.78,6.47 21.54,7.13 21.71,7.29C22.1,7.68 22.1,8.32 21.71,8.71C21.32,9.1 20.8,9.09 20.29,8.71V8.71C20.29,8.71 19.25,8 17,8C15.74,8 14.91,8.41 13.95,8.9C12.91,9.41 11.74,10 10,10C9.64,10 9.31,10 9,9.96V7.95C9.3,8 9.63,8 10,8C11.26,8 12.09,7.59 13.05,7.11C14.09,6.59 15.27,6 17,6V4H7V20H17V18C18.5,18 18.97,18.29 19,18.31M17,10C15.27,10 14.09,10.59 13.05,11.11C12.09,11.59 11.26,12 10,12C9.63,12 9.3,12 9,11.95V13.96C9.31,14 9.64,14 10,14C11.74,14 12.91,13.41 13.95,12.9C14.91,12.42 15.74,12 17,12C19.25,12 20.29,12.71 20.29,12.71V12.71C20.8,13.1 21.32,13.1 21.71,12.71C22.1,12.32 22.1,11.69 21.71,11.29C21.5,11.08 20.25,10 17,10M17,14C15.27,14 14.09,14.59 13.05,15.11C12.09,15.59 11.26,16 10,16C9.63,16 9.3,16 9,15.95V17.96C9.31,18 9.64,18 10,18C11.74,18 12.91,17.41 13.95,16.9C14.91,16.42 15.74,16 17,16C19.25,16 20.29,16.71 20.29,16.71V16.71C20.8,17.1 21.32,17.1 21.71,16.71C22.1,16.32 22.1,15.69 21.71,15.29C21.5,15.08 20.25,14 17,14Z"/></svg> Filter</h2>
      <div class="filter-bar"><div class="filter-bar-fill" id="filter-bar-fill"></div></div>
      <div class="filter-info"><span id="filter-percentage">--</span>% remaining (<span id="filter-days">--</span> days) | <span id="filter-status">--</span></div>
      <div class="filter-prediction"><svg class="dash-icon" viewBox="0 0 24 24"><path d="M15,13H16.5V15.82L18.94,17.23L18.19,18.53L15,16.69V13M19,8H5V19H9.67C9.24,18.09 9,17.07 9,16A7,7 0 0,1 16,9C17.07,9 18.09,9.24 19,9.67V8M5,21C3.89,21 3,20.1 3,19V5C3,3.89 3.89,3 5,3H6V1H8V3H16V1H18V3H19A2,2 0 0,1 21,5V11.1C22.24,12.36 23,14.09 23,16A7,7 0 0,1 16,23C14.09,23 12.36,22.24 11.1,21H5M16,11.15A4.85,4.85 0 0,0 11.15,16C11.15,18.68 13.32,20.85 16,20.85A4.85,4.85 0 0,0 20.85,16C20.85,13.32 18.68,11.15 16,11.15Z"/></svg> Predicted replacement: <span id="filter-prediction">Collecting data...</span></div>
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
      <h2><svg class="dash-icon" viewBox="0 0 24 24"><path d="M3,14L3.5,14.07L8.07,9.5C7.89,8.85 8.06,8.11 8.59,7.59C9.37,6.8 10.63,6.8 11.41,7.59C11.94,8.11 12.11,8.85 11.93,9.5L14.5,12.07L15,12C15.18,12 15.35,12 15.5,12.07L19.07,8.5C19,8.35 19,8.18 19,8A2,2 0 0,1 21,6A2,2 0 0,1 23,8A2,2 0 0,1 21,10C20.82,10 20.65,10 20.5,9.93L16.93,13.5C17,13.65 17,13.82 17,14A2,2 0 0,1 15,16A2,2 0 0,1 13,14L13.07,13.5L10.5,10.93C10.18,11 9.82,11 9.5,10.93L4.93,15.5L5,16A2,2 0 0,1 3,18A2,2 0 0,1 1,16A2,2 0 0,1 3,14Z"/></svg> Trends <span class="hint">~6h, 1-min averages, stored in this browser</span></h2>
      <div class="charts-grid">
        <div class="chart-box"><div class="chart-title">Airflow (CFM)</div><canvas id="chart-cfm" width="340" height="140"></canvas></div>
        <div class="chart-box"><div class="chart-title">Temperatures (°C)</div><canvas id="chart-temps" width="340" height="140"></canvas></div>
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
    <span>House ERV Dashboard | Drag blocks by their handle, resize from the corner, stored in this browser</span>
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
  fan_speed: {domain:'number', all:['fan speed']},
  humidity_control: {domain:'switch', all:['humidity control']},
  humidity_setpoint: {domain:'number', all:['humidity setpoint']},
};
let roles = {};
let cardConfig = {};
let ROOT = document;
let CARD_HOST = null;
let THEME_ROOT = document.documentElement;
let regEntities = {}; let regDevices = {}; let preferredDevice = null;
let lastDiscover = 0;
let themeInited = false; let layoutInited = false; let controlsInited = false; let debugInited = false;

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

let trends = [], filterLog = [], currentMinuteBucket = null, updateTimer = null, hass = null;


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
  roles = next;
  const found = Object.values(next).filter(Boolean).length;
  const missing = Object.entries(next).filter(([, v]) => !v).map(([k]) => k);
  console.info(`ERV: auto-discovered ${found}/${Object.keys(ROLE_RULES).length} entities (device: ${preferredDevice || 'any'})`);
  if (missing.length) console.warn('ERV: unmatched roles:', missing.join(', '));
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
  step('theme', initTheme);
  step('layout', initLayout);
  step('controls', initControls);
  step('debug', initDebug);
  step('trends', loadTrends);
  step('filterLog', loadFilterLog);
  try { await resolveRoles(); } catch (e) { errors.push('discovery: ' + e.message); console.error(e); }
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
  ROOT.getElementById('filter-bar-fill').style.width = Math.min(100, Math.max(0, filterPct)) + '%';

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

function updateFlowSpeed() {
  const cfm = num('total_cfm') || num('supply_cfm') || num('exhaust_cfm') || 0;
  const dur = Math.max(0.6, Math.min(10, 800 / Math.max(cfm, 1))).toFixed(2) + 's';
  const styles = getComputedStyle(THEME_ROOT);
  const supply = styles.getPropertyValue('--supply').trim() || '#42a5f5';
  const exhaust = styles.getPropertyValue('--exhaust').trim() || '#ffa726';
  ROOT.querySelectorAll('#supply-path animateMotion, #exhaust-path animateMotion, #supply-path animate, #exhaust-path animate')
    .forEach(am => am.setAttribute('dur', dur));
  ROOT.querySelectorAll('#supply-path animate[attributeName="fill"]')
    .forEach(a => a.setAttribute('values', supply + ';' + exhaust));
  ROOT.querySelectorAll('#exhaust-path animate[attributeName="fill"]')
    .forEach(a => a.setAttribute('values', exhaust + ';' + supply));
}

function syncControls() {
  const mode = txt('fan_mode');
  const sel = ROOT.getElementById('fan-mode');
  if (mode && sel && document.activeElement !== sel) sel.value = mode;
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
function fmtTemp(v) { return (v === null || v === undefined || isNaN(v)) ? '--°C' : Number(v).toFixed(1) + '°C'; }
function toggleHumiditySetpoint(show) { ROOT.getElementById('humidity-setpoint-group').style.display = show ? 'block' : 'none'; }

/* ==================== CONTROLS (via Home Assistant services) ==================== */
function initControls() {
  if (controlsInited) return; controlsInited = true;
  ROOT.getElementById('fan-mode').addEventListener('change', e =>
    callService('select', 'select_option', { entity_id: roles.fan_mode || ENT.fan_mode, option: e.target.value }));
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
function callService(domain, service, data) {
  if (!hass) { notify('Not connected to Home Assistant', 'error'); return; }
  hass.callService(domain, service, data).then(() => notify('Command sent', 'success'))
    .catch(err => notify('Command failed: ' + err, 'error'));
}

/* ==================== THEME ==================== */
function initTheme() {
  if (themeInited) return; themeInited = true;
  applyTheme(safeGet(CONFIG.themeKey) || 'dark');
  ROOT.getElementById('theme-toggle').addEventListener('click', () => {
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
  if (debugInited) return; debugInited = true;
  ROOT.getElementById('debug-toggle').addEventListener('click', () => {
    const panel = ROOT.getElementById('debug-panel');
    const show = panel.style.display === 'none';
    panel.style.display = show ? 'block' : 'none';
    if (show) renderDebug();
  });
}
function renderDebug() {
  const rows = Object.keys(ROLE_RULES).map(role => {
    const id = roles[role];
    return `<div class="info-item"><span class="info-label">${role}</span>` +
      `<span class="info-value">${id || 'NOT FOUND'}</span></div>`;
  }).join('');
  ROOT.getElementById('debug-content').innerHTML =
    `<p>States available: ${hass ? Object.keys(hass.states).length : 0} | Device: ${preferredDevice || 'any'}` +
    ` | Tip: if a value shows -- even though its entity is listed, that entity is unavailable on the device.</p>` + rows;
}

/* ==================== BOARD LAYOUT (two columns, drag anywhere + resize) ==================== */
const BOARD_LAYOUT_KEY = 'erv_ha_board_layout';
const DEFAULT_LAYOUT = {
  left: ['image', 'controls', 'filter'],
  right: ['metrics', 'trends', 'diagnostics', 'runtime', 'system'],
  leftWidth: 60
};
let draggedBlock = null;

function initLayout() {
  if (layoutInited) return; layoutInited = true;
  const board = ROOT.getElementById('board');
  if (!board) return;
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
function initBlockResize(block) {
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
      persistBoardLayout();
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
  safeRemove(CONFIG.layoutSectionsKey); safeRemove(CONFIG.layoutMetricsKey);
  if (!CARD_HOST) { location.reload(); return; }
  const board = ROOT.getElementById('board');
  DEFAULT_LAYOUT.left.concat(DEFAULT_LAYOUT.right).forEach(name => {
    const block = board.querySelector(`[data-block="${name}"]`);
    const col = DEFAULT_LAYOUT.left.includes(name) ? 'left' : 'right';
    ROOT.getElementById('column-' + col).appendChild(block);
    block.style.width = '100%';
  });
  board.style.setProperty('--left-w', DEFAULT_LAYOUT.leftWidth + '%');
}

/* ==================== TRENDS ==================== */
const CONFIG = { updateInterval: 2000, trendsMaxPoints: 360,
  trendsKey: 'erv_ha_trends', filterLogKey: 'erv_ha_filter_log', themeKey: 'erv_ha_theme',
  layoutSectionsKey: 'erv_ha_layout_sections', layoutMetricsKey: 'erv_ha_layout_metrics' };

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
  const accent = getComputedStyle(THEME_ROOT).getPropertyValue('--supply').trim() || '#42a5f5';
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

window.addEventListener('beforeunload', () => { if (updateTimer) clearInterval(updateTimer); });

/* ==================== CARD ELEMENT (Shadow DOM: styles + markup encapsulated) ==================== */
class ERVDashboardCard extends HTMLElement {
  constructor() { super(); this._built = false; this._root = this.attachShadow({ mode: 'open' }); }

  static getConfigElement() { return document.createElement('erv-dashboard-card-editor'); }
  static getStubConfig() { return { theme: 'default', device: '' }; }

  setConfig(config) {
    const prevDevice = cardConfig.device;
    cardConfig = config || {};
    if (this._built) {
      applyCardTheme(cardConfig.theme || 'default');
      if (prevDevice !== cardConfig.device) {
        resolveRoles().then(() => updateDashboard()).catch(err => console.error(err));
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
      resolveRoles().then(() => updateDashboard()).catch(err => console.error(err));
    }
  }

  getCardSize() { return 10; }

  _build() {
    ROOT = this._root;
    CARD_HOST = this;
    THEME_ROOT = this;
    this._root.innerHTML =
      '<style>' + DASHBOARD_CSS + '</style>' + DASHBOARD_HTML;
    this.style.display = 'block';
    this.style.background = 'var(--bg-gradient)';
    this.style.color = 'var(--text)';
  }
}

/* ==================== CARD SETTINGS EDITOR ==================== */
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

  _render() {
    if (!this._config) return;
    const theme = this._config.theme || 'default';
    const device = this._config.device || '';
    const themeOptions = Object.entries(THEMES).map(([key, t]) =>
      `<option value="${key}"${key === theme ? ' selected' : ''}>${escapeHtml(t.label)}</option>`).join('');
    const deviceOptions = ['<option value="">Auto (detect device)</option>'].concat(
      (this._devices || []).map(d =>
        `<option value="${escapeHtml(d.id)}"${d.id === device ? ' selected' : ''}>${escapeHtml(d.label)}</option>`)
    ).join('');
    this.innerHTML = `
      <div style="padding:8px 0;">
        <div style="margin-bottom:12px;">
          <label style="display:block;font-weight:bold;margin-bottom:4px;">Theme</label>
          <select id="erv-theme-select" style="width:100%;padding:6px;">${themeOptions}</select>
        </div>
        <div style="margin-bottom:12px;">
          <label style="display:block;font-weight:bold;margin-bottom:4px;">ERV Device</label>
          <select id="erv-device-select" style="width:100%;padding:6px;">${deviceOptions}</select>
          <div style="font-size:0.85em;opacity:0.7;margin-top:4px;">
            Entities are matched automatically by name. Pick a device to restrict the card to a single unit.
          </div>
        </div>
      </div>`;
    this.querySelector('#erv-theme-select').addEventListener('change', e => this._valueChanged('theme', e.target.value));
    this.querySelector('#erv-device-select').addEventListener('change', e => this._valueChanged('device', e.target.value));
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
