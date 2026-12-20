/* ==========================================================================
   PLAN PAGE — routes and Japan planning
   Reads EUROPE_ROUTES / ASIA_ROUTES / JAPAN_PLACES / JAPAN_ITINERARIES
   from routes.js and rebuilds itself on every language switch.
   ========================================================================== */

const planRoot = document.documentElement;

function planLang() {
  return planRoot.getAttribute('data-lang') === 'ja' ? 'ja' : 'en';
}

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

const LEVELS = {
  easy:     { en: 'Easy',     ja: 'やさしい' },
  moderate: { en: 'Moderate', ja: 'ふつう' },
  harder:   { en: 'Harder',   ja: '難しめ' }
};

/* --- Routes --------------------------------------------------------------- */

/* ADHD-friendly cards (2026-10-24): one short line up front, everything else
   behind a "詳しく見る" button. The short line is the first sentence of the
   description; the rest of the description moves into the details. */
function splitShort(text) {
  const t = String(text || '');
  const m = t.match(/^(.+?[。！？!?]|.+?\.(?=\s|$))\s*(.*)$/);
  return m ? { head: m[1], rest: m[2] } : { head: t, rest: '' };
}

function moreWrap(L, inner) {
  return '<details class="more"><summary>' + (L === 'ja' ? '詳しく見る' : 'See the details') +
         '</summary>' + inner + '</details>';
}

/* Link to the full page for one place (place.html): her recommendations, photos and ways to book. */
function todoHtml(id, L) {
  return '<p class="todo"><a class="btn btn--ghost btn--sm" href="place.html?id=' + encodeURIComponent(id) + '">' +
    (L === 'ja' ? 'くわしく見る：おすすめ・写真・予約 →' : 'Full guide: my picks, photos, booking →') + '</a></p>';
}

function routeCard(r, L) {
  const c = r[L];
  const sp = splitShort(c.desc);
  const lvl = LEVELS[r.level][L];
  const daysWord = L === 'ja' ? '日' : 'days';
  const noteLabel = L === 'ja' ? '私からひとこと' : 'What I would tell you';

  const stops = r.stops.map(function (s, i) {
    return (i ? '<span class="route__arrow" aria-hidden="true">→</span>' : '') +
           '<span class="route__stop">' + esc(s) + '</span>';
  }).join('');

  const album = (typeof Gallery !== 'undefined')
    ? Gallery.albumFor('route', r.id) : undefined;

  const dos = (c.dos && c.dos.length)
    ? '<ul class="route__dos">' + c.dos.map(function (d) { return '<li>' + esc(d) + '</li>'; }).join('') + '</ul>'
    : '';

  return '<article class="route" data-level="' + esc(r.level) + '"' +
    (album ? ' data-album="' + album + '"' : '') + '>' +
    '<header class="route__head">' +
      '<span class="card__country">' + esc(c.country) + '</span>' +
      '<h3 class="route__name">' + esc(c.name) + '</h3>' +
    '</header>' +
    '<div class="route__path">' + stops + '</div>' +
    '<p class="route__desc">' + esc(sp.head) + '</p>' +
    '<div class="tags">' +
      '<span class="tag">' + esc(r.days) + ' ' + daysWord + '</span>' +
      '<span class="tag tag--moss">' + esc(lvl) + '</span>' +
      '<span class="tag">' + esc(r.season[L]) + '</span>' +
    '</div>' +
    moreWrap(L,
      (sp.rest ? '<p class="route__desc">' + esc(sp.rest) + '</p>' : '') +
      dos +
      '<div class="route__note">' +
        '<span class="route__note-label">' + noteLabel + '</span>' +
        '<p>' + esc(c.note) + '</p>' +
      '</div>') +
    todoHtml(r.id, L) +
    cardToolsHtml(r.id, r.stops) +
  '</article>';
}

function renderRoutes() {
  const L = planLang();
  const a = document.querySelector('#asia-routes');
  const w = document.querySelector('#western-europe-routes');
  const e = document.querySelector('#eastern-europe-routes');
  const EASTERN = ['balkans', 'turkiye'];
  const western = EUROPE_ROUTES.filter(function (r) { return EASTERN.indexOf(r.id) < 0; });
  const eastern = EUROPE_ROUTES.filter(function (r) { return EASTERN.indexOf(r.id) >= 0; });
  if (a) a.innerHTML = ASIA_ROUTES.map(function (r) { return routeCard(r, L); }).join('');
  if (w) w.innerHTML = western.map(function (r) { return routeCard(r, L); }).join('');
  if (e) e.innerHTML = eastern.map(function (r) { return routeCard(r, L); }).join('');

  if (typeof Gallery !== 'undefined') {
    if (a) Gallery.decorate(a);
    if (w) Gallery.decorate(w);
    if (e) Gallery.decorate(e);
  }
}

/* --- Japan ---------------------------------------------------------------- */

function renderJapan() {
  const L = planLang();
  const daysWord = L === 'ja' ? '日間' : 'days';

  const itins = document.querySelector('#japan-itineraries');
  if (itins) {
    itins.innerHTML = JAPAN_ITINERARIES.map(function (it) {
      const c = it[L];
      return '<article class="itin">' +
        '<span class="itin__days">' + esc(it.days) + ' <small>' + daysWord + '</small></span>' +
        '<h4 class="itin__name">' + esc(c.name) + '</h4>' +
        '<p class="itin__line">' + esc(c.line) + '</p>' +
        '<p class="itin__desc">' + esc(c.desc) + '</p>' +
        '<p class="itin__note">' + esc(c.note) + '</p>' +
        (it.map ? itinMapHtml(it.map, L) : '') +
        todoHtml(it.id, L) +
      '</article>';
    }).join('');
  }

  const places = document.querySelector('#japan-places');
  if (!places) return;

  const doLabel   = L === 'ja' ? 'ここへ' : 'Go here';
  const skipLabel = L === 'ja' ? '飛ばしていい' : 'Skip';
  const tierLabel = { first:  L === 'ja' ? '初めての日本' : 'First trip',
                      second: L === 'ja' ? '2回目以降' : 'Second trip' };

  places.innerHTML = JAPAN_PLACES.map(function (p) {
    const c = p[L];
    const sp = splitShort(c.desc);
    const dos = c.dos.map(function (d) { return '<li>' + esc(d) + '</li>'; }).join('');
    const album = (typeof Gallery !== 'undefined')
      ? Gallery.albumFor('japan', p.id) : undefined;
    return '<article class="jp-place" id="jp-' + p.id + '"' +
      (album ? ' data-album="' + album + '"' : '') + '>' +
      '<div class="jp-place__head">' +
        '<div>' +
          '<span class="card__country">' + esc(c.region) + '</span>' +
          '<h4 class="jp-place__name">' + esc(c.name) + '</h4>' +
        '</div>' +
        '<div class="tags">' +
          '<span class="tag">' + esc(p.days) + ' ' + (L === 'ja' ? '日' : 'days') + '</span>' +
          '<span class="tag tag--moss">' + tierLabel[p.tier] + '</span>' +
        '</div>' +
      '</div>' +
      '<p class="jp-place__desc">' + esc(sp.head) + '</p>' +
      '<p class="jp-place__season">' + esc(p.season[L]) + '</p>' +
      moreWrap(L,
        (sp.rest ? '<p class="jp-place__desc">' + esc(sp.rest) + '</p>' : '') +
        '<div class="jp-place__cols">' +
          '<div class="jp-do">' +
            '<span class="jp-label">' + doLabel + '</span>' +
            '<ul>' + dos + '</ul>' +
          '</div>' +
          (c.skip ? '<div class="jp-skip">' +
            '<span class="jp-label">' + skipLabel + '</span>' +
            '<p>' + esc(c.skip) + '</p>' +
          '</div>' : '') +
        '</div>') +
      (p.mapCity
        ? '<p class="jp-place__map"><a class="btn btn--ghost btn--sm" href="map.html?city=' +
          encodeURIComponent(p.mapCity) + '">' +
          (L === 'ja' ? c.name + 'の保存した場所を地図で見る →'
                      : 'See my saved places in ' + esc(c.name) + ' on the map →') +
          '</a></p>'
        : '') +
      todoHtml(p.id, L) +
      cardToolsHtml(p.id, p.mapCity ? [p.mapCity] : []) +
    '</article>';
  }).join('');

  if (typeof Gallery !== 'undefined') Gallery.decorate(places);
}

/* --- Saved places: search + country filter -------------------------------- */

let placeCountry = '';
let placeQuery = '';
let placeType = '';

function countryCounts() {
  const c = {};
  PLACES.forEach(function (p) { c[p.country] = (c[p.country] || 0) + 1; });
  return Object.entries(c).sort(function (a, b) { return b[1] - a[1]; });
}

function renderPlaceFilters() {
  const wrap = document.querySelector('#pl-filters');
  if (!wrap) return;
  const L = planLang();
  const all = L === 'ja' ? 'すべて' : 'All';
  let html = '<button type="button" class="pl-chip" data-c="" aria-pressed="' +
             (placeCountry === '') + '">' + all + ' (' + PLACES.length + ')</button>';
  countryCounts().forEach(function (row) {
    const label = L === 'ja' ? (COUNTRY_JA[row[0]] || row[0]) : row[0];
    html += '<button type="button" class="pl-chip" data-c="' + esc(row[0]) +
            '" aria-pressed="' + (placeCountry === row[0]) + '">' +
            esc(label) + ' (' + row[1] + ')</button>';
  });
  wrap.innerHTML = html;
}

/* Same equirectangular projection worldmap.js was generated with */
const PL_K = 1000 / 360, PL_LAT_MAX = 84;
const plProject = (lon, lat) => [(lon + 180) * PL_K, (PL_LAT_MAX - lat) * PL_K];

let plSelected = null;
let plView = null;          // current viewBox, null = whole world

function plFiltered() {
  const q = placeQuery.trim().toLowerCase();
  return PLACES.filter(function (p) {
    if (placeCountry && p.country !== placeCountry) return false;
    if (placeType && p.type !== placeType) return false;
    if (!q) return true;
    return (p.name + ' ' + p.cat + ' ' + p.country).toLowerCase().indexOf(q) > -1;
  });
}

/* Frame the visible pins, with padding, clamped to the map */
function plFit(list) {
  if (!list.length) return [0, 0, 1000, 394];
  let x1 = 1e9, y1 = 1e9, x2 = -1e9, y2 = -1e9;
  list.forEach(function (p) {
    const xy = plProject(p.lon, p.lat);
    if (xy[0] < x1) x1 = xy[0];
    if (xy[0] > x2) x2 = xy[0];
    if (xy[1] < y1) y1 = xy[1];
    if (xy[1] > y2) y2 = xy[1];
  });
  const wide = list.length <= ILLUS_MAX;
  const pad = Math.max(wide ? 40 : 12, Math.max(x2 - x1, y2 - y1) * (wide ? 1.5 : 0.35));
  x1 -= pad; y1 -= pad; x2 += pad; y2 += pad;
  // keep the 1000:394 aspect so the map is never distorted
  let w = x2 - x1, h = y2 - y1;
  const target = 1000 / 394;
  if (w / h < target) { const nw = h * target; x1 -= (nw - w) / 2; w = nw; }
  else { const nh = w / target; y1 -= (nh - h) / 2; h = nh; }
  return [x1, y1, w, h];
}

function renderPlaceMap() {
  const svg = document.querySelector('#pl-svg');
  if (!svg || typeof WORLD_COUNTRIES === 'undefined') return;
  const L = planLang();
  const list = plFiltered();

  const filtered = placeCountry || placeType || placeQuery.trim();
  plView = filtered ? plFit(list) : [0, 0, 1000, 394];
  svg.setAttribute('viewBox', plView.join(' '));

  // pins keep a steady on-screen size however far we are zoomed in
  const zoom = 1000 / plView[2];
  const r = Math.max(0.9, 3.4 / zoom);
  const sw = Math.max(0.15, 0.5 / zoom);

  const land = WORLD_COUNTRIES.map(function (c) {
    return '<path class="plm__land" d="' + c.d + '"/>';
  }).join('');

  if (list.length && list.length <= ILLUS_MAX) {
    svg.innerHTML = land + drawIllustrated(list, plView);
    const reset0 = document.querySelector('#pl-reset');
    if (reset0) reset0.hidden = !filtered;
    const c0 = document.querySelector('#pl-count');
    if (c0) c0.textContent = L === 'ja' ? list.length + ' 件'
      : list.length + (list.length === 1 ? ' place' : ' places');
    return;
  }

  const pins = list.map(function (p) {
    if (isNaN(p.lat)) return '';
    const xy = plProject(p.lon, p.lat);
    const on = plSelected === p.i;
    return '<circle class="plm__pin plm__pin--' + esc(p.type) + (on ? ' is-on' : '') + '"' +
      ' cx="' + xy[0].toFixed(2) + '" cy="' + xy[1].toFixed(2) + '"' +
      ' r="' + (on ? r * 1.8 : r).toFixed(2) + '" stroke-width="' + sw.toFixed(2) + '"' +
      ' data-i="' + p.i + '" tabindex="0" role="button"' +
      ' aria-label="' + esc(p.name) + '"><title>' + esc(p.name) + '</title></circle>';
  }).join('');

  svg.innerHTML = land + pins;

  const reset = document.querySelector('#pl-reset');
  if (reset) reset.hidden = !filtered;

  const count = document.querySelector('#pl-count');
  if (count) count.textContent = L === 'ja'
    ? list.length + ' 件'
    : list.length + (list.length === 1 ? ' place' : ' places');
}

/* ---- Illustrated mode --------------------------------------------------
   Once the map is filtered down to a readable number of places, the plain
   dots become labelled icon discs with a leader beam back to the real spot,
   in the manner of a hand-drawn city map. Discs are stacked in a column on
   whichever side of the map their point sits, so labels never collide.
   ------------------------------------------------------------------------ */

const ILLUS_MAX = 16;

function drawIllustrated(list, view) {
  const [vx, vy, vw, vh] = view;
  const R  = vw * 0.036;                 // disc radius
  const FS = vw * 0.019;                 // label size
  const cx = vx + vw / 2;

  const left  = [];
  const right = [];
  list.forEach(function (p) {
    const xy = plProject(p.lon, p.lat);
    (xy[0] < cx ? left : right).push({ p: p, x: xy[0], y: xy[1] });
  });

  function layout(items, side) {
    items.sort(function (a, b) { return a.y - b.y; });
    const colX = side === 'l' ? vx + vw * 0.13 : vx + vw * 0.87;
    const top  = vy + vh * 0.10;
    const span = vh * 0.80;
    const step = items.length > 1 ? span / (items.length - 1) : 0;
    items.forEach(function (it, i) {
      it.dx = colX;
      it.dy = items.length > 1 ? top + step * i : vy + vh / 2;
      it.side = side;
    });
    return items;
  }

  const placed = layout(left, 'l').concat(layout(right, 'r'));

  return placed.map(function (it) {
    const t = TYPES.filter(function (x) { return x.k === it.p.type; })[0] || TYPES[TYPES.length - 1];
    const icon = TYPE_ICONS[it.p.type] || TYPE_ICONS.other;
    const on = plSelected === it.p.i;

    // beam: a wedge from the true location out to the disc
    const ang = Math.atan2(it.dy - it.y, it.dx - it.x);
    const spread = 0.30;
    const b1x = it.dx - Math.cos(ang - spread) * R, b1y = it.dy - Math.sin(ang - spread) * R;
    const b2x = it.dx - Math.cos(ang + spread) * R, b2y = it.dy - Math.sin(ang + spread) * R;
    const beam = '<polygon class="plm__beam" points="' +
      it.x.toFixed(1) + ',' + it.y.toFixed(1) + ' ' +
      b1x.toFixed(1) + ',' + b1y.toFixed(1) + ' ' +
      b2x.toFixed(1) + ',' + b2y.toFixed(1) + '" fill="' + t.color + '"/>';

    // icon scaled from its 24×24 box into the disc
    const k = (R * 1.15) / 24;
    const ix = it.dx - 12 * k, iy = it.dy - 12 * k;

    const anchorTxt = it.side === 'l' ? 'start' : 'end';
    const tx = it.side === 'l' ? it.dx + R * 1.25 : it.dx - R * 1.25;

    const label = '<text class="plm__label" x="' + tx.toFixed(1) + '" y="' + (it.dy - FS * 0.1).toFixed(1) +
      '" text-anchor="' + anchorTxt + '" font-size="' + FS.toFixed(2) + '">' + esc(it.p.name).slice(0, 60) + '</text>' +
      (it.p.cat ? '<text class="plm__sub" x="' + tx.toFixed(1) + '" y="' + (it.dy + FS * 1.15).toFixed(1) +
        '" text-anchor="' + anchorTxt + '" font-size="' + (FS * 0.82).toFixed(2) + '">' + esc(it.p.cat) +
        (it.p.rating ? '  ·  ' + esc(it.p.rating) : '') + '</text>' : '');

    return '<g class="plm__mark' + (on ? ' is-on' : '') + '" data-i="' + it.p.i +
      '" tabindex="0" role="button" aria-label="' + esc(it.p.name) + '">' +
      '<title>' + esc(it.p.name) + '</title>' + beam +
      '<circle class="plm__dot" cx="' + it.x.toFixed(1) + '" cy="' + it.y.toFixed(1) +
        '" r="' + (vw * 0.005).toFixed(2) + '" fill="' + t.color + '"/>' +
      '<circle class="plm__disc" cx="' + it.dx.toFixed(1) + '" cy="' + it.dy.toFixed(1) +
        '" r="' + R.toFixed(1) + '" fill="' + t.color + '"/>' +
      '<path class="plm__icon" d="' + icon + '" transform="translate(' + ix.toFixed(1) + ' ' +
        iy.toFixed(1) + ') scale(' + k.toFixed(3) + ')"/>' +
      label + '</g>';
  }).join('');
}

function selectPlace(i) {
  plSelected = i;
  const p = PLACES.filter(function (x) { return x.i === i; })[0];
  const panel = document.querySelector('#pl-panel');
  const L = planLang();
  if (p && panel) {
    const country = L === 'ja' ? (COUNTRY_JA[p.country] || p.country) : p.country;
    panel.innerHTML =
      '<span class="label">' + esc(country) + '</span>' +
      '<h3 class="pl-panel__name">' + esc(p.name) + '</h3>' +
      (p.rating ? '<p class="pl-panel__rating">' + esc(p.rating) + ' ★</p>' : '') +
      (function () {
        const t = TYPES.filter(function (x) { return x.k === p.type; })[0];
        return t ? '<p class="pl-panel__type"><span class="pl-type__dot" style="background:' +
               t.color + '"></span>' + esc(t[L]) + '</p>' : '';
      })() +
      (p.cat ? '<p class="pl-panel__cat">' + esc(p.cat) + '</p>' : '') +
      '<p class="pl-panel__coord">' + p.lat.toFixed(3) + ', ' + p.lon.toFixed(3) + '</p>';
  }
  document.querySelectorAll('#pl-svg .plm__pin, #pl-svg .plm__mark').forEach(function (el) {
    el.classList.toggle('is-on', +el.getAttribute('data-i') === i);
  });
  document.querySelectorAll('.pl-item').forEach(function (el) {
    el.setAttribute('aria-pressed', String(+el.getAttribute('data-i') === i));
  });
}

/* Text list stays available for keyboard and screen-reader users.
   Each row selects the pin rather than leaving the page. */
function renderTypeFilters() {
  const wrap = document.querySelector('#pl-types');
  if (!wrap) return;
  const L = planLang();
  const inScope = PLACES.filter(function (p) {
    return !placeCountry || p.country === placeCountry;
  });
  const n = {};
  inScope.forEach(function (p) { n[p.type] = (n[p.type] || 0) + 1; });

  let html = '<button type="button" class="pl-type" data-t="" aria-pressed="' +
             (placeType === '') + '">' + (L === 'ja' ? 'すべて' : 'All types') +
             ' (' + inScope.length + ')</button>';
  TYPES.forEach(function (t) {
    if (!n[t.k]) return;
    html += '<button type="button" class="pl-type" data-t="' + t.k +
            '" aria-pressed="' + (placeType === t.k) + '">' +
            '<span class="pl-type__dot" style="background:' + t.color + '"></span>' +
            esc(t[L]) + ' (' + n[t.k] + ')</button>';
  });
  wrap.innerHTML = html;
}

function renderPlaces() {
  renderTypeFilters();
  renderPlaceMap();
  const grid = document.querySelector('#pl-grid');
  if (!grid) return;
  const L = planLang();
  const list = plFiltered();

  if (!list.length) {
    grid.innerHTML = '<p class="pl-empty">' +
      (L === 'ja' ? '該当する場所がありません' : 'Nothing matched. Try a different word.') + '</p>';
    return;
  }

  grid.innerHTML = list.map(function (p) {
    const country = L === 'ja' ? (COUNTRY_JA[p.country] || p.country) : p.country;
    const t = TYPES.filter(function (x) { return x.k === p.type; })[0];
    return '<button type="button" class="pl-item" data-i="' + p.i + '" aria-pressed="false">' +
      '<span class="pl-item__country">' +
        (t ? '<span class="pl-type__dot" style="background:' + t.color + '"></span>' : '') +
        esc(country) + '</span>' +
      '<span class="pl-item__name">' + esc(p.name) + '</span>' +
      '<span class="pl-item__meta">' +
        (p.rating ? '<span class="pl-item__rating">' + esc(p.rating) + '</span>' : '') +
        (p.cat ? '<span class="pl-item__cat">' + esc(p.cat) + '</span>' : '') +
      '</span>' +
    '</button>';
  }).join('');
}

function initPlaces() {
  const q = document.querySelector('#pl-q');
  const f = document.querySelector('#pl-filters');
  const svg = document.querySelector('#pl-svg');
  const grid = document.querySelector('#pl-grid');
  const reset = document.querySelector('#pl-reset');
  if (!q || !f) return;

  function pick(e) {
    const el = e.target.closest('[data-i]');
    if (el) selectPlace(+el.getAttribute('data-i'));
  }
  if (svg) {
    svg.addEventListener('click', pick);
    svg.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(e); }
    });
  }
  if (grid) grid.addEventListener('click', pick);

  const types = document.querySelector('#pl-types');
  if (types) types.addEventListener('click', function (e) {
    const btn = e.target.closest('.pl-type');
    if (!btn) return;
    placeType = btn.getAttribute('data-t');
    renderPlaces();
  });
  if (reset) reset.addEventListener('click', function () {
    placeCountry = ''; placeType = ''; placeQuery = ''; q.value = '';
    renderPlaceFilters(); renderPlaces();
  });

  let t;
  q.addEventListener('input', function () {
    clearTimeout(t);
    t = setTimeout(function () { placeQuery = q.value; renderPlaces(); }, 120);
  });

  f.addEventListener('click', function (e) {
    const btn = e.target.closest('.pl-chip');
    if (!btn) return;
    placeCountry = btn.getAttribute('data-c');
    placeType = '';
    renderPlaceFilters();
    renderPlaces();
  });
}

/* --- Language + nav ------------------------------------------------------- */

function setPlanLang(lang) {
  planRoot.setAttribute('data-lang', lang);
  planRoot.setAttribute('lang', lang === 'ja' ? 'ja' : 'en');
  try { localStorage.setItem('shiyou-lang', lang); } catch (e) { /* private mode */ }

  document.querySelectorAll('.lang__btn').forEach(function (b) {
    b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
  });

  renderRoutes();
  renderRegionMaps();
  renderJapan();
  renderCardTools();
  renderPlaceFilters();
  renderPlaces();
}

/* --- Route map on an itinerary card ------------------------------------------
   Japan's outline from worldmap.js, the stops as dots, and each leg as a line:
   solid for train, dashed for ferry, dotted for the night bus. */
function itinMapHtml(m, L) {
  if (typeof WORLD_COUNTRIES === 'undefined') return '';
  const b = m.box;
  const land = WORLD_COUNTRIES.filter(function (c) {
    return ['Japan', 'Russia', 'South Korea', 'North Korea'].indexOf(c.n) >= 0;
  }).map(function (c) {
    return '<path class="' + (c.n === 'Japan' ? 'itin-map__jp' : 'itin-map__land') + '" d="' + c.d + '"/>';
  }).join('');
  const legs = m.legs.map(function (g) {
    const d = g.pts.map(function (pt, i) {
      const xy = plProject(pt[0], pt[1]);
      return (i ? 'L' : 'M') + xy[0].toFixed(2) + ' ' + xy[1].toFixed(2);
    }).join(' ');
    return '<path class="itin-map__leg itin-map__leg--' + g.mode + '" d="' + d + '"/>';
  }).join('');
  const stops = m.stops.map(function (st) {
    const xy = plProject(st.lon, st.lat);
    let out = '<circle class="itin-map__stop" cx="' + xy[0].toFixed(2) + '" cy="' + xy[1].toFixed(2) + '" r="0.55"/>';
    if (st.en) {
      out += '<text x="' + (xy[0] + st.dx).toFixed(2) + '" y="' + (xy[1] + st.dy).toFixed(2) +
             '" text-anchor="' + st.anchor + '">' + esc(st[L]) + '</text>';
    }
    return out;
  }).join('');
  const key = L === 'ja'
    ? ['電車', 'フェリー', '夜行バス']
    : ['Train', 'Ferry', 'Night bus'];
  return '<figure class="itin-map">' +
    '<svg viewBox="' + b.join(' ') + '" preserveAspectRatio="xMidYMid meet" role="img" aria-label="' +
      (L === 'ja' ? 'ルートの地図' : 'Map of the route') + '">' +
      '<rect class="itin-map__sea" x="' + b[0] + '" y="' + b[1] + '" width="' + b[2] + '" height="' + b[3] + '"/>' +
      land + legs + stops +
    '</svg>' +
    '<figcaption class="itin-map__key">' +
      '<span><i class="itin-map__swatch itin-map__swatch--train"></i>' + key[0] + '</span>' +
      '<span><i class="itin-map__swatch itin-map__swatch--ferry"></i>' + key[1] + '</span>' +
      '<span><i class="itin-map__swatch itin-map__swatch--bus"></i>' + key[2] + '</span>' +
    '</figcaption>' +
  '</figure>';
}

/* --- Illustration maps per region (cropped from worldmap.js) --------------- */

/* box = viewBox [x, y, w, h]; visited = country name -> Japanese name;
   labelAt = [lon, lat] where each name sits (hand-placed so small countries don't pile up) */
const REGION_MAPS = [
  {
    id: 'sea-map', box: [762, 166, 98, 94],
    aria: { en: 'Map of Southeast Asia', ja: '東南アジアの地図' },
    visited: { 'Thailand': 'タイ', 'Vietnam': 'ベトナム', 'Laos': 'ラオス', 'Cambodia': 'カンボジア',
               'Indonesia': 'インドネシア', 'Philippines': 'フィリピン' },
    neighbours: ['Myanmar', 'Malaysia', 'China', 'India', 'Bangladesh', 'Brunei', 'Timor-Leste',
                 'Papua New Guinea', 'Taiwan', 'Australia', 'Japan'],
    labelAt: { 'Thailand': [100.2, 15.4], 'Laos': [102.4, 19.4], 'Vietnam': [109.8, 15.6],
               'Cambodia': [104.9, 12.0], 'Indonesia': [113, -1.2], 'Philippines': [122.2, 12.8] }
  },
  {
    id: 'west-europe-map', box: [466, 71, 96, 66],
    aria: { en: 'Map of Western Europe', ja: '西ヨーロッパの地図' },
    visited: { 'France': 'フランス', 'Italy': 'イタリア', 'Ireland': 'アイルランド', 'Switzerland': 'スイス' },
    neighbours: ['United Kingdom', 'Spain', 'Portugal', 'Germany', 'Belgium', 'Netherlands', 'Luxembourg',
                 'Austria', 'Slovenia', 'Croatia', 'Czechia', 'Poland', 'Denmark', 'Hungary', 'Slovakia',
                 'Bosnia and Herz.', 'Serbia', 'Algeria', 'Morocco', 'Tunisia', 'Albania', 'Montenegro'],
    labelAt: { 'France': [2.4, 46.6], 'Italy': [12.3, 43.2], 'Ireland': [-8.0, 53.2], 'Switzerland': [8.2, 47.1] }
  },
  {
    id: 'east-europe-map', box: [532, 80, 96, 60],
    aria: { en: 'Map of Eastern Europe', ja: '東ヨーロッパの地図' },
    visited: { 'Croatia': 'クロアチア', 'Serbia': 'セルビア', 'Bulgaria': 'ブルガリア', 'Turkey': 'トルコ' },
    display: { 'Turkey': 'Türkiye' },
    neighbours: ['Italy', 'Austria', 'Slovenia', 'Hungary', 'Romania', 'Bosnia and Herz.', 'Montenegro',
                 'Albania', 'Macedonia', 'Kosovo', 'Greece', 'Slovakia', 'Poland', 'Ukraine', 'Moldova',
                 'Georgia', 'Syria', 'Iraq', 'Cyprus', 'N. Cyprus', 'Armenia', 'Azerbaijan', 'Belarus',
                 'Czechia', 'Germany', 'Russia', 'Lithuania', 'Latvia', 'Tunisia', 'Libya'],
    labelAt: { 'Croatia': [15.6, 45.5], 'Serbia': [20.9, 44.0], 'Bulgaria': [25.4, 42.7], 'Turkey': [34.5, 39.2] }
  },
  {
    id: 'japan-map', box: [836, 103, 72, 66],
    aria: { en: 'Map of Japan', ja: '日本の地図' },
    visited: { 'Japan': '日本' },
    neighbours: ['China', 'South Korea', 'North Korea', 'Russia', 'Taiwan', 'Philippines'],
    labelAt: { 'Japan': [137.4, 36.0] }
  }
];

function renderRegionMaps() {
  if (typeof WORLD_COUNTRIES === 'undefined') return;
  const L = planLang();
  REGION_MAPS.forEach(function (m) {
    const svg = document.getElementById(m.id);
    if (!svg) return;
    svg.setAttribute('aria-label', m.aria[L]);

    let land = '', visited = '';
    WORLD_COUNTRIES.forEach(function (c) {
      if (m.visited[c.n]) visited += '<path class="sea-map__go" d="' + c.d + '"/>';
      else if (m.neighbours.indexOf(c.n) >= 0) land += '<path class="sea-map__land" d="' + c.d + '"/>';
    });
    svg.innerHTML = '<rect class="sea-map__sea" x="' + m.box[0] + '" y="' + m.box[1] +
                    '" width="' + m.box[2] + '" height="' + m.box[3] + '"/>' + land + visited +
                    '<g class="sea-map__labels"></g>';

    const labels = svg.querySelector('.sea-map__labels');
    Object.keys(m.visited).forEach(function (n) {
      const xy = plProject(m.labelAt[n][0], m.labelAt[n][1]);
      const t = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      t.setAttribute('x', xy[0]);
      t.setAttribute('y', xy[1]);
      t.setAttribute('text-anchor', 'middle');
      t.textContent = L === 'ja' ? m.visited[n] : ((m.display && m.display[n]) || n);
      labels.appendChild(t);
    });
  });
}

/* --- "Places to go" / "Where to stay" buttons under each card -------------- */

const CARD_OPEN = {};
const PLACES_SHOWN = 8;

/* Same place, different spellings between routes.js, mapdata.js and hostels.js */
const CITY_ALIAS = { 'göreme': 'cappadocia', 'ha giang city': 'ha giang', 'hakuba': 'nagano', 'shima': 'ise' };
function cityKey(s) {
  const k = String(s || '').trim().toLowerCase();
  return CITY_ALIAS[k] || k;
}

function cardToolsHtml(id, cities) {
  if (!cities || !cities.length) return '';
  return '<div class="card-tools" data-id="' + esc(id) + '" data-cities="' +
    esc(cities.join('|')) + '"></div>';
}

function cardPlaces(cities) {
  const set = cities.map(cityKey);
  return MAP_PLACES.filter(function (p) {
    return p.list === 'been' && (p.type === 'attraction' || p.type === 'nature') &&
           set.indexOf(cityKey(p.city)) >= 0;
  }).sort(function (a, b) { return (parseFloat(b.rating) || 0) - (parseFloat(a.rating) || 0); });
}

function cardStays(cities) {
  const set = cities.map(cityKey);
  return STAYS.filter(function (s) { return set.indexOf(cityKey(s.city)) >= 0; });
}

function cardPanel(which, cities, L) {
  const none = '<p class="rt__empty">' + (L === 'ja' ? 'まだ載せていません' : 'Nothing added here yet.') + '</p>';
  if (which === 'places') {
    const all = cardPlaces(cities);
    if (!all.length) return none;
    const items = all.slice(0, PLACES_SHOWN).map(function (p) {
      return '<li class="rt__item"><strong>' + esc(p.name) + '</strong>' +
        '<span>' + esc(p.city) + (p.rating ? ' · ★' + esc(p.rating) : '') + '</span></li>';
    }).join('');
    return '<ul class="rt__list">' + items + '</ul>' +
      '<p class="rt__more"><a href="map.html">' + (L === 'ja' ? '地図ですべて見る →' : 'See all on the map →') + '</a></p>';
  }
  const all = cardStays(cities);
  if (!all.length) return none;
  const items = all.map(function (s) {
    const kind = (STAY_KINDS[s.kind] || STAY_KINDS.other)[L];
    const name = s.url
      ? '<a href="' + esc(s.url) + '" target="_blank" rel="noopener"><strong>' + esc(s.name) + '</strong></a>'
      : '<strong>' + esc(s.name) + '</strong>';
    return '<li class="rt__item">' + name +
      '<span>' + esc(s.city) + ' · ' + esc(kind) + (s.rating ? ' · ★' + esc(s.rating) : '') + '</span></li>';
  }).join('');
  return '<ul class="rt__list">' + items + '</ul>' +
    '<p class="rt__more"><a href="stays.html">' + (L === 'ja' ? '宿の一覧をすべて見る →' : 'See all stays →') + '</a></p>';
}

function renderCardTools() {
  const L = planLang();
  document.querySelectorAll('.card-tools').forEach(function (box) {
    const id = box.getAttribute('data-id');
    const cities = box.getAttribute('data-cities').split('|');
    const open = CARD_OPEN[id] || '';
    box.parentNode.appendChild(box);
    box.innerHTML =
      '<div class="rt__bar">' +
        '<button type="button" class="tour-chip" data-k="places" aria-pressed="' + (open === 'places') + '">' +
          (L === 'ja' ? '行ける場所' : 'Places to go') + ' (' + cardPlaces(cities).length + ')</button>' +
        '<button type="button" class="tour-chip" data-k="stay" aria-pressed="' + (open === 'stay') + '">' +
          (L === 'ja' ? '泊まる宿' : 'Where to stay') + ' (' + cardStays(cities).length + ')</button>' +
      '</div>' +
      '<div class="rt__panel"' + (open ? '' : ' hidden') + '>' + (open ? cardPanel(open, cities, L) : '') + '</div>';
  });
}

document.addEventListener('click', function (e) {
  const b = e.target.closest('.card-tools .tour-chip');
  if (!b) return;
  const id = b.closest('.card-tools').getAttribute('data-id');
  const k = b.getAttribute('data-k');
  CARD_OPEN[id] = (CARD_OPEN[id] === k) ? '' : k;
  renderCardTools();
});

function initPlanNav() {
  const toggle = document.querySelector('.nav-toggle');
  const list = document.querySelector('.nav__list');
  if (!toggle || !list) return;
  toggle.addEventListener('click', function () {
    const open = list.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  list.addEventListener('click', function (e) {
    if (e.target.closest('a')) {
      list.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}

document.addEventListener('DOMContentLoaded', function () {
  let saved = 'en';
  try { saved = localStorage.getItem('shiyou-lang') || (navigator.language.toLowerCase().startsWith('ja') ? 'ja' : 'en'); } catch (e) { /* ignore */ }

  document.querySelectorAll('.lang__btn').forEach(function (b) {
    b.addEventListener('click', function () { setPlanLang(b.dataset.lang); });
  });

  initPlanNav();
  initPlaces();
  setPlanLang(saved);
  document.querySelector('#year').textContent = new Date().getFullYear();
});
