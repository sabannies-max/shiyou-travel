/* ==========================================================================
   WHERE TO STAY — map + list
   A deliberately small map: fourteen pins, not six hundred, so this does not
   need the drill-down engine in map.js. The viewBox is rewritten inside a
   requestAnimationFrame so a drag or a wheel spin coalesces to one repaint
   per frame rather than one per event — the lesson map.js was rebuilt for.
   ========================================================================== */

/* Same equirectangular projection as map.js, so a coordinate lands in the
   same spot on both pages. */
const SV = { w: 1000, h: 394, k: 1000 / 360 };
const project = (lat, lon) => ({ x: (lon + 180) * SV.k, y: (84 - lat) * SV.k });

let stayFilter = 'all';
let staySearch = { destination: '', kind: '', experience: '', keyword: '' };
const stayPlaceJa = {
  'Maihama':'舞浜',
  'Japan':'日本','USA':'アメリカ','Türkiye':'トルコ','Switzerland':'スイス',
  'Vietnam':'ベトナム','Indonesia':'インドネシア','Thailand':'タイ',
  'Istanbul':'イスタンブール','Osaka':'大阪','Chicago':'シカゴ','Geneva':'ジュネーブ',
  'Hakuba':'白馬','Shima':'志摩','Nagano':'長野','Tokyo':'東京','Kyoto':'京都',
  'Ha Giang City':'ハザン市','Ha Giang':'ハザン','Malang':'マラン',
  'Khao Sok':'カオソック','Bali':'バリ','Gili & Lombok':'ギリ諸島・ロンボク','Kurokawa':'黒川',
  'Italy':'イタリア','Croatia':'クロアチア','Genoa':'ジェノヴァ','Venice (Mestre)':'ヴェネツィア（メストレ）','Zagreb':'ザグレブ','Cappadocia (Uçhisar)':'カッパドキア（ウチヒサル）',
  'Chiang Rai':'チェンライ','Da Nang':'ダナン','Hoi An':'ホイアン','Siem Reap':'シェムリアップ','Cambodia':'カンボジア','Canggu':'チャングー','Nusa Penida':'ペニダ島','Koh Tao':'タオ島','Bangkok':'バンコク','Ireland':'アイルランド','Dublin':'ダブリン','France':'フランス','Paris':'パリ','Serbia':'セルビア','Belgrade':'ベオグラード','Bulgaria':'ブルガリア','Sofia':'ソフィア','Sapa':'サパ','Vientiane':'ビエンチャン','Laos':'ラオス','Nice':'ニース','Makati':'マカティ','Philippines':'フィリピン'
};
const stayNormalize = value => String(value || '').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
function matchesSearch(s) {
  const q = staySearch;
  if (q.destination && q.destination !== 'country:' + s.country && q.destination !== 'city:' + s.country + '|' + s.city) return false;
  if (q.kind && s.kind !== q.kind) return false;
  if (q.experience === 'unknown' ? s.stayed !== null : q.experience && s.stayed !== (q.experience === 'stayed')) return false;
  const hay = stayNormalize([s.name,s.city,s.country,stayPlaceJa[s.city],stayPlaceJa[s.country],STAY_KINDS[s.kind]?.en,STAY_KINDS[s.kind]?.ja].join(' '));
  return !q.keyword || stayNormalize(q.keyword).split(/\s+/).every(term => hay.includes(term));
}
let view = { x: 0, y: 0, w: SV.w, h: SV.h };
let raf = null;
let selected = -1;          // index into STAYS of the highlighted stay

const esc = s => String(s == null ? '' : s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;')
  .replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const lang = () => document.documentElement.getAttribute('data-lang') || 'en';

/* Only entries with real coordinates get a pin. Mama's Homestay has none on
   purpose — its location is unconfirmed — so it lives in the list alone. */
/* Only places she has actually stayed get a pin (2026-10-30): the places on her list stay in the list, off the map. */
const pinnable = s => s.stayed === true && Number.isFinite(s.lat) && Number.isFinite(s.lon);

/* Where each stay is, in the four regions she travels: Japan, USA, Southeast Asia, Europe. */
const REGIONS = [
  { key: 'jp',  en: 'Japan',          ja: '日本',       countries: ['Japan'] },
  { key: 'us',  en: 'USA',            ja: 'アメリカ',   countries: ['USA'] },
  { key: 'sea', en: 'Southeast Asia', ja: '東南アジア', countries: ['Vietnam', 'Thailand', 'Indonesia', 'Philippines', 'Cambodia', 'Laos', 'Malaysia', 'Singapore'] },
  { key: 'eu',  en: 'Europe',         ja: 'ヨーロッパ', countries: ['Switzerland', 'Türkiye', 'France', 'Italy', 'Ireland', 'Germany', 'Spain', 'UK', 'Netherlands', 'Austria', 'Croatia', 'Serbia', 'Bulgaria'] }
];
const regionOf = s => { const r = REGIONS.find(x => x.countries.indexOf(s.country) > -1); return r ? r.key : 'other'; };

const FILTERS = [
  { key: 'all',    en: 'All',          ja: 'すべて' },
  { key: 'jp',     en: 'Japan',          ja: '日本' },
  { key: 'us',     en: 'USA',            ja: 'アメリカ' },
  { key: 'sea',    en: 'Southeast Asia', ja: '東南アジア' },
  { key: 'eu',     en: 'Europe',         ja: 'ヨーロッパ' },
  { key: 'stayed', en: "I've stayed",  ja: '泊まった' },
  { key: 'want',   en: 'On my list',   ja: '泊まりたい' },
  { key: 'unknown', en: 'Stay unconfirmed', ja: '宿泊歴未確認' },
  { key: 'hostel', en: 'Hostels only', ja: 'ホステルのみ' }
];

function matchesKey(s, key) {
  if (key === 'all')    return true;
  if (key === 'stayed') return s.stayed === true;
  if (key === 'want')   return s.stayed === false;
  if (key === 'unknown') return s.stayed === null;
  if (key === 'hostel') return s.kind === 'hostel' || s.kind === 'guesthouse';
  if (key === 'jp' || key === 'us' || key === 'sea' || key === 'eu') return regionOf(s) === key;
  return true;
}

const visible = () => STAYS.filter(s => matchesSearch(s) && matchesKey(s, stayFilter));

/* --- Map ----------------------------------------------------------------- */

function svgEl() { return document.getElementById('stay-map'); }

function paintWorld() {
  const el = svgEl();
  el.setAttribute('viewBox', WORLD_VIEWBOX);
  el.innerHTML =
    '<path id="stay-land" class="stay-land" fill-rule="evenodd" d="' +
      WORLD_COUNTRIES.map(c => c.d).join('') +
    '"/><g id="stay-pins"></g>';
}

let pinsDirty = true;       // true when the pin set or the selection changed
const pinRadius = () => Math.max(1.6, 4.2 / Math.sqrt(SV.w / view.w));

/* While zooming only the radius changes, so touch the existing circles
   rather than rebuilding them every frame. */
function sizePins() {
  const r = pinRadius().toFixed(2);
  document.querySelectorAll('#stay-pins .stay-pin').forEach(c => c.setAttribute('r', r));
}

function drawPins() {
  const g = document.getElementById('stay-pins');
  if (!g) return;
  const r = pinRadius();

  g.innerHTML = visible().filter(pinnable).map(s => {
    const p = project(s.lat, s.lon);
    const colour = STAY_COLOURS[s.kind] || STAY_COLOURS.other;
    const idx = STAYS.indexOf(s);
    /* Places not yet stayed in read as outlines, stayed places as solid — the
       distinction survives at any zoom without a legend lookup. */
    /* The active class is baked in here, not applied afterwards: focusOn()
       triggers a redraw, so anything set on the old nodes would be lost. */
    return '<circle class="stay-pin' + (idx === selected ? ' is-active' : '') +
           '" data-i="' + idx + '" tabindex="0" role="button" ' +
           'aria-label="' + esc(s.name) + '" ' +
           'cx="' + p.x.toFixed(2) + '" cy="' + p.y.toFixed(2) + '" r="' + r.toFixed(2) + '" ' +
           'fill="' + (s.stayed ? colour : 'var(--paper)') + '" ' +
           'stroke="' + colour + '" stroke-width="1.4" vector-effect="non-scaling-stroke"/>';
  }).join('');
}

function applyView() {
  svgEl().setAttribute('viewBox',
    view.x.toFixed(2) + ' ' + view.y.toFixed(2) + ' ' +
    view.w.toFixed(2) + ' ' + view.h.toFixed(2));
  if (pinsDirty) { drawPins(); pinsDirty = false; } else sizePins();
}

/* Coalesce view updates to one repaint per frame.

   The guard below has a trap worth naming: requestAnimationFrame does not
   fire while the tab is hidden, so a frame requested just before the user
   switches away never arrives, `raf` stays set, and every later schedule()
   returns early — the map freezes permanently even after they come back.
   map.js hit exactly this in animateView(). So when the page is hidden we
   write straight through, and on becoming visible we clear the latch. */
function schedule() {
  if (document.hidden) { applyView(); return; }
  if (raf) return;
  raf = requestAnimationFrame(() => { raf = null; applyView(); });
}

document.addEventListener('visibilitychange', function () {
  if (document.hidden) return;
  if (raf) { cancelAnimationFrame(raf); raf = null; }
  applyView();
});

function clampBox(b) {
  b.w = Math.min(SV.w, Math.max(SV.w / 18, b.w));
  b.h = b.w * (SV.h / SV.w);
  b.x = Math.min(SV.w - b.w, Math.max(0, b.x));
  b.y = Math.min(SV.h - b.h, Math.max(0, b.y));
  return b;
}
const clamp = () => clampBox(view);

/* Every programmatic move (wheel, +/-, reset, picking a stay, drag release)
   sets `target`; the view then eases toward it, frame by frame, so nothing
   snaps. Repeated wheel ticks accumulate on the target, which is what makes a
   trackpad flick or a spin of the wheel feel continuous. */
let target = { x: view.x, y: view.y, w: view.w, h: view.h };
let glideRaf = 0, glideLast = 0;
const reduceMotion = window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function glideStep(now) {
  const dt = Math.min(50, now - glideLast); glideLast = now;
  const a = 1 - Math.pow(1 - 0.2, dt / 16.7);       // same feel at 60 or 120 Hz
  view.x += (target.x - view.x) * a;
  view.y += (target.y - view.y) * a;
  view.w += (target.w - view.w) * a;
  view.h = view.w * (SV.h / SV.w);
  const eps = target.w * 0.0008;
  if (Math.abs(target.w - view.w) < eps && Math.abs(target.x - view.x) < eps &&
      Math.abs(target.y - view.y) < eps) {
    view = { x: target.x, y: target.y, w: target.w, h: target.h };
    glideRaf = 0; applyView(); return;
  }
  applyView();
  glideRaf = requestAnimationFrame(glideStep);
}

function glide() {
  if (reduceMotion || document.hidden) {
    view = { x: target.x, y: target.y, w: target.w, h: target.h };
    applyView(); return;
  }
  if (!glideRaf) { glideLast = performance.now(); glideRaf = requestAnimationFrame(glideStep); }
}

/* A tab hidden mid-glide never gets its next frame: finish the move on return. */
document.addEventListener('visibilitychange', function () {
  if (document.hidden) return;
  if (glideRaf) { cancelAnimationFrame(glideRaf); glideRaf = 0; }
  view = { x: target.x, y: target.y, w: target.w, h: target.h };
  applyView();
});

function zoomBy(f, cx, cy) {
  const t = target;
  const px = cx == null ? t.x + t.w / 2 : cx;
  const py = cy == null ? t.y + t.h / 2 : cy;
  const nw = t.w / f;
  t.x = px - (px - t.x) * (nw / t.w);
  t.y = py - (py - t.y) * (nw / t.w);
  t.w = nw;
  clampBox(t);
  glide();
}

function resetView() {
  target = { x: 0, y: 0, w: SV.w, h: SV.h };
  glide();
}

/* Frame a single stay, used when its card is clicked. */
function focusOn(s) {
  if (!pinnable(s)) return;
  const p = project(s.lat, s.lon);
  const w = SV.w / 9, h = w * (SV.h / SV.w);
  target = clampBox({ x: p.x - w / 2, y: p.y - h / 2, w: w, h: h });
  glide();
}

/* --- List ---------------------------------------------------------------- */

function card(s) {
  const L = lang();
  const kind = (STAY_KINDS[s.kind] || STAY_KINDS.other)[L];
  const colour = STAY_COLOURS[s.kind] || STAY_COLOURS.other;
  const idx = STAYS.indexOf(s);

  const where = [s.city, s.country].filter(Boolean).join(', ');
  const maps = 'https://www.google.com/maps/search/?api=1&query=' +
               encodeURIComponent(s.name + ' ' + where);

  const badge = s.stayed === null
    ? '<span class="stay-badge stay-badge--want">' + (L === 'ja' ? '宿泊歴未確認' : 'Stay unconfirmed') + '</span>'
    : s.stayed
    ? '<span class="stay-badge stay-badge--been">' +
        (L === 'ja' ? '泊まった' : "I've stayed here") + '</span>'
    : '<span class="stay-badge stay-badge--want">' +
        (L === 'ja' ? '泊まりたい' : 'On my list') + '</span>';

  const note = (s[L] && s[L].note) ? '<p class="stay-note">' + esc(s[L].note) + '</p>' : '';

  const bits = [];
  if (s.rating) bits.push('<span class="stay-rating">' + esc(s.rating) + ' ★</span>');
  if (s.price)  bits.push('<span class="stay-price">' + esc(s.price) + '</span>');

  const links = ['<a href="' + maps + '" target="_blank" rel="noopener">' +
                 (L === 'ja' ? 'Google マップ' : 'Google Maps') + '</a>'];
  if (s.url) links.unshift('<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' +
                           (L === 'ja' ? '公式サイト' : 'Their site') + '</a>');
  if (s.trip) links.push('<a href="' + esc('https://www.trip.com/hotels/' + s.trip + TRIP_AFF) +
                         '" target="_blank" rel="sponsored noopener">' +
                         (L === 'ja' ? 'Trip.com で料金を見る' : 'Check prices on Trip.com') + '</a>');

  return '<article class="stay-card' + (s.check ? ' stay-card--check' : '') +
         '" data-i="' + idx + '" style="--kind:' + colour + '">' +
    '<div class="stay-card__top">' +
      '<span class="stay-kind">' + esc(kind) + '</span>' + badge +
    '</div>' +
    '<h3 class="stay-name">' + esc(s.name) + '</h3>' +
    '<p class="stay-where">' +
      esc(where || (L === 'ja' ? '場所は未確認' : 'Location unconfirmed')) +
    '</p>' +
    (bits.length ? '<p class="stay-bits">' + bits.join('') + '</p>' : '') +
    note +
    (!pinnable(s) ? '<p class="stay-note">' + (s.stayed === null ? (L === 'ja' ? '宿泊歴が未確認のため、サイト内地図には表示していません。' : 'Stay history unconfirmed; not mapped.') : s.stayed ? (L === 'ja' ? '地図の位置は確認中です。施設名をご確認ください。' : 'Map location not yet confirmed; verify the property name.') : (L === 'ja' ? '未宿泊のためサイト内地図のピン対象外です。' : 'Not stayed yet; excluded from this map.')) + '</p>' : '') +
    '<p class="stay-links">' + links.join('') + '</p>' +
  '</article>';
}

function renderList() {
  const L = lang();
  const list = visible();
  document.getElementById('stay-list').innerHTML =
    list.length ? REGIONS.concat([{ key: 'other', en: 'Elsewhere', ja: 'そのほか' }]).map(function (r) {
                    const g = list.filter(s => regionOf(s) === r.key);
                    return g.length ? '<h3 class="stay-region">' + r[L] + '</h3>' + g.map(card).join('') : '';
                  }).join('')
                : '<p class="stay-empty">' +
                  (L === 'ja' ? '該当する宿がありません。'
                              : 'Nothing matches that filter yet.') + '</p>';

  const n = list.length, pins = list.filter(pinnable).length, stayed = list.filter(s => s.stayed === true).length, want = list.filter(s => s.stayed === false).length, unknown = list.filter(s => s.stayed === null).length;
  document.getElementById('stay-count').textContent = L === 'ja'
    ? n + '軒（宿泊済み ' + stayed + '／泊まりたい ' + want + '／宿泊歴未確認 ' + unknown + '／地図上 ' + pins + '）'
    : n + ' places · ' + stayed + ' stayed · ' + want + ' wishlist · ' + unknown + ' unconfirmed · ' + pins + ' mapped';
}

function renderFilters() {
  const L = lang();
  document.getElementById('stay-filters').innerHTML = FILTERS.map(f => {
    const n = STAYS.filter(s => matchesSearch(s) && matchesKey(s, f.key)).length;
    if (!n && f.key !== 'all' && f.key !== stayFilter) return '';
    return '<button type="button" class="stay-filter" data-key="' + f.key + '" ' +
           'aria-pressed="' + (f.key === stayFilter) + '">' + f[L] + ' (' + n + ')</button>';
  }).join('');
}

function renderLegend() {
  const L = lang();
  document.getElementById('stay-legend').innerHTML =
    Object.keys(STAY_KINDS).filter(k => STAYS.some(s => s.kind === k)).map(k =>
      '<span class="stay-key"><i style="background:' + STAY_COLOURS[k] + '"></i>' +
      esc(STAY_KINDS[k][L]) + '</span>'
    ).join('') +
    '<span class="stay-key stay-key--note">' +
    (L === 'ja' ? 'ピン＝宿泊済みで位置を確認できた宿のみ'
                : 'Pins = stayed properties with recorded coordinates only') + '</span>';
}

function refresh() {
  if (selected !== -1 && !visible().includes(STAYS[selected])) selected = -1;
  renderFilters(); renderList(); renderLegend(); pinsDirty = true; schedule();
}
function renderStaySearchOptions() {
  const form = document.getElementById('stay-search');
  if (!form) return;
  const L = lang(), ja = L === 'ja';
  const display = value => ja ? (stayPlaceJa[value] || value) : value;
  const dest = form.elements.destination, kind = form.elements.kind, exp = form.elements.experience;
  const prior = [dest.value,kind.value,exp.value];
  const option = (value,label) => new Option(label,value);
  dest.replaceChildren(option('', ja ? 'すべての行き先' : 'Anywhere'));
  const countries = [...new Set(STAYS.map(s=>s.country).filter(Boolean))].sort();
  for (const country of countries) {
    const group = document.createElement('optgroup');
    group.label = display(country);
    group.append(option('country:'+country, ja ? display(country)+'（すべて）' : 'All of '+country));
    [...new Set(STAYS.filter(s=>s.country===country).map(s=>s.city).filter(Boolean))].sort().forEach(city=>{
      group.append(option('city:'+country+'|'+city,display(city)));
    });
    dest.append(group);
  }
  kind.replaceChildren(option('', ja ? 'すべてのタイプ' : 'Any type'));
  Object.keys(STAY_KINDS).filter(k=>STAYS.some(s=>s.kind===k)).forEach(k=>kind.append(option(k,STAY_KINDS[k][L])));
  exp.replaceChildren(option('', ja ? 'すべての宿' : 'All stays'),option('stayed',ja ? '宿泊済み' : "I've stayed here"),option('want',ja ? '泊まりたい宿' : 'On my wishlist'),option('unknown',ja ? '宿泊歴未確認' : 'Stay unconfirmed'));
  [dest,kind,exp].forEach((el,i)=>{el.value=prior[i]; if(el.selectedIndex<0)el.selectedIndex=0;});
  form.elements.keyword.placeholder = ja ? '例：京都、バリ、ホステル' : 'e.g. Kyoto, Bali, hostel';
}
function wireStaySearch() {
  const form = document.getElementById('stay-search');
  if (!form) return;
  function apply(scroll) {
    staySearch = {destination:form.elements.destination.value,kind:form.elements.kind.value,
      experience:form.elements.experience.value,keyword:form.elements.keyword.value.trim()};
    stayFilter = 'all';
    selected = -1;
    resetView();
    refresh();
    if (scroll) {
      const results = document.getElementById('stay-count');
      results.focus({preventScroll:true});
      results.scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    }
  }
  form.addEventListener('submit',e=>{e.preventDefault();apply(true);});
  form.addEventListener('reset',()=>{setTimeout(()=>apply(false),0);});
}

/* --- Selection ----------------------------------------------------------- */

function select(idx) {
  const s = STAYS[idx];
  if (!s) return;
  selected = idx;
  document.querySelectorAll('.stay-card').forEach(c =>
    c.classList.toggle('is-active', +c.dataset.i === idx));
  const c = document.querySelector('.stay-card[data-i="' + idx + '"]');
  if (c) c.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  focusOn(s);      // no-op for an entry without coordinates…
  pinsDirty = true;
  schedule();      // …so repaint regardless, to move the pin highlight
}

/* --- Language ------------------------------------------------------------ */

function setLang(l) {
  l = l === 'ja' ? 'ja' : 'en';
  document.documentElement.setAttribute('data-lang', l);
  document.documentElement.setAttribute('lang', l);
  try { localStorage.setItem('shiyou-lang', l); } catch (e) {}
  document.querySelectorAll('.lang__btn').forEach(b =>
    b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
  renderStaySearchOptions();
  refresh();
}

/* --- Wiring -------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', function () {
  paintWorld();

  let saved = 'en';
  try { saved = localStorage.getItem('shiyou-lang') || 'en'; } catch (e) {}
  document.querySelectorAll('.lang__btn').forEach(b =>
    b.addEventListener('click', () => setLang(b.dataset.lang)));

  const toggle = document.querySelector('.nav-toggle');
  const navList = document.querySelector('#nav-list');
  if (toggle && navList) {
    toggle.addEventListener('click', function () {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      navList.classList.toggle('is-open', !open);
    });
  }

  document.getElementById('stay-filters').addEventListener('click', e => {
    const b = e.target.closest('.stay-filter');
    if (!b) return;
    stayFilter = b.dataset.key;
    refresh();
  });

  document.getElementById('stay-list').addEventListener('click', e => {
    if (e.target.closest('a')) return;          // let real links through
    const c = e.target.closest('.stay-card');
    if (c) select(+c.dataset.i);
  });

  const map = svgEl();
  map.addEventListener('click', e => {
    const p = e.target.closest('.stay-pin');
    if (p) select(+p.dataset.i);
  });
  map.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const p = e.target.closest('.stay-pin');
    if (p) { e.preventDefault(); select(+p.dataset.i); }
  });

  document.getElementById('stay-in').addEventListener('click', () => zoomBy(1.6));
  document.getElementById('stay-out').addEventListener('click', () => zoomBy(1 / 1.6));
  document.getElementById('stay-reset').addEventListener('click', resetView);

  /* Wheel zooms toward the cursor. passive:false because the page must not
     scroll underneath the gesture. */
  document.getElementById('stay-canvas').addEventListener('wheel', e => {
    e.preventDefault();
    const r = map.getBoundingClientRect();
    const cx = target.x + ((e.clientX - r.left) / r.width) * target.w;
    const cy = target.y + ((e.clientY - r.top) / r.height) * target.h;
    /* scale by the event's own delta so a trackpad glides and a wheel clicks */
    const mag = Math.min(Math.abs(e.deltaY) / 100, 3);
    const f = 1 + 0.14 * Math.max(mag, 0.25);
    zoomBy(e.deltaY < 0 ? f : 1 / f, cx, cy);
  }, { passive: false });

  /* Drag to pan. */
  let drag = null;
  map.addEventListener('pointerdown', e => {
    if (glideRaf) { cancelAnimationFrame(glideRaf); glideRaf = 0; }
    target = { x: view.x, y: view.y, w: view.w, h: view.h };
    drag = { x: e.clientX, y: e.clientY, vx: view.x, vy: view.y, t: performance.now(), sx: 0, sy: 0 };
    map.setPointerCapture(e.pointerId);
  });
  map.addEventListener('pointermove', e => {
    if (!drag) return;
    const r = map.getBoundingClientRect();
    const nx = drag.vx - (e.clientX - drag.x) * (view.w / r.width);
    const ny = drag.vy - (e.clientY - drag.y) * (view.h / r.height);
    const now = performance.now(), dt = Math.max(1, now - drag.t);
    /* running speed in map units per ms, smoothed, for the coast on release */
    drag.sx = 0.8 * drag.sx + 0.2 * ((nx - view.x) / dt);
    drag.sy = 0.8 * drag.sy + 0.2 * ((ny - view.y) / dt);
    drag.t = now;
    view.x = nx; view.y = ny;
    clamp();
    target = { x: view.x, y: view.y, w: view.w, h: view.h };
    schedule();
  });
  ['pointerup', 'pointercancel'].forEach(ev =>
    map.addEventListener(ev, () => {
      if (drag && ev === 'pointerup' && performance.now() - drag.t < 80) {
        const coast = 220;       // ms of travel carried on after letting go
        if (Math.abs(drag.sx) + Math.abs(drag.sy) > 0.02) {
          target = clampBox({ x: view.x + drag.sx * coast, y: view.y + drag.sy * coast, w: view.w, h: view.h });
          glide();
        }
      }
      drag = null;
    }));

  wireStaySearch();
  setLang(saved);
  document.getElementById('year').textContent = new Date().getFullYear();
});
