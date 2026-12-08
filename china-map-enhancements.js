/* Accessibility, responsive refinements, and reliable geographic-data fallback for the existing China map. */
(() => {
  'use strict';

  const STYLE_ID = 'china-map-quality-styles';
  const ALIYUN_MAP = /https?:\/\/geo\.datav\.aliyun\.com\/areas_v3\/bound\/100000_full\.json(?:\?.*)?$/i;
  const MAP_MIRROR = 'https://raw.githubusercontent.com/xyanmi/MapData/main/provinces.cn.geojson';

  // Aliyun DataV may reject browser requests (403/CORS). Fall back to the public
  // raw GeoJSON mirror, preserving the app's existing map renderer and controls.
  const nativeFetch = window.fetch.bind(window);
  window.fetch = async (input, init) => {
    const requestUrl = typeof input === 'string' || input instanceof URL ? String(input) : input?.url || '';
    if (!ALIYUN_MAP.test(requestUrl)) return nativeFetch(input, init);
    try {
      const primary = await nativeFetch(input, init);
      if (primary.ok) return primary;
    } catch (error) {
      // Continue to the static mirror when the data provider blocks CORS or fails.
    }
    const fallback = await nativeFetch(MAP_MIRROR, { credentials: 'omit', mode: 'cors' });
    if (!fallback.ok) throw new Error(`Kartendaten konnten nicht geladen werden (HTTP ${fallback.status}).`);
    return fallback;
  };

  const addStyles = () => {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
      #china-detail .china-map-wrap {
        width: 100%; max-width: 100%; overflow-x: auto;
        overscroll-behavior-inline: contain; border-radius: 14px;
      }
      #china-detail .china-province-svg {
        display: block; width: 100%; height: auto;
        max-height: min(76vh, 820px); min-width: 520px;
        margin-inline: auto; touch-action: manipulation;
      }
      #china-detail .province-shape {
        cursor: pointer; vector-effect: non-scaling-stroke;
        transition: fill .12s ease, stroke-width .12s ease;
      }
      #china-detail .province-shape:focus-visible {
        outline: none; stroke: var(--text); stroke-width: 3px;
      }
      #china-detail .province-label {
        paint-order: stroke; stroke: var(--panel2); stroke-width: 3px;
        stroke-linejoin: round; pointer-events: none;
      }
      #china-detail .province-leader {
        stroke: var(--muted); stroke-width: 1.15px;
        vector-effect: non-scaling-stroke;
      }
      #china-detail #province-info:not(:empty) {
        margin-top: 16px; padding: 18px; border: 1px solid var(--line);
        border-radius: 16px; background: var(--panel); color: var(--text);
      }
      #china-detail .province-info-grid {
        display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px;
      }
      #china-detail .province-info-grid > * {
        min-width: 0; padding: 11px 12px; border: 1px solid var(--line);
        border-radius: 10px; background: var(--panel2); overflow-wrap: anywhere;
      }
      #china-detail .province-data-note {
        margin: 14px 0 0; color: var(--muted); font-size: .82rem; line-height: 1.5;
      }
      @media (max-width: 560px) {
        #china-detail .china-province-svg { max-height: none; }
        #china-detail .province-info-grid { grid-template-columns: 1fr; }
      }
    `;
    document.head.append(style);
  };

  const decorateMap = root => {
    const svg = root.querySelector('.china-province-svg');
    if (!svg || svg.dataset.a11yReady === 'true') return;
    addStyles();
    svg.dataset.a11yReady = 'true';
    svg.setAttribute('role', 'group');
    svg.setAttribute('aria-label', 'Interaktive Karte der chinesischen Provinzen und Verwaltungseinheiten');
    root.querySelectorAll('.province-shape').forEach(shape => {
      shape.setAttribute('tabindex', '0');
      shape.setAttribute('role', 'button');
      const name = shape.dataset.cn || shape.dataset.province || shape.getAttribute('aria-label') || shape.id;
      if (name) {
        shape.setAttribute('aria-label', `Provinz auswählen: ${name}`);
        if (!shape.querySelector('title')) {
          const title = document.createElementNS('http://www.w3.org/2000/svg', 'title');
          title.textContent = name;
          shape.prepend(title);
        }
      }
      shape.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          shape.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
        }
      });
    });
    root.querySelectorAll('.province-label').forEach(label => label.setAttribute('aria-hidden', 'true'));
  };

  const decorateInfo = root => {
    const info = root.querySelector('#province-info');
    if (!info || info.hidden || !info.textContent.trim() || info.querySelector('.province-data-note')) return;
    const note = document.createElement('p');
    note.className = 'province-data-note';
    note.textContent = 'Bevölkerungsangaben sind gerundete Näherungswerte aus den vorhandenen App-Daten; ein genauer Datenstand ist dort nicht angegeben.';
    info.append(note);
  };

  const update = () => {
    const root = document.getElementById('china-map');
    if (!root) return;
    decorateMap(root);
    decorateInfo(document.getElementById('china-detail') || root.parentElement || document);
  };

  const start = () => {
    update();
    new MutationObserver(update).observe(document.body, {
      childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'hidden']
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
