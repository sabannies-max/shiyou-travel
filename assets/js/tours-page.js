/* ==========================================================================
   TOURS PAGE — renders TOURS from tours.js, filterable by country.
   ========================================================================== */

const tRoot = document.documentElement;
const tLang = () => (tRoot.getAttribute('data-lang') === 'ja' ? 'ja' : 'en');
const tEsc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
                           .replace(/>/g, '&gt;').replace(/"/g, '&quot;');

let tourRegion = '';

/* "Needs your check" drafts are for Shiyou's review: the label only shows on her
   local preview. On the public site a card whose description is still an
   "[Add …]" placeholder is left out, and a placeholder "why" is simply not shown. */
const tourLocal = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
const tourPlaceholder = function (s) { return /^\[/.test(s || ''); };
const tourUnfinished = function (t) { return tourPlaceholder(t.en.what) || tourPlaceholder(t.ja.what); };
const shownTours = function () { return TOURS.filter(function (t) { return t.id !== 'philippines' && t.id !== 'khaosok' && (tourLocal || !tourUnfinished(t)); }); };

function renderTourFilters() {
  const wrap = document.querySelector('#tour-filters');
  if (!wrap) return;
  const L = tLang();
  const n = {};
  shownTours().forEach(function (t) { n[t.region] = (n[t.region] || 0) + 1; });

  let html = '<button type="button" class="tour-chip" data-r="" aria-pressed="' +
             (tourRegion === '') + '">' + (L === 'ja' ? 'すべて' : 'All') +
             ' (' + shownTours().length + ')</button>';
  TOUR_REGIONS.forEach(function (r) {
    if (!n[r.k]) return;
    html += '<button type="button" class="tour-chip" data-r="' + r.k + '" aria-pressed="' +
            (tourRegion === r.k) + '">' + tEsc(r[L]) + ' (' + n[r.k] + ')</button>';
  });
  wrap.innerHTML = html;
}

function renderTours() {
  const grid = document.querySelector('#tours-grid');
  if (!grid) return;
  const L = tLang();
  const list = tourRegion ? shownTours().filter(function (t) { return t.region === tourRegion; }) : shownTours();

  const whyLabel  = L === 'ja' ? 'おすすめする理由' : 'Why I recommend it';
  const bookLabel = L === 'ja' ? 'サイトを見る' : 'Visit their site';
  const draftLabel = L === 'ja' ? '要確認' : 'Needs your check';

  let lastGroup;
  grid.innerHTML = list.map(function (t) {
    const c = t[L];
    const album = (typeof Gallery !== 'undefined')
      ? Gallery.albumFor('tour', t.id) : undefined;
    const groupName = t.group ? t.group[L] : undefined;
    let heading = '';
    if (groupName && groupName !== lastGroup) {
      heading = '<h3 class="tours__group-heading">' + tEsc(groupName) + '</h3>';
    }
    lastGroup = groupName;
    return heading + '<article class="tour" id="tour-' + tEsc(t.id) + '" data-region="' + t.region + '"' +
      (album ? ' data-album="' + album + '"' : '') + '>' +
      (t.check && tourLocal ? '<span class="tour__draft">' + draftLabel + '</span>' : '') +
      '<span class="card__country">' + tEsc(c.where) + '</span>' +
      '<h2 class="tour__name">' + tEsc(c.name) + '</h2>' +
      '<div class="tags">' +
        '<span class="tag tag--moss">' + tEsc(c.kind) + '</span>' +
        (t.nights ? '<span class="tag">' + tEsc(t.nights) + '</span>' : '') +
        (t.price ? '<span class="tag">' + tEsc(t.price) + '</span>' : '') +
      '</div>' +
      '<p class="tour__what">' + tEsc(c.what) + '</p>' +
      (tourLocal || !tourPlaceholder(c.why)
        ? '<div class="tour__why">' +
            '<span class="tour__why-label">' + whyLabel + '</span>' +
            '<p>' + tEsc(c.why) + '</p>' +
          '</div>'
        : '') +
      (t.url
        ? '<a class="btn btn--ghost btn--sm tour__link" href="' + tEsc(t.url) +
          '" target="_blank" rel="noopener noreferrer">' + bookLabel + ' →</a>'
        : '') +
    '</article>';
  }).join('');

  if (typeof Gallery !== 'undefined') Gallery.decorate(grid);
}

function setTourLang(l) {
  tRoot.setAttribute('data-lang', l);
  tRoot.setAttribute('lang', l === 'ja' ? 'ja' : 'en');
  try { localStorage.setItem('shiyou-lang', l); } catch (e) { /* private mode */ }
  document.querySelectorAll('.lang__btn').forEach(function (b) {
    b.setAttribute('aria-pressed', String(b.dataset.lang === l));
  });
  renderTourFilters();
  renderTours();
}

document.addEventListener('DOMContentLoaded', function () {
  let saved = 'en';
  try { saved = localStorage.getItem('shiyou-lang') || 'en'; } catch (e) { /* ignore */ }

  document.querySelectorAll('.lang__btn').forEach(function (b) {
    b.addEventListener('click', function () { setTourLang(b.dataset.lang); });
  });

  const toggle = document.querySelector('.nav-toggle');
  const list = document.querySelector('.nav__list');
  if (toggle && list) toggle.addEventListener('click', function () {
    const open = list.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
  });

  document.querySelector('#tour-filters').addEventListener('click', function (e) {
    const b = e.target.closest('.tour-chip');
    if (!b) return;
    tourRegion = b.dataset.r;
    renderTourFilters();
    renderTours();
  });

  setTourLang(saved);
  document.querySelector('#year').textContent = new Date().getFullYear();
});
