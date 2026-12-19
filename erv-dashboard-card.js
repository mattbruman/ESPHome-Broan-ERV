/*
 * ERV Dashboard Card for Home Assistant (HACS / Marketplace)
 *
 * Renders the ERV cutaway dashboard (animated airflow, live sensors,
 * controls, diagnostics, trends) inside Home Assistant.
 *
 * Install via HACS: this repository is downloaded to
 *   <config>/www/community/ESPHome-Broan-ERV/
 * and the card loads the dashboard from there. No manual file copying needed.
 *
 * Dashboard card usage:
 *   type: custom:erv-dashboard-card
 *   # optional:
 *   # url: /local/community/ESPHome-Broan-ERV/ha-dashboard/erv-dashboard.html
 *   # height: 640
 */
const DEFAULT_URL = '/local/community/ESPHome-Broan-ERV/ha-dashboard/erv-dashboard.html';
const DEFAULT_HEIGHT = 640;

class ERVDashboardCard extends HTMLElement {
  setConfig(config) {
    if (config.url && typeof config.url !== 'string') {
      throw new Error('url must be a string');
    }
    this._config = config || {};
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
  }

  connectedCallback() {
    this._render();
  }

  _render() {
    if (this._iframe || !this.isConnected) return;
    const config = this._config || {};
    const iframe = document.createElement('iframe');
    iframe.src = config.url || DEFAULT_URL;
    iframe.style.cssText =
      'width:100%;border:0;border-radius:12px;display:block;height:' +
      (config.height || DEFAULT_HEIGHT) + 'px;background:transparent;';
    iframe.loading = 'eager';
    this.appendChild(iframe);
    this._iframe = iframe;
  }

  getCardSize() {
    return 6;
  }

  getGridOptions() {
    return {
      columns: 12,
      rows: 6,
      min_columns: 4,
      min_rows: 4,
    };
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
