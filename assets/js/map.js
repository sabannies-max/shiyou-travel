/* ==========================================================================
   THE MAP — map.html
   Drill down world → country → city, zoom freely, open any place in Google Maps.
   Reads MAP_PLACES (mapdata.js) and WORLD_COUNTRIES (worldmap.js).
   ========================================================================== */

const root = document.documentElement;
const K = 1000 / 360, LAT_MAX = 84;
const WORLD = [0, 0, 1000, 394];

const project = (lon, lat) => [(lon + 180) * K, (LAT_MAX - lat) * K];

const state = {
  country: '',
  city: '',
  type: '',
  list: '',
  q: '',
  sel: null,
  view: WORLD.slice()
};

const TYPES = [
  { k: 'food',       en: 'Food & drink', ja: '食べる・飲む', c: '#A03E57' },
  { k: 'attraction', en: 'Attractions',  ja: '観光',        c: '#5B4380' },
  { k: 'nature',     en: 'Nature',       ja: '自然',        c: '#2E6E6C' },
  { k: 'nightlife',  en: 'Nightlife',    ja: '夜遊び',      c: '#1E3A5F' },
  { k: 'shopping',   en: 'Shopping',     ja: '買い物',      c: '#7E560B' },
  { k: 'wellness',   en: 'Wellness',     ja: '癒し',        c: '#D8859A' },
  { k: 'stay',       en: 'Stay',         ja: '泊まる',      c: '#6FB7B5' },
  { k: 'practical',  en: 'Practical',    ja: '実用',        c: '#8393A8' },
  { k: 'other',      en: 'Unsorted',     ja: '未分類',      c: '#BBC4D0' }
];
const COLOR = {};
TYPES.forEach(function (t) { COLOR[t.k] = t.c; });

const COUNTRY_JA = {
  Japan: '日本', Thailand: 'タイ', USA: 'アメリカ', Italy: 'イタリア', France: 'フランス',
  'Türkiye': 'トルコ', Vietnam: 'ベトナム', Croatia: 'クロアチア', Serbia: 'セルビア',
  Laos: 'ラオス', Indonesia: 'インドネシア', Ireland: 'アイルランド', Switzerland: 'スイス',
  Bulgaria: 'ブルガリア', Cambodia: 'カンボジア', Germany: 'ドイツ', Australia: 'オーストラリア', Canada: 'カナダ', Philippines: 'フィリピン', Monaco: 'モナコ'
};

const lang = () => (root.getAttribute('data-lang') === 'ja' ? 'ja' : 'en');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
                          .replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* --- Selection ------------------------------------------------------------ */

function visible() {
  const q = state.q.trim().toLowerCase();
  return MAP_PLACES.filter(function (p) {
    if (state.country && p.country !== state.country) return false;
    if (state.city && p.city !== state.city) return false;
    if (state.type && p.type !== state.type) return false;
    if (state.list && p.list !== state.list) return false;
    if (!q) return true;
    return (p.name + ' ' + p.cat + ' ' + p.city + ' ' + p.country + ' ' + (COUNTRY_JA[p.country] || '') + ' ' + ((TYPES.find(t => t.k === p.type) || {}).ja || '')).toLowerCase().indexOf(q) > -1;
  });
}

/* --- Viewport ------------------------------------------------------------- */

/* The panel's shape changes with the viewport, so the viewBox has to match it
   or SVG letterboxes the drawing and leaves half the panel empty. */
function boxAspect() {
  const b = panelSize();
  return (b.width && b.height) ? b.width / b.height : 1000 / 394;
}

/* Whole world, framed to whatever shape the panel currently is */
function worldView() {
  const a = boxAspect();
  const h = 1000 / a;
  return [0, (394 - h) / 2, 1000, h];
}

function fitTo(list) {
  list = list.filter(p => Number.isFinite(p.lat) && Number.isFinite(p.lon));
  if (!list.length) return worldView();
  let x1 = 1e9, y1 = 1e9, x2 = -1e9, y2 = -1e9;
  list.forEach(function (p) {
    const xy = project(p.lon, p.lat);
    x1 = Math.min(x1, xy[0]); x2 = Math.max(x2, xy[0]);
    y1 = Math.min(y1, xy[1]); y2 = Math.max(y2, xy[1]);
  });
  const pad = Math.max(6, Math.max(x2 - x1, y2 - y1) * 0.3);
  x1 -= pad; y1 -= pad; x2 += pad; y2 += pad;
  let w = x2 - x1, h = y2 - y1;
  const aspect = boxAspect();
  if (w / h < aspect) { const nw = h * aspect; x1 -= (nw - w) / 2; w = nw; }
  else { const nh = w / aspect; y1 -= (nh - h) / 2; h = nh; }
  return [x1, y1, w, h];
}

function clampView(v) {
  const minW = 0.35;                    // hard zoom-in limit
  const maxW = 1000;                    // the whole world, no further
  let [x, y, w, h] = v;
  if (w < minW) { const k = minW / w; w *= k; h *= k; }
  if (w > maxW) { const k = maxW / w; w *= k; h *= k; }
  return [x, y, w, h];
}

/* Moving the map and rebuilding the map are two different jobs.
   Panning and zooming only change the viewBox — the paths and pins already
   sit in that coordinate space, so they never need re-creating mid-gesture.
   Redrawing them on every frame was what made this feel sticky. */

/* Changing an SVG viewBox forces the browser to re-rasterise every vector on
   screen. A CSS transform does not — it reuses the existing raster on the GPU.
   So during a gesture we only transform, and bake the result into the viewBox
   once the user stops. Same technique the big map libraries use. */

let viewRaf = 0;
let committed = null;      // the viewBox actually written to the DOM

function svgEl() { return document.querySelector('#msvg'); }

function applyView() {
  viewRaf = 0;
  const svg = svgEl();
  committed = state.view.slice();
  svg.style.transform = '';
  svg.style.willChange = '';
  svg.setAttribute('viewBox',
    committed[0].toFixed(2) + ' ' + committed[1].toFixed(2) + ' ' +
    committed[2].toFixed(2) + ' ' + committed[3].toFixed(2));
}

/* Where a user-space point lands on screen for a given viewBox.
   preserveAspectRatio defaults to "xMidYMid meet", so the drawing is scaled
   to fit and then centred — there is letterboxing whenever the viewBox and
   the element have different aspects. Ignoring that offset put the map in
   the right place horizontally and the wrong place vertically. */
/* NEVER measure the <svg> itself while a transform is on it:
   getBoundingClientRect() reports the *transformed* box, so feeding it back
   into the next frame compounds the error and the map judders. The parent
   panel is never transformed, and clientWidth/clientHeight are layout values
   that ignore transforms entirely. */
function panelSize() {
  const el = document.querySelector('.map-canvas');
  return el ? { width: el.clientWidth, height: el.clientHeight }
            : { width: 0, height: 0 };
}

function screenFit(view, box) {
  const s = Math.min(box.width / view[2], box.height / view[3]);
  return {
    s: s,
    ox: (box.width - view[2] * s) / 2 - view[0] * s,
    oy: (box.height - view[3] * s) / 2 - view[1] * s
  };
}

/* Map the committed viewBox onto the wanted one with a pure CSS transform */
function applyTransform() {
  viewRaf = 0;
  const svg = svgEl();
  if (!committed) { applyView(); return; }
  const box = panelSize();
  if (!box.width) { applyView(); return; }

  const A = screenFit(committed, box);     // what is on screen now
  const B = screenFit(state.view, box);    // what we want to see
  const k = B.s / A.s;
  const dx = B.ox - k * A.ox;
  const dy = B.oy - k * A.oy;

  svg.style.transformOrigin = '0 0';
  svg.style.transform = 'translate(' + dx.toFixed(2) + 'px,' + dy.toFixed(2) +
                        'px) scale(' + k.toFixed(4) + ')';
}

function scheduleView() {
  if (!viewRaf) viewRaf = requestAnimationFrame(applyView);
}

/* Cheap path, used while a finger or wheel is active */
let settleTimer = 0;
function scheduleTransform() {
  const svg = svgEl();
  if (svg.style.willChange !== 'transform') svg.style.willChange = 'transform';
  if (!viewRaf) viewRaf = requestAnimationFrame(applyTransform);
  clearTimeout(settleTimer);
  settleTimer = setTimeout(function () {
    applyView();          // re-render crisp at the new scale
    applyPinSize();
  }, 140);
}

/* One DOM write per animation frame, however fast the events arrive */
function scheduleView() {
  if (!viewRaf) viewRaf = requestAnimationFrame(applyView);
}

function setView(v) {
  state.view = clampView(v);
  scheduleView();
  schedulePinSize();
}

/* Gesture-time updates: transform only, no re-raster */
function nudgeView(v) {
  state.view = clampView(v);
  scheduleTransform();
}

const reduceMotion = window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Programmatic jumps (drill-down, fit, the +/- buttons) glide instead of
   snapping. Gesture-driven changes go straight through setView. */
let tweenRaf = 0;
let tweenTo = null;      // where an in-flight tween is headed

/* If the tab is hidden mid-tween, finish the move on the way back in and
   repaint — otherwise the map would still be showing a stale frame. */
document.addEventListener('visibilitychange', function () {
  if (document.hidden) return;
  if (glideTarget) { state.view = glideTarget; stopGlide(); applyPinSize(); }
  if (tweenTo) {
    if (tweenRaf) { cancelAnimationFrame(tweenRaf); tweenRaf = 0; }
    state.view = tweenTo; tweenTo = null;
    applyPinSize();
  }
  applyView();
});

/* Follow-the-target easing, for gestures. Each wheel tick (or a drag release)
   moves a *target*; the view eases toward it a little every frame, so a mouse
   wheel clicks into a glide instead of jumping, and ticks that arrive faster
   than the glide simply stack on the target. Uses the same cheap CSS-transform
   path as everything else, and re-rasters once it has settled. */
let glideRaf = 0, glideTarget = null, glideLast = 0;

function stopGlide() {
  if (glideRaf) { cancelAnimationFrame(glideRaf); glideRaf = 0; }
  glideTarget = null;
}

function glideStep(now) {
  const dt = Math.min(50, now - glideLast); glideLast = now;
  const a = 1 - Math.pow(1 - 0.2, dt / 16.7);        // same feel at 60 or 120 Hz
  const v = state.view, t = glideTarget;
  if (!t) { glideRaf = 0; return; }
  const next = [0, 1, 2, 3].map(i => v[i] + (t[i] - v[i]) * a);
  const eps = t[2] * 0.0008;
  const done = Math.abs(t[2] - next[2]) < eps && Math.abs(t[0] - next[0]) < eps &&
               Math.abs(t[1] - next[1]) < eps;
  state.view = done ? t.slice() : next;
  applyTransform();
  if (done) { glideRaf = 0; glideTarget = null; applyView(); applyPinSize(); }
  else glideRaf = requestAnimationFrame(glideStep);
}

function glideTo(to) {
  to = clampView(to);
  if (reduceMotion || document.hidden) { stopGlide(); setView(to); return; }
  glideTarget = to;
  if (!glideRaf) { glideLast = performance.now(); glideRaf = requestAnimationFrame(glideStep); }
}

function animateView(to, ms) {
  stopGlide();
  if (tweenRaf) { cancelAnimationFrame(tweenRaf); tweenRaf = 0; }
  to = clampView(to);
  /* rAF does not run in a hidden tab, so a tween started there would never
     finish and would strand the view halfway. Jump straight to the target
     whenever we cannot animate. */
  if (reduceMotion || document.hidden) { setView(to); return; }
  tweenTo = to;

  const from = state.view.slice();
  const dur = ms || 420;
  const t0 = performance.now();
  const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  (function step(now) {
    const t = Math.min(1, (now - t0) / dur);
    const k = ease(t);
    state.view = [
      from[0] + (to[0] - from[0]) * k,
      from[1] + (to[1] - from[1]) * k,
      from[2] + (to[2] - from[2]) * k,
      from[3] + (to[3] - from[3]) * k
    ];
    applyTransform();
    if (t < 1) tweenRaf = requestAnimationFrame(step);
    else { tweenRaf = 0; tweenTo = null; applyView(); applyPinSize(); }
  })(t0);
}

/* Pins should keep a steady on-screen size, but rewriting 350 radii every
   frame is wasteful. Do it once the gesture settles instead. */
let sizeTimer = 0;
function schedulePinSize() {
  clearTimeout(sizeTimer);
  sizeTimer = setTimeout(applyPinSize, 90);
}
function pinRadius() {
  return Math.max(0.45, 2.3 / (1000 / state.view[2]));
}

function applyPinSize() {
  const r = pinRadius();
  document.querySelectorAll('#msvg .m-pin').forEach(function (el) {
    el.setAttribute('r', (el.classList.contains('is-on') ? r * 2.2 : r).toFixed(2));
  });
}

function zoomBy(f) {
  const [x, y, w, h] = state.view;
  const cx = x + w / 2, cy = y + h / 2;
  animateView([cx - (w * f) / 2, cy - (h * f) / 2, w * f, h * f], 260);
}

/* --- Drawing -------------------------------------------------------------- */

/* The 176 country outlines are ~117KB of path data. Re-parsing and
   re-rasterising them is what made filtering and typing feel heavy, so the
   land is built once into its own <g> and never touched again. Only the pin
   layer is rebuilt when the selection changes. */

function ensureLayers() {
  const svg = document.querySelector('#msvg');
  if (svg.querySelector('#land')) return svg;
  svg.innerHTML =
    '<g id="land">' + WORLD_COUNTRIES.map(function (c) {
      return '<path class="m-land" data-c="' + esc(c.n) + '" d="' + c.d + '"/>';
    }).join('') + '</g><g id="pins"></g>';
  return svg;
}

/* Highlighting a country is a class flip, not a redraw */
function paintLand() {
  const want = state.country ? geoName(state.country) : null;
  document.querySelectorAll('#land .m-land').forEach(function (el) {
    el.classList.toggle('is-on', el.getAttribute('data-c') === want);
  });
}

function draw() {
  const svg = ensureLayers();
  paintLand();
  const list = visible();
  const r = pinRadius();

  document.querySelector('#pins').innerHTML = list.map(function (p) {
    if (!Number.isFinite(p.lat) || !Number.isFinite(p.lon)) return '';
    const xy = project(p.lon, p.lat);
    const on = state.sel === p.i;
    return '<circle class="m-pin' + (on ? ' is-on' : '') + '"' +
      ' cx="' + xy[0].toFixed(2) + '" cy="' + xy[1].toFixed(2) + '"' +
      ' r="' + (on ? r * 2.2 : r).toFixed(2) + '"' +
      ' fill="' + COLOR[p.type] + '"' +
      ' stroke="' + COLOR[p.type] + '" stroke-width="0.9" vector-effect="non-scaling-stroke"' +
      ' data-i="' + p.i + '" tabindex="0" role="button"' +
      ' aria-label="' + esc(p.name) + '"><title>' + esc(p.name) + '</title></circle>';
  }).join('');
}

/* Content changed: rebuild the pin layer *and* the sidebar. Never call this
   from a pan or zoom handler. */
function drawAll() {
  draw();
  const list = visible();
  renderCount(list);
  renderList(list);
}

/* Natural Earth spells two of our countries differently */
function geoName(c) {
  return c === 'USA' ? 'United States of America' : c === 'Türkiye' ? 'Turkey' : c;
}

/* --- Breadcrumb: world → country → city ----------------------------------- */

function renderCrumbs() {
  const el = document.querySelector('#crumbs');
  const L = lang();
  const scope = MAP_PLACES;

  let html = '<button type="button" class="crumb" data-level="world" aria-pressed="' +
             (!state.country) + '">' + (L === 'ja' ? '世界' : 'World') +
             ' (' + scope.length + ')</button>';

  if (!state.country) {
    const n = {};
    scope.forEach(function (p) { n[p.country] = (n[p.country] || 0) + 1; });
    html += '<div class="crumb-row">' + Object.entries(n).sort(function (a, b) { return b[1] - a[1]; })
      .map(function (row) {
        const label = L === 'ja' ? (COUNTRY_JA[row[0]] || row[0]) : row[0];
        return '<button type="button" class="crumb crumb--go" data-country="' + esc(row[0]) + '">' +
               esc(label) + ' <b>' + row[1] + '</b></button>';
      }).join('') + '</div>';
  } else {
    const label = L === 'ja' ? (COUNTRY_JA[state.country] || state.country) : state.country;
    html += '<span class="crumb-sep">›</span><button type="button" class="crumb" data-country="' +
            esc(state.country) + '" aria-pressed="' + (!state.city) + '">' + esc(label) + '</button>';

    const inC = scope.filter(function (p) { return p.country === state.country; });
    const n = {};
    inC.forEach(function (p) { if (p.city) n[p.city] = (n[p.city] || 0) + 1; });
    const cities = Object.entries(n).sort(function (a, b) { return b[1] - a[1]; });

    if (state.city) {
      html += '<span class="crumb-sep">›</span><button type="button" class="crumb" aria-pressed="true">' +
              esc(state.city) + '</button>';
    }
    if (cities.length) {
      html += '<div class="crumb-row">' + cities.map(function (row) {
        return '<button type="button" class="crumb crumb--go' +
               (state.city === row[0] ? ' is-on' : '') + '" data-city="' + esc(row[0]) + '">' +
               esc(row[0]) + ' <b>' + row[1] + '</b></button>';
      }).join('') + '</div>';
    }
  }
  el.innerHTML = html;
}

/* Cities that have a written guide over on plan.html. The map answers
   "where is it"; the guide answers "what would you actually do there", so
   the two are worth wiring together in both directions. */
const CITY_GUIDE = {
  Kyoto: 'kyoto', Osaka: 'osaka', Tokyo: 'tokyo', Nara: 'nara', Kobe: 'kobe', Ise: 'ise-shima',
  Hiroshima: 'hiroshima', Takayama: 'takayama', Okinawa: 'okinawa',
  Sapporo: 'hokkaido', Hakuba: 'nagano', Nagano: 'nagano', Shima: 'ise-shima', Kanazawa: 'kanazawa',
  Strasbourg: 'alsace', Colmar: 'alsace', Venice: 'dolomites', Istanbul: 'turkiye', Cappadocia: 'turkiye', Dublin: 'ireland', Nice: 'riviera', Cannes: 'riviera', Monaco: 'riviera',
  'Chiang Mai': 'north-thailand', 'Chiang Rai': 'north-thailand', Hanoi: 'vietnam-north', 'Ha Giang': 'vietnam-north', Sapa: 'vietnam-north', 'Hoi An': 'vietnam-central', 'Da Nang': 'vietnam-central', 'Luang Prabang': 'laos-slow', 'Vang Vieng': 'laos-slow', 'Koh Tao': 'thai-islands', Bali: 'bali-islands', 'Gili & Lombok': 'bali-islands', 'Siem Reap': 'cambodia', Chicago: 'chicago', Albisola: 'albisola', Malang: 'east-java', Zagreb: 'balkans', Belgrade: 'balkans', Sofia: 'balkans'
};

function renderGuideLink() {
  const el = document.querySelector('#guidelink');
  if (!el) return;
  const L = lang();
  const id = state.city && CITY_GUIDE[state.city];

  if (id) {
    el.innerHTML = '<a class="btn btn--primary btn--sm" href="place.html?id=' + encodeURIComponent(id) + '">' +
      (L === 'ja' ? '無料旅行ガイドを見る →'
                  : 'Read the free travel guide →') + '</a>';
  } else if (state.country === 'Japan') {
    el.innerHTML = '<a class="btn btn--ghost btn--sm" href="plan.html#japan">' +
      (L === 'ja' ? '日本で実際に行くべき場所 →' : 'Where to actually go in Japan →') + '</a>';
  } else {
    el.innerHTML = '<a class="btn btn--ghost btn--sm" href="guides.html">' +
      (L === 'ja' ? 'ルートと旅程を見る →' : 'See the routes &amp; itineraries →') + '</a>';
  }
}

/* --- Type filters + legend ------------------------------------------------ */

function renderTypes() {
  const el = document.querySelector('#mtypes');
  const L = lang();
  const scope = MAP_PLACES.filter(function (p) {
    if (state.country && p.country !== state.country) return false;
    if (state.city && p.city !== state.city) return false;
    return true;
  });
  const n = {};
  scope.forEach(function (p) { n[p.type] = (n[p.type] || 0) + 1; });

  let html = '<button type="button" class="m-type" data-t="" aria-pressed="' + (state.type === '') +
             '">' + (L === 'ja' ? 'すべて' : 'All') + ' (' + scope.length + ')</button>';
  TYPES.forEach(function (t) {
    if (!n[t.k]) return;
    html += '<button type="button" class="m-type" data-t="' + t.k + '" aria-pressed="' +
      (state.type === t.k) + '"><span class="m-dot" style="background:' + t.c + '"></span>' +
      esc(t[L]) + ' (' + n[t.k] + ')</button>';
  });
  el.innerHTML = html;

  document.querySelector('#legend').textContent =
    (L === 'ja' ? scope.length + ' 件を表示中' : scope.length + ' places shown');
}

/* --- Panel + list --------------------------------------------------------- */

function renderCount(list) {
  const L = lang(), n = list.length, been = list.filter(p => p.list === 'been').length, want = list.filter(p => p.list === 'want').length;
  document.querySelector('#mcount').textContent = L === 'ja' ? n + '件（訪問・おすすめ ' + been + '／行きたい ' + want + '）' : n + ' saved places (' + been + ' visited / recommended · ' + want + ' wishlist)';
  document.querySelector('#legend').textContent = L === 'ja' ? n + ' 件を表示中' : n + ' places shown';
}

function mapsUrl(p) {
  return 'https://www.google.com/maps/search/?api=1&query=' +
         encodeURIComponent(p.name + ' ' + (p.city || p.country));
}

function select(i) {
  const p = MAP_PLACES[i];
  if (!p || !visible().some(x => x.i === i)) return;
  state.sel = i;
  const L = lang();
  const t = TYPES.filter(function (x) { return x.k === p.type; })[0];
  const where = [p.city, L === 'ja' ? (COUNTRY_JA[p.country] || p.country) : p.country]
                .filter(Boolean).join(' · ');

  document.querySelector('#mpanel').innerHTML =
    '<span class="label">' + esc(where) + '</span>' +
    '<h2 class="m-panel-name">' + esc(p.name) + '</h2>' +
    '<p class="m-panel-meta">' +
      (t ? '<span class="m-dot" style="background:' + t.c + '"></span>' + esc(t[L]) : '') +
      (p.rating ? ' <span class="m-rating">' + esc(p.rating) + ' ★</span>' : '') +
    '</p>' +
    (p.cat ? '<p class="m-panel-cat">' + esc(p.cat) + '</p>' : '') + '<p class="m-panel-meta">' + (p.list === 'want' ? (L === 'ja' ? 'ウィッシュリスト（訪問済みとは限りません）' : 'Wishlist — not necessarily visited') : (L === 'ja' ? '訪問・おすすめリスト' : 'Visited / recommended list')) + '</p>' +
    '<a class="btn btn--primary btn--sm m-panel-link" href="' + mapsUrl(p) + '" target="_blank" rel="noopener">' +
      (L === 'ja' ? 'Google マップで開く' : 'Open in Google Maps') +
    '</a>';

  document.querySelectorAll('#msvg .m-pin').forEach(function (el) {
    el.classList.toggle('is-on', +el.getAttribute('data-i') === i);
  });
  document.querySelectorAll('.m-item').forEach(function (el) {
    el.setAttribute('aria-pressed', String(+el.getAttribute('data-i') === i));
  });
  applyPinSize();
}

function renderList(list) {
  const L = lang();
  document.querySelector('#mlist').innerHTML = list.map(function (p) {
    const t = TYPES.filter(function (x) { return x.k === p.type; })[0];
    return '<button type="button" class="m-item" data-i="' + p.i +
      '" aria-pressed="' + (state.sel === p.i) + '">' +
      '<span class="m-dot" style="background:' + (t ? t.c : '#999') + '"></span>' +
      '<span class="m-item-name">' + esc(p.name) + '</span>' +
      '<span class="m-item-sub">' + esc(p.city || p.country) + ' · ' + (p.list === 'want' ? (L === 'ja' ? '行きたい' : 'Wishlist') : (L === 'ja' ? '訪問・おすすめ' : 'Visited / recommended')) +
        (p.rating ? ' · ' + esc(p.rating) : '') + '</span>' +
    '</button>';
  }).join('') || '<p class="m-empty">' +
    (L === 'ja' ? '該当なし' : 'Nothing here — try another filter.') + '</p>';
}

/* --- Photo scrapbook ------------------------------------------------------
   Each slot loads its file if it exists; if not, the dashed placeholder stays
   and names the filename it is waiting for, so empty slots are self-explaining
   rather than broken-looking.
   -------------------------------------------------------------------------- */

function renderShots() {
  const grid = document.querySelector('#shots-grid');
  if (!grid || typeof SHOTS === 'undefined') return;
  const L = lang();
  const waiting = L === 'ja' ? '写真を入れる場所' : 'Drop a photo here';

  grid.innerHTML = SHOTS.map(function (s) {
    const src = 'assets/img/shots/' + s.file;
    return '<figure class="shot">' +
      '<span class="tape tape--tl" aria-hidden="true"></span>' +
      '<div class="shot__frame">' +
        '<img src="' + esc(src) + '" alt="" loading="lazy" ' +
             'onload="this.closest(\'.shot\').classList.add(\'has-photo\')">' +
        '<span class="shot__empty"><span>' + waiting + '</span>' +
        '<code>' + esc(s.file) + '</code></span>' +
      '</div>' +
    '</figure>';
  }).join('');
}

/* --- Wiring --------------------------------------------------------------- */

function refresh(refit) {
  const matches = visible();
  if (state.sel !== null && !matches.some(p => p.i === state.sel)) state.sel = null;
  if (state.sel === null) {
    document.querySelector('#mpanel').innerHTML = '<p class="m-empty">' + (lang() === 'ja' ? '地図または一覧から場所を選んでください。' : 'Select a place on the map or in the list.') + '</p>';
  }
  renderCrumbs();
  renderTypes();
  renderGuideLink();
  drawAll();
  if (refit) animateView(fitTo(visible()));
  else applyPinSize();
}

let resizeTimer = 0;

function initMap() {
  const svg = document.querySelector('#msvg');

  function pick(e) {
    const el = e.target.closest('[data-i]');
    if (el) select(+el.getAttribute('data-i'));
  }
  svg.addEventListener('click', pick);
  svg.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(e); }
  });
  document.querySelector('#mlist').addEventListener('click', pick);

  // wheel zoom, anchored on the cursor
  /* getBoundingClientRect forces layout, so cache it and refresh on resize
     rather than reading it on every wheel tick and pointermove. */
  /* anchor rect: read from the panel, which never carries a transform */
  let rect = document.querySelector('.map-canvas').getBoundingClientRect();
  const remeasure = function () {
    rect = document.querySelector('.map-canvas').getBoundingClientRect();
  };
  window.addEventListener('resize', function () {
    remeasure();
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () { setView(fitTo(visible())); }, 160);
  });
  window.addEventListener('scroll', remeasure, { passive: true });

  svg.addEventListener('wheel', function (e) {
    e.preventDefault();
    if (tweenRaf) { cancelAnimationFrame(tweenRaf); tweenRaf = 0; }
    const [x, y, w, h] = glideTarget || state.view;
    const px = x + ((e.clientX - rect.left) / rect.width) * w;
    const py = y + ((e.clientY - rect.top) / rect.height) * h;
    // gentler step, and scaled by the event's own delta so trackpads glide
    const mag = Math.min(Math.abs(e.deltaY) / 100, 3);
    const f = e.deltaY > 0 ? 1 + 0.12 * mag : 1 / (1 + 0.12 * mag);
    glideTo([px - (px - x) * f, py - (py - y) * f, w * f, h * f]);
  }, { passive: false });

  // drag to pan
  let drag = null;
  svg.addEventListener('pointerdown', function (e) {
    if (tweenRaf) { cancelAnimationFrame(tweenRaf); tweenRaf = 0; }
    stopGlide();
    remeasure();
    drag = { x: e.clientX, y: e.clientY, view: state.view.slice(), moved: false,
             t: performance.now(), sx: 0, sy: 0 };
    svg.setPointerCapture(e.pointerId);
    svg.classList.add('is-dragging');
  });
  svg.addEventListener('pointermove', function (e) {
    if (!drag) return;
    const dx = (e.clientX - drag.x) / rect.width * drag.view[2];
    const dy = (e.clientY - drag.y) / rect.height * drag.view[3];
    if (Math.abs(dx) + Math.abs(dy) > 0.5) drag.moved = true;
    const nv = [drag.view[0] - dx, drag.view[1] - dy, drag.view[2], drag.view[3]];
    /* speed in map units per ms, smoothed, so letting go can coast */
    const now = performance.now(), dt = Math.max(1, now - drag.t);
    drag.sx = 0.8 * drag.sx + 0.2 * ((nv[0] - state.view[0]) / dt);
    drag.sy = 0.8 * drag.sy + 0.2 * ((nv[1] - state.view[1]) / dt);
    drag.t = now;
    nudgeView(nv);
  });
  ['pointerup', 'pointercancel'].forEach(function (ev) {
    svg.addEventListener(ev, function () {
      const d = drag;
      drag = null;
      svg.classList.remove('is-dragging');
      if (ev === 'pointerup' && d && d.moved && performance.now() - d.t < 80 &&
          Math.abs(d.sx) + Math.abs(d.sy) > 0.02) {
        const coast = 220;        // ms of travel carried on after letting go
        const v = state.view;
        glideTo([v[0] + d.sx * coast, v[1] + d.sy * coast, v[2], v[3]]);
      } else {
        schedulePinSize();
      }
    });
  });

  document.querySelector('#zin').addEventListener('click', function () { zoomBy(0.7); });
  document.querySelector('#zout').addEventListener('click', function () { zoomBy(1.45); });
  document.querySelector('#zfit').addEventListener('click', function () { animateView(fitTo(visible())); });

  document.querySelector('#crumbs').addEventListener('click', function (e) {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.level === 'world') { state.country = ''; state.city = ''; state.type = ''; }
    else if (b.dataset.city) { state.city = state.city === b.dataset.city ? '' : b.dataset.city; }
    else if (b.dataset.country) { state.country = b.dataset.country; state.city = ''; }
    state.sel = null;
    refresh(true);
  });

  document.querySelector('#mtypes').addEventListener('click', function (e) {
    const b = e.target.closest('.m-type');
    if (!b) return;
    state.type = b.dataset.t;
    refresh(false);
  });

  const kind = document.querySelector('#map-list-kind');
  if (kind) kind.addEventListener('change', function () { state.list = kind.value; state.sel = null; refresh(true); });
  let t;
  document.querySelector('#mq').addEventListener('input', function (e) {
    clearTimeout(t);
    t = setTimeout(function () { state.q = e.target.value; refresh(!!state.q.trim()); }, 140);
  });
}

function setLang(l) {
  root.setAttribute('data-lang', l);
  root.setAttribute('lang', l === 'ja' ? 'ja' : 'en');
  const mq = document.querySelector('#mq'); if (mq) mq.placeholder = l === 'ja' ? 'ラーメン、ビーチ、祇園…' : 'ramen, beach, Gion…';
  const selectKind = document.querySelector('#map-list-kind'); if (selectKind) { selectKind.setAttribute('aria-label', l === 'ja' ? '保存リストの種類' : 'Saved list type'); Array.from(selectKind.options).forEach(o => { o.textContent = l === 'ja' ? o.dataset.ja : o.dataset.en; }); }
  try { localStorage.setItem('shiyou-lang', l); } catch (e) { /* private mode */ }
  document.querySelectorAll('.lang__btn').forEach(function (b) {
    b.setAttribute('aria-pressed', String(b.dataset.lang === l));
  });
  refresh(false);
  renderShots();
  if (state.sel !== null) select(state.sel);
}

document.addEventListener('DOMContentLoaded', function () {
  let saved = 'en';
  try { saved = localStorage.getItem('shiyou-lang') || 'en'; } catch (e) { /* ignore */ }

  document.querySelectorAll('.lang__btn').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.lang); });
  });

  const toggle = document.querySelector('.nav-toggle');
  const navList = document.querySelector('.nav__list');
  if (toggle && navList) toggle.addEventListener('click', function () {
    const open = navList.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
  });

  /* plan.html links back in with ?country= / ?city= */
  try {
    const q = new URLSearchParams(location.search);
    const c = q.get('country'), city = q.get('city');
    if (c && MAP_PLACES.some(function (p) { return p.country === c; })) state.country = c;
    if (city && MAP_PLACES.some(function (p) { return p.city === city; })) {
      state.city = city;
      if (!state.country) {
        const hit = MAP_PLACES.filter(function (p) { return p.city === city; })[0];
        if (hit) state.country = hit.country;
      }
    }
  } catch (e) { /* no URLSearchParams, no deep link */ }

  const stamp = document.querySelector('.stamp2__n'); if (stamp) stamp.textContent = MAP_PLACES.length;
  initMap();
  setLang(saved === 'ja' ? 'ja' : 'en');
  state.view = (state.country || state.city) ? fitTo(visible()) : worldView();
  applyView();
  applyPinSize();
  document.querySelector('#year').textContent = new Date().getFullYear();
});
