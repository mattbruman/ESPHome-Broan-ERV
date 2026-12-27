/* ==================== ERV Web UI Controller v2 ==================== */

const CONFIG = {
    jsonEndpoint: '/json',
    updateInterval: 2000,

    mqtt: {
        host: window.location.hostname,
        port: 9001,          // MQTT over WebSocket port (Mosquitto)
        path: '/mqtt',
        username: '',
        password: '',
        clientId: 'erv-web-ui-' + Math.random().toString(16).substr(2, 8),
    },

    topics: {
        fanMode: 'erv/control/fan_mode',
        fanSpeed: 'erv/control/fan_speed',
        humidityControl: 'erv/control/humidity_control',
        humiditySetpoint: 'erv/control/humidity_setpoint',
        filterReset: 'erv/control/filter_reset',
        boost: 'erv/control/boost',
        resetCounters: 'erv/control/reset_counters',
    },

    // Electricity price for cost display fallback (device computes its own)
    trendsMaxPoints: 360,    // ~6 hours at 1-minute intervals
    trendsKey: 'erv_trends_v2',
    filterLogKey: 'erv_filter_log_v2',
    themeKey: 'erv_theme',
    layoutSectionsKey: 'erv_layout_sections',
    layoutMetricsKey: 'erv_layout_metrics',
};

let mqttClient = null;
let mqttConnected = false;
let updateTimer = null;
let isConnected = false;
let lastData = {};

/* ==================== INITIALIZATION ==================== */

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initLayout();
    initializeControls();
    connectMQTT();
    loadTrends();
    loadFilterLog();
    startDataPolling();
});

/* ==================== THEME (feature 12) ==================== */

function initTheme() {
    const saved = localStorage.getItem(CONFIG.themeKey) || 'dark';
    applyTheme(saved);
    document.getElementById('theme-toggle').addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        localStorage.setItem(CONFIG.themeKey, next);
        drawAllCharts();
    });
}

function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const icon = document.getElementById('theme-icon');
    if (icon) icon.className = theme === 'dark' ? 'mdi mdi-white-balance-sunny' : 'mdi mdi-weather-night';
}

/* ==================== CUSTOMIZABLE DASHBOARD (feature 13) ==================== */

function initLayout() {
    makeSortable(document.getElementById('side-panel'), ':scope > .panel-section', CONFIG.layoutSectionsKey, 'y');
    makeSortable(document.getElementById('metrics-grid'), ':scope > .metric-card', CONFIG.layoutMetricsKey, 'x');

    document.getElementById('layout-reset').addEventListener('click', () => {
        localStorage.removeItem(CONFIG.layoutSectionsKey);
        localStorage.removeItem(CONFIG.layoutMetricsKey);
        showNotification('Layout reset. Reloading...', 'success');
        setTimeout(() => location.reload(), 800);
    });
}

function makeSortable(container, itemSelector, storageKey, axis) {
    if (!container) return;
    const items = () => Array.from(container.querySelectorAll(itemSelector));

    // Restore saved order
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (saved.length) {
        saved.forEach(id => {
            const el = document.getElementById(id);
            if (el && el.parentElement === container) container.appendChild(el);
        });
    }

    let dragged = null;

    items().forEach(item => {
        // Sections drag only from handle or non-interactive areas
        if (item.classList.contains('panel-section')) {
            item.addEventListener('mousedown', (e) => {
                item.draggable = !e.target.closest('input, select, button, label, textarea, a');
            });
        }

        item.addEventListener('dragstart', (e) => {
            dragged = item;
            item.classList.add('dragging');
            e.dataTransfer.effectAllowed = 'move';
        });

        item.addEventListener('dragend', () => {
            item.classList.remove('dragging');
            item.draggable = false;
            dragged = null;
            saveOrder();
        });
    });

    container.addEventListener('dragover', (e) => {
        e.preventDefault();
        if (!dragged) return;
        const after = getDragAfterElement(container, itemSelector, e.clientX, e.clientY, axis);
        if (after == null) {
            container.appendChild(dragged);
        } else if (after !== dragged) {
            container.insertBefore(dragged, after);
        }
    });

    function saveOrder() {
        const order = items().map(el => el.id).filter(Boolean);
        localStorage.setItem(storageKey, JSON.stringify(order));
    }
}

function getDragAfterElement(container, itemSelector, x, y, axis) {
    const els = Array.from(container.querySelectorAll(itemSelector))
        .filter(el => el !== document.querySelector('.dragging'));
    return els.reduce((closest, child) => {
        const box = child.getBoundingClientRect();
        const offset = axis === 'y' ? y - box.top : x - box.left;
        if (offset < 0 && offset > closest.offset) {
            return { offset, element: child };
        }
        return closest;
    }, { offset: Number.NEGATIVE_INFINITY, element: null }).element;
}

/* ==================== MQTT CONNECTION ==================== */

function connectMQTT() {
    if (typeof mqtt === 'undefined') {
        loadScript('https://cdn.jsdelivr.net/npm/mqtt@5.3.5/dist/mqtt.min.js', establishMQTTConnection);
    } else {
        establishMQTTConnection();
    }
}

function establishMQTTConnection() {
    const options = { clientId: CONFIG.mqtt.clientId, clean: true, reconnectPeriod: 5000, connectTimeout: 10000 };
    if (CONFIG.mqtt.username) {
        options.username = CONFIG.mqtt.username;
        options.password = CONFIG.mqtt.password;
    }
    const protocol = window.location.protocol === 'https:' ? 'wss' : 'ws';
    const brokerUrl = `${protocol}://${CONFIG.mqtt.host}:${CONFIG.mqtt.port}${CONFIG.mqtt.path}`;
    console.log('Connecting to MQTT broker:', brokerUrl);

    mqttClient = mqtt.connect(brokerUrl, options);
    mqttClient.on('connect', () => { mqttConnected = true; console.log('MQTT connected'); });
    mqttClient.on('error', (err) => { mqttConnected = false; console.error('MQTT error:', err); });
    mqttClient.on('close', () => { mqttConnected = false; });
}

function loadScript(src, callback) {
    const script = document.createElement('script');
    script.src = src;
    script.onload = callback;
    script.onerror = () => showNotification('Failed to load MQTT library. Controls unavailable.', 'error');
    document.head.appendChild(script);
}

/* ==================== DATA POLLING ==================== */

function startDataPolling() {
    fetchSensorData();
    updateTimer = setInterval(fetchSensorData, CONFIG.updateInterval);
}

async function fetchSensorData() {
    try {
        const response = await fetch(CONFIG.jsonEndpoint);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        lastData = data;
        updateUI(data);
        recordTrendPoint(data);
        recordFilterPoint(data);
        drawAllCharts();
        updateFilterPrediction();
        setConnectionStatus(true);
    } catch (error) {
        console.error('Failed to fetch sensor data:', error);
        setConnectionStatus(false);
    }
}

/* ---------- Robust value extraction (handles id/name/array formats) ---------- */

const FIELD_ALIASES = {
    supply_cfm: ['supply_cfm', 'Supply Fan CFM'],
    supply_rpm: ['supply_rpm', 'Supply Fan RPM'],
    exhaust_cfm: ['exhaust_cfm', 'Exhaust Fan CFM'],
    exhaust_rpm: ['exhaust_rpm', 'Exhaust Fan RPM'],
    temp_intake: ['temp_intake', 'Intake Temperature'],
    temp_exhaust: ['temp_exhaust', 'Exhaust Temperature'],
    temp_delta: ['temp_delta', 'Temperature Delta'],
    erv_power: ['erv_power', 'ERV Power Draw', 'power', 'Power Draw'],
    energy_total: ['energy_total', 'ERV Energy Total', 'energy_today', 'ERV Energy Today'],
    energy_cost: ['energy_cost', 'Energy Cost'],
    total_cfm: ['total_cfm', 'Total Airflow CFM'],
    wifi_signal: ['wifi_signal', 'WiFi Signal'],
    filter_percentage: ['filter_percentage', 'Filter Life Percentage'],
    filter_life: ['filter_life', 'Filter Life Remaining'],
    heat_efficiency: ['heat_efficiency', 'Heat Recovery Efficiency'],
    airflow_imbalance: ['airflow_imbalance_pct', 'Airflow Imbalance'],
    supply_eff: ['supply_cfm_per_rpm', 'Supply CFM per RPM'],
    exhaust_eff: ['exhaust_cfm_per_rpm', 'Exhaust CFM per RPM'],
    run_total: ['run_total_h', 'Run Time Total'],
    run_min: ['run_min_h', 'Run Time Min'],
    run_max: ['run_max_h', 'Run Time Max'],
    run_turbo: ['run_turbo_h', 'Run Time Turbo'],
    run_manual: ['run_manual_h', 'Run Time Manual'],
    run_auto: ['run_auto_h', 'Run Time Auto'],
    run_humidity: ['run_humidity_h', 'Run Time Humidity'],
    run_int: ['run_int_h', 'Run Time Intermittent'],
    run_off: ['run_off_h', 'Run Time Off'],
    erv_model: ['erv_model', 'ERV Model'],
    erv_firmware: ['erv_firmware', 'ERV Firmware'],
    active_mode: ['active_mode', 'ERV Active Mode'],
    fault_code: ['fault_code', 'ERV Fault Code'],
    warning_code: ['warning_code', 'ERV Warning Code'],
    fan_mode: ['fan_mode_select', 'Fan Mode'],
    fan_speed: ['fan_speed_number', 'Fan Speed'],
    humidity_control: ['humidity_control_switch', 'Humidity Control'],
    humidity_setpoint: ['humidity_setpoint', 'Humidity Setpoint'],
};

function getField(data, field) {
    const aliases = FIELD_ALIASES[field] || [field];
    const sources = [data, data.sensors, data.entities, data.states].filter(Boolean);
    for (const src of sources) {
        if (Array.isArray(src)) {
            for (const item of src) {
                const key = item.id || item.key || item.name || item.entity_id;
                if (aliases.includes(key)) {
                    const v = item.state ?? item.value ?? item.center?.value;
                    if (v !== undefined) return v;
                }
            }
        } else if (typeof src === 'object') {
            for (const alias of aliases) {
                if (alias in src) {
                    const v = src[alias];
                    if (v && typeof v === 'object' && 'state' in v) return v.state;
                    return v;
                }
            }
        }
    }
    return null;
}

function num(v) {
    const n = parseFloat(v);
    return isNaN(n) ? null : n;
}

/* ==================== UI UPDATES ==================== */

function updateUI(data) {
    const g = (f) => getField(data, f);
    const gn = (f) => num(g(f));

    updateText('supply-cfm', fmt(gn('supply_cfm'), 0));
    updateText('supply-rpm', fmt(gn('supply_rpm'), 0));
    updateText('exhaust-cfm', fmt(gn('exhaust_cfm'), 0));
    updateText('exhaust-rpm', fmt(gn('exhaust_rpm'), 0));
    updateText('temp-intake', fmtTemp(gn('temp_intake')));
    updateText('temp-exhaust', fmtTemp(gn('temp_exhaust')));
    updateText('temp-delta', fmt(gn('temp_delta'), 1));
    updateText('heat-efficiency', fmt(gn('heat_efficiency'), 0));

    updateText('power', fmt(gn('erv_power'), 1));
    updateText('energy-total', fmt(gn('energy_total'), 3));
    updateText('energy-cost', fmt(gn('energy_cost'), 2));
    updateText('total-cfm', fmt(gn('total_cfm'), 0));
    updateText('wifi-signal', fmt(gn('wifi_signal'), 0));

    // Filter
    const filterPct = gn('filter_percentage') || 0;
    updateText('filter-percentage', fmt(filterPct, 0));
    updateText('filter-days', fmt(gn('filter_life'), 0));
    updateFilterBar(filterPct);
    updateText('filter-status', filterStatus(filterPct));

    // Diagnostics
    const supplyCfm = gn('supply_cfm') || 0;
    const exhaustCfm = gn('exhaust_cfm') || 0;
    const supplyRpm = gn('supply_rpm') || 0;
    const exhaustRpm = gn('exhaust_rpm') || 0;
    const running = supplyRpm > 0 || exhaustRpm > 0;
    const imbalance = computeImbalance(supplyCfm, exhaustCfm);

    updateText('airflow-imbalance', fmt(imbalance, 1));
    updateText('balance-status', balanceStatus(imbalance, running, supplyCfm, exhaustCfm));
    updateText('fan-health', fanHealth(supplyCfm, supplyRpm, exhaustCfm, exhaustRpm, running));
    updateText('supply-eff', fmt(gn('supply_eff') ?? (supplyRpm > 1 ? supplyCfm / supplyRpm : null), 3));
    updateText('exhaust-eff', fmt(gn('exhaust_eff') ?? (exhaustRpm > 1 ? exhaustCfm / exhaustRpm : null), 3));
    updateText('fault-status', g('fault_code') || 'OK');
    updateText('warning-status', g('warning_code') || 'OK');
    updateText('diagnostic-status', diagnosticStatus(g, running, imbalance, supplyCfm, supplyRpm, exhaustCfm, exhaustRpm));

    // Runtime
    updateText('run-total', fmt(gn('run_total'), 2));
    updateText('run-min', fmt(gn('run_min'), 2));
    updateText('run-max', fmt(gn('run_max'), 2));
    updateText('run-turbo', fmt(gn('run_turbo'), 2));
    updateText('run-manual', fmt(gn('run_manual'), 2));
    updateText('run-auto', fmt(gn('run_auto'), 2));
    updateText('run-humidity', fmt(gn('run_humidity'), 2));
    updateText('run-int', fmt(gn('run_int'), 2));
    updateText('run-off', fmt(gn('run_off'), 2));

    // System info
    updateText('erv-model', g('erv_model') || '--');
    updateText('erv-firmware', g('erv_firmware') || '--');
    updateText('active-mode', g('active_mode') || '--');

    updateERVStatus(running);
    syncControls(g);
}

function computeImbalance(s, e) {
    const total = s + e;
    return total < 1 ? 0 : (s - e) / total * 100;
}

function filterStatus(pct) {
    if (pct <= 10) return 'Replace Now';
    if (pct <= 25) return 'Replace Soon';
    return 'Good';
}

function balanceStatus(imb, running, s, e) {
    if (!running) return 'Idle';
    if ((s + e) / 2 < 1) return 'No Airflow';
    const a = Math.abs(imb);
    if (a <= 5) return 'Ideal';
    if (a <= 10) return imb > 0 ? 'Acceptable (Supply Higher)' : 'Acceptable (Exhaust Higher)';
    if (a <= 15) return imb > 0 ? 'Warning Zone (Supply Higher)' : 'Warning Zone (Exhaust Higher)';
    return imb > 0 ? 'Action Needed (Supply Higher)' : 'Action Needed (Exhaust Higher)';
}

function fanHealth(sc, sr, ec, er, running) {
    if (!running) return 'Idle';
    const highLoad = sc >= 100 || ec >= 100;
    const supplyLow = (sr > 100 && sc < 5) || (highLoad && sc < 35);
    const exhaustLow = (er > 100 && ec < 5) || (highLoad && ec < 35);
    if (supplyLow || exhaustLow) return 'Low Airflow';
    if ((sr < 10 && sc > 10) || (er < 10 && ec > 10)) return 'Sensor Fault';
    return 'OK';
}

function diagnosticStatus(g, running, imb, sc, sr, ec, er) {
    const fault = g('fault_code');
    const warning = g('warning_code');
    if (fault && fault !== 'OK') return 'ERV Fault';
    if (warning && warning !== 'OK') return 'ERV Warning';
    const fh = fanHealth(sc, sr, ec, er, running);
    if (fh !== 'OK' && fh !== 'Idle') return 'Fan Issue';
    if (Math.abs(imb) > 10 && running) return 'Airflow Imbalance';
    return 'OK';
}

function updateText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
}

function fmt(value, decimals = 0) {
    if (value === null || value === undefined || isNaN(value)) return '--';
    return Number(value).toFixed(decimals);
}

function fmtTemp(value) {
    if (value === null || value === undefined || isNaN(value)) return '--°C';
    return `${Number(value).toFixed(1)}°C`;
}

function updateFilterBar(percentage) {
    const bar = document.getElementById('filter-bar-fill');
    if (bar) bar.style.width = `${Math.min(100, Math.max(0, percentage))}%`;
}

function updateERVStatus(isRunning) {
    const statusBadge = document.getElementById('status-badge');
    const statusText = document.getElementById('status-text');
    document.getElementById('supply-path').classList.toggle('active', isRunning);
    document.getElementById('exhaust-path').classList.toggle('active', isRunning);
    if (isRunning) {
        statusBadge.className = 'status-badge running';
        statusText.textContent = 'Running';
    } else {
        statusBadge.className = 'status-badge stopped';
        statusText.textContent = 'Standby';
    }
}

function setConnectionStatus(connected) {
    isConnected = connected;
    if (!connected) {
        const statusBadge = document.getElementById('status-badge');
        statusBadge.className = 'status-badge error';
        document.getElementById('status-text').textContent = 'Disconnected';
    }
}

function syncControls(g) {
    const fanMode = g('fan_mode');
    if (fanMode) {
        const select = document.getElementById('fan-mode');
        if (select && document.activeElement !== select) select.value = fanMode;
    }
    const fanSpeed = num(g('fan_speed'));
    if (fanSpeed !== null) {
        const slider = document.getElementById('fan-speed');
        if (slider && document.activeElement !== slider) {
            slider.value = fanSpeed;
            updateText('fan-speed-value', fmt(fanSpeed, 0));
        }
    }
    const humidityControl = g('humidity_control');
    if (humidityControl !== null && humidityControl !== undefined) {
        const checkbox = document.getElementById('humidity-control');
        const on = humidityControl === true || humidityControl === 1 || humidityControl === '1' || humidityControl === 'ON';
        if (checkbox && document.activeElement !== checkbox) {
            checkbox.checked = on;
            toggleHumiditySetpoint(on);
        }
    }
    const hs = num(g('humidity_setpoint'));
    if (hs !== null) {
        const slider = document.getElementById('humidity-setpoint');
        if (slider && document.activeElement !== slider) {
            slider.value = hs;
            updateText('humidity-setpoint-value', fmt(hs, 0));
        }
    }
}

/* ==================== CONTROLS ==================== */

function initializeControls() {
    document.getElementById('fan-mode').addEventListener('change', (e) => setFanMode(e.target.value));

    const fanSpeedSlider = document.getElementById('fan-speed');
    fanSpeedSlider.addEventListener('input', (e) => updateText('fan-speed-value', e.target.value));
    fanSpeedSlider.addEventListener('change', (e) => setFanSpeed(e.target.value));

    document.getElementById('humidity-control').addEventListener('change', (e) => {
        setHumidityControl(e.target.checked);
        toggleHumiditySetpoint(e.target.checked);
    });

    const humiditySlider = document.getElementById('humidity-setpoint');
    humiditySlider.addEventListener('input', (e) => updateText('humidity-setpoint-value', e.target.value));
    humiditySlider.addEventListener('change', (e) => setHumiditySetpoint(e.target.value));

    document.getElementById('filter-reset-btn').addEventListener('click', () => {
        if (confirm('Reset filter life to default (90 days)?')) resetFilter();
    });

    document.getElementById('boost-btn').addEventListener('click', () => {
        if (confirm('Activate boost mode for 30 minutes?')) activateBoost();
    });

    document.getElementById('reset-counters-btn').addEventListener('click', () => {
        if (confirm('Reset energy and runtime counters?')) resetCounters();
    });
}

function toggleHumiditySetpoint(show) {
    document.getElementById('humidity-setpoint-group').style.display = show ? 'block' : 'none';
}

/* ==================== MQTT COMMANDS ==================== */

function publishCommand(topic, payload) {
    if (!mqttConnected || !mqttClient) {
        showNotification('MQTT not connected. Check broker configuration.', 'error');
        return false;
    }
    mqttClient.publish(topic, String(payload), { qos: 1 }, (error) => {
        if (error) {
            showNotification('Command failed: ' + error.message, 'error');
        } else {
            showNotification('Command sent successfully', 'success');
        }
    });
    return true;
}

function setFanMode(mode) { publishCommand(CONFIG.topics.fanMode, mode); }
function setFanSpeed(speed) { publishCommand(CONFIG.topics.fanSpeed, speed); }
function setHumidityControl(enabled) { publishCommand(CONFIG.topics.humidityControl, enabled ? 1 : 0); }
function setHumiditySetpoint(value) { publishCommand(CONFIG.topics.humiditySetpoint, value); }
function resetFilter() { publishCommand(CONFIG.topics.filterReset, 1); }
function activateBoost() { publishCommand(CONFIG.topics.boost, 1); }
function resetCounters() { publishCommand(CONFIG.topics.resetCounters, 1); }

/* ==================== TRENDS (feature 1: local history graphs) ==================== */

let trends = [];
let currentMinuteBucket = null;

function loadTrends() {
    try {
        trends = JSON.parse(localStorage.getItem(CONFIG.trendsKey) || '[]');
    } catch { trends = []; }
}

function recordTrendPoint(data) {
    const g = (f) => num(getField(data, f));
    const point = {
        t: Date.now(),
        cfm: g('total_cfm') ?? ((g('supply_cfm') || 0) + (g('exhaust_cfm') || 0)),
        tempIn: g('temp_intake'),
        tempEx: g('temp_exhaust'),
        power: g('erv_power'),
    };
    const minute = Math.floor(point.t / 60000);
    if (currentMinuteBucket === minute && trends.length) {
        trends[trends.length - 1] = point;
    } else {
        currentMinuteBucket = minute;
        trends.push(point);
        if (trends.length > CONFIG.trendsMaxPoints) trends = trends.slice(-CONFIG.trendsMaxPoints);
        localStorage.setItem(CONFIG.trendsKey, JSON.stringify(trends));
    }
}

function drawAllCharts() {
    drawChart(document.getElementById('chart-cfm'), [
        { key: 'cfm', color: getComputedStyle(document.documentElement).getPropertyValue('--supply').trim() || '#42a5f5', label: 'Total CFM' },
    ]);
    drawChart(document.getElementById('chart-temps'), [
        { key: 'tempIn', color: '#42a5f5', label: 'Intake' },
        { key: 'tempEx', color: '#ffa726', label: 'Exhaust' },
    ]);
    drawChart(document.getElementById('chart-power'), [
        { key: 'power', color: '#66bb6a', label: 'Power' },
    ]);
}

function drawChart(canvas, series) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    const styles = getComputedStyle(document.documentElement);
    const textColor = styles.getPropertyValue('--text-dim').trim() || '#888';
    const gridColor = styles.getPropertyValue('--border-soft').trim() || 'rgba(128,128,128,0.2)';

    if (!trends.length) {
        ctx.fillStyle = textColor;
        ctx.font = '12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Collecting data...', W / 2, H / 2);
        return;
    }

    // Gather values
    const allValues = [];
    series.forEach(s => trends.forEach(p => {
        if (p[s.key] !== null && p[s.key] !== undefined && !isNaN(p[s.key])) allValues.push(p[s.key]);
    }));
    if (!allValues.length) return;

    let min = Math.min(...allValues);
    let max = Math.max(...allValues);
    if (min === max) { min -= 1; max += 1; }
    const pad = (max - min) * 0.1;
    min -= pad; max += pad;

    const padL = 34, padR = 8, padT = 8, padB = 18;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const t0 = trends[0].t, t1 = trends[trends.length - 1].t;
    const x = (t) => padL + (t1 === t0 ? 0 : (t - t0) / (t1 - t0)) * plotW;
    const y = (v) => padT + (1 - (v - min) / (max - min)) * plotH;

    // Grid lines + labels
    ctx.strokeStyle = gridColor;
    ctx.fillStyle = textColor;
    ctx.font = '9px sans-serif';
    ctx.textAlign = 'right';
    for (let i = 0; i <= 4; i++) {
        const v = min + (max - min) * i / 4;
        const yy = y(v);
        ctx.beginPath();
        ctx.moveTo(padL, yy);
        ctx.lineTo(W - padR, yy);
        ctx.stroke();
        ctx.fillText(v.toFixed(0), padL - 4, yy + 3);
    }

    // Time labels
    ctx.textAlign = 'center';
    ctx.fillText(new Date(t0).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), padL + 20, H - 4);
    ctx.fillText(new Date(t1).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), W - padR - 20, H - 4);

    // Draw series
    series.forEach(s => {
        ctx.strokeStyle = s.color;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        let started = false;
        trends.forEach(p => {
            const v = p[s.key];
            if (v === null || v === undefined || isNaN(v)) { started = false; return; }
            if (!started) { ctx.moveTo(x(p.t), y(v)); started = true; }
            else ctx.lineTo(x(p.t), y(v));
        });
        ctx.stroke();
    });

    // Legend
    ctx.textAlign = 'left';
    let lx = padL + 4;
    series.forEach(s => {
        ctx.fillStyle = s.color;
        ctx.fillRect(lx, padT + 2, 8, 8);
        ctx.fillStyle = textColor;
        ctx.fillText(s.label, lx + 11, padT + 9);
        lx += 11 + ctx.measureText(s.label).width + 12;
    });
}

/* ==================== FILTER PREDICTION (feature 9) ==================== */

let filterLog = [];

function loadFilterLog() {
    try {
        filterLog = JSON.parse(localStorage.getItem(CONFIG.filterLogKey) || '[]');
    } catch { filterLog = []; }
}

function recordFilterPoint(data) {
    const days = num(getField(data, 'filter_life'));
    if (days === null) return;
    const t = Date.now();
    const last = filterLog[filterLog.length - 1];
    if (last && Math.abs(last.days - days) < 0.01 && (t - last.t) < 3600000) return; // skip duplicates
    filterLog.push({ t, days });
    if (filterLog.length > 500) filterLog = filterLog.slice(-500);
    localStorage.setItem(CONFIG.filterLogKey, JSON.stringify(filterLog));
}

function updateFilterPrediction() {
    const el = document.getElementById('filter-prediction');
    if (!el) return;
    if (filterLog.length < 2) {
        el.textContent = 'Collecting data...';
        return;
    }
    const first = filterLog[0];
    const last = filterLog[filterLog.length - 1];
    const spanDays = (last.t - first.t) / 86400000;
    const consumed = first.days - last.days;
    if (spanDays < 0.5 || consumed <= 0) {
        el.textContent = 'Collecting data...';
        return;
    }
    const depletionPerDay = consumed / spanDays; // filter-days lost per calendar day
    if (depletionPerDay <= 0.01) {
        el.textContent = 'No depletion detected';
        return;
    }
    const remainingCalendarDays = last.days / depletionPerDay;
    const predicted = new Date(last.t + remainingCalendarDays * 86400000);
    el.textContent = predicted.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })
        + ` (~${Math.round(remainingCalendarDays)} days)`;
}

/* ==================== NOTIFICATIONS ==================== */

function showNotification(message, type = 'info') {
    console.log(`[${type}] ${message}`);
    const toast = document.createElement('div');
    const colors = { error: '#ef5350', success: '#66bb6a', info: '#42a5f5', warning: '#ffa726' };
    toast.style.cssText = `
        position: fixed; bottom: 20px; right: 20px; padding: 15px 20px;
        background: ${colors[type] || colors.info}; color: white; border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3); z-index: 1000;
        animation: slideIn 0.3s ease-out; max-width: 300px;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
    @keyframes slideOut { from { transform: translateX(0); opacity: 1; } to { transform: translateX(100%); opacity: 0; } }
`;
document.head.appendChild(style);

/* ==================== CLEANUP ==================== */

window.addEventListener('beforeunload', () => {
    if (updateTimer) clearInterval(updateTimer);
    if (mqttClient) mqttClient.end();
});
