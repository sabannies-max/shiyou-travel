/* ==========================================================================
   PORTFOLIO — rendering and filtering
   Depends on reviews.js being loaded first (REVIEWS, TOURS, GUEST_COUNTRIES).
   ========================================================================== */

const root = document.documentElement;

/* --------------------------------------------------------------------------
   ALL REFERENCES SHOWN ON THIS PAGE
   Updated 2026-09-23 at Shiyou's request ("put all of the reviews") — this
   used to show only a hand-picked ten (see FEATURED_OLD below); it now
   shows every review transcribed in reviews.js. FEATURED_OLD is kept as a
   comment in case she wants to go back to a curated shortlist.

   FEATURED_OLD = ['Gilbert Trill|google','Eugene|gyg',
   'Ambassador291733|tripadvisor','Tomer|gyg','Rachel Jahn-Parillo|google',
   'Dhruve|gyg','Thomas|gyg','Michele H|viator','Katie K|google','Erin|gyg']
   -------------------------------------------------------------------------- */
/* Lead with reviews that name Shiyou and say something specific a hiring
   manager can check (English, organization, cultural context). Everything
   else follows in reviews.js order; nothing is hidden or edited. */
const LEAD_REVIEWS = ['Gilbert Trill', 'Anita', 'Eugene', 'Tomer', 'Dhruve', 'Rachel Jahn-Parillo'];

function featuredReviews() {
  const lead = [];
  LEAD_REVIEWS.forEach(function (name) {
    const r = REVIEWS.filter(function (x) { return x.name === name; })[0];
    if (r) lead.push(r);
  });
  return lead.concat(REVIEWS.filter(function (x) { return lead.indexOf(x) === -1; }));
}

const FILTERS = [
  { key: '',         en: 'All',                 ja: 'すべて' },
  { key: 'culture',  en: 'Cultural knowledge',  ja: '文化・歴史の知識' },
  { key: 'language', en: 'English ability',     ja: '英語力' },
  { key: 'group',    en: 'Group handling',      ja: 'グループ運営' },
  { key: 'local',    en: 'Local access',        ja: 'ローカルな案内' },
  { key: 'food',     en: 'Food &amp; drink',        ja: '食事・お酒' },
  { key: 'solo',     en: 'Solo travelers',     ja: '一人旅のゲスト' }
];

let activeFilter = '';

function currentLang() {
  return root.getAttribute('data-lang') === 'ja' ? 'ja' : 'en';
}

/* --- Escaping: review text is data, never markup ------------------------- */
function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* --- Language ------------------------------------------------------------ */

function setLang(lang) {
  root.setAttribute('data-lang', lang);
  root.setAttribute('lang', lang === 'ja' ? 'ja' : 'en');
  try { localStorage.setItem('shiyou-lang', lang); } catch (e) { /* private mode */ }

  document.querySelectorAll('.lang__btn').forEach(function (b) {
    b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
  });

  renderFilters();
  renderQuotes();
  renderTours();
  renderCountries();
  renderCounts();
}

/* --- Tours --------------------------------------------------------------- */

function renderTours() {
  const wrap = document.querySelector('#pf-tours');
  if (!wrap) return;
  const L = currentLang();
  const perTour = {};
  REVIEWS.forEach(function (r) { perTour[r.tour] = (perTour[r.tour] || 0) + 1; });

  const reviewWord = L === 'ja' ? '件のレビュー' : 'reviews';
  const langWord   = L === 'ja' ? '英語' : 'English';

  wrap.innerHTML = TOURS.map(function (t) {
    const c = t[L];
    const n = perTour[t.id] || 0;
    return '<article class="pf-tour">' +
      '<div>' +
        '<h3>' + esc(c.name) + '</h3>' +
        '<span class="card__country">' + esc(c.city) + '</span>' +
        '<p style="margin-top:.6rem">' + esc(c.desc) + '</p>' +
      '</div>' +
      '<div class="pf-tour__meta">' +
        (t.price ? '<b>' + esc(t.price) + '</b><br>' : '') +
        (t.duration ? esc(t.duration) + '<br>' : '') +
        langWord + '<br>' +
        (n ? n + ' ' + reviewWord : '') +
      '</div>' +
    '</article>';
  }).join('');
}

/* --- Filters ------------------------------------------------------------- */

function renderFilters() {
  const wrap = document.querySelector('#pf-filters');
  if (!wrap) return;
  const L = currentLang();
  wrap.innerHTML = FILTERS.map(function (f) {
    const pool = featuredReviews();
    const n = f.key ? pool.filter(function (r) { return r.tags.indexOf(f.key) > -1; }).length
                    : pool.length;
    /* Hide a filter that no longer narrows anything: across only ten
       references some tags now match all of them, and a chip that returns
       the same list as "All" just looks like padding. */
    if (!n) return '';
    if (f.key && n === pool.length) return '';
    return '<button type="button" class="pf-filter" data-filter="' + f.key + '" ' +
           'aria-pressed="' + (f.key === activeFilter) + '">' + f[L] + ' (' + n + ')</button>';
  }).join('');
}

/* --- Quotes -------------------------------------------------------------- */

/* Six reviews up front; the rest sit behind a button so the page stays short. */
/* Six reviews on a laptop, four on a phone — each card is a full screen tall
   there, and the "show all" button is right underneath. */
const REVIEW_LIMIT = window.matchMedia('(max-width: 600px)').matches ? 4 : 6;
let showAllReviews = false;

document.addEventListener('click', function (e) {
  if (e.target && e.target.id === 'pf-more') {
    showAllReviews = !showAllReviews;
    renderQuotes();
  }
});

window.addEventListener('beforeprint', function () { showAllReviews = true; renderQuotes(); });

function renderQuotes() {
  const wrap = document.querySelector('#pf-quotes');
  if (!wrap) return;
  const L = currentLang();

  const pool = featuredReviews();
  const list = activeFilter
    ? pool.filter(function (r) { return r.tags.indexOf(activeFilter) > -1; })
    : pool.slice();

  /* No sort — shown in the order reviews.js lists them. */

  const total = list.length;
  const visible = showAllReviews ? list : list.slice(0, REVIEW_LIMIT);
  const more = document.getElementById('pf-more');
  if (more) {
    more.hidden = total <= REVIEW_LIMIT;
    more.textContent = showAllReviews
      ? (L === 'ja' ? '表示を減らす' : 'Show fewer reviews')
      : (L === 'ja' ? 'すべての ' + total + ' 件を表示' : 'Show all ' + total + ' reviews');
  }

  wrap.innerHTML = visible.map(function (r, i) {
    const paras = r.text.split('\n\n').map(function (p) {
      return '<p>' + esc(p) + '</p>';
    }).join('');

    const tour = TOURS.filter(function (t) { return t.id === r.tour; })[0];
    const tourName = tour ? ' · ' + esc(tour[L].name) : '';

    return '<figure class="pf-quote' + (i < 2 ? ' pf-quote--feature' : '') + '">' +
      reviewStars() +
      (r.title ? '<span class="pf-quote__title">' + esc(r.title) + '</span>' : '') +
      '<blockquote>' + paras + '</blockquote>' +
      (r.translation ? '<p class="pf-quote__tr">' + esc(r.translation) + '</p>' : '') +
      '<figcaption>' + esc(reviewByline(r, L)) + tourName + '</figcaption>' +
    '</figure>';
  }).join('');
}

/* --- Countries ----------------------------------------------------------- */

function renderCountries() {
  const wrap = document.querySelector('#pf-countries');
  if (!wrap) return;
  wrap.innerHTML = GUEST_COUNTRIES.map(function (c) {
    /* No inline colour here: an inline style outranks every stylesheet, and
       var(--paper) is the navy page ground on this page, so it rendered the
       country tags navy-on-navy. .section--dark .tag owns the colour. */
    return '<li class="tag">' + esc(c) + '</li>';
  }).join('');
}

/* --- Counts & tenure ------------------------------------------------------
   Travel Japan Together guiding started June 2025 (guiding began June 2024 at JACALIZE). Tenure and pace are computed from that date so
   they stay correct without anyone editing a number.
   -------------------------------------------------------------------------- */

const GUIDING_START = new Date(2025, 5, 1); // June 2025

function monthsGuiding() {
  const now = new Date();
  const m = (now.getFullYear() - GUIDING_START.getFullYear()) * 12
          + (now.getMonth() - GUIDING_START.getMonth());
  return Math.max(1, m);
}

function tenureText(lang) {
  const m = monthsGuiding();
  const yrs = Math.floor(m / 12), rem = m % 12;
  if (lang === 'ja') {
    return yrs ? yrs + '年' + (rem ? rem + 'か月' : '') : m + 'か月';
  }
  if (!yrs) return m + ' months';
  return yrs + ' yr' + (yrs > 1 ? 's' : '') + (rem ? ' ' + rem + ' mo' : '');
}

/* Shiyou's tours have passed 100 five-star reviews across the four booking
   platforms. Only the strongest are transcribed into reviews.js, so the
   headline figure is stated here and the "quoted below" figure is derived
   from REVIEWS.length — the two can never drift apart by hand.
   Raise TOTAL_REVIEWS as the real count grows. */
const TOTAL_REVIEWS = 100;

function renderCounts() {
  const n = featuredReviews().length;
  const L = currentLang();

  // The real platform total, shown as "100+".
  ['pf-total', 'pf-total-ja', 'pf-fact-reviews'].forEach(function (id) {
    const el = document.getElementById(id);
    if (el) el.textContent = TOTAL_REVIEWS + '+';
  });

  // How many of those are actually quoted on this page.
  ['pf-count', 'pf-count-ja'].forEach(function (id) {
    const el = document.getElementById(id);
    if (el) el.textContent = n;
  });

  const c = document.getElementById('pf-fact-countries');
  if (c) c.textContent = GUEST_COUNTRIES.length;

  const t = document.getElementById('pf-tenure');
  if (t) t.textContent = tenureText(L);
}

/* --- Navigation ---------------------------------------------------------- */

function initNav() {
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

/* --- Boot ---------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', function () {
  let saved = 'en';
  try { saved = localStorage.getItem('shiyou-lang') || (navigator.language.toLowerCase().startsWith('ja') ? 'ja' : 'en'); } catch (e) { /* ignore */ }

  document.querySelectorAll('.lang__btn').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.lang); });
  });

  document.querySelector('#pf-filters').addEventListener('click', function (e) {
    const btn = e.target.closest('.pf-filter');
    if (!btn) return;
    activeFilter = btn.dataset.filter;
    renderFilters();
    renderQuotes();
  });

  initNav();
  renderCounts();
  setLang(saved);

  document.querySelector('#year').textContent = new Date().getFullYear();
});

/* The older roles are collapsed on screen to keep the page short; a printed
   copy should still show the full history. */
window.addEventListener('beforeprint', function () {
  document.querySelectorAll('details.pf-more-roles').forEach(function (d) { d.open = true; });
});

