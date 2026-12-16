/* ==========================================================================
   SHOP PAGE — renders SHOP_ITEMS from shop.js, filterable by category.
   Mirrors tours-page.js on purpose so the two stay easy to compare.
   ========================================================================== */

const sRoot = document.documentElement;
const sLang = () => (sRoot.getAttribute('data-lang') === 'ja' ? 'ja' : 'en');
const sEsc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
                           .replace(/>/g, '&gt;').replace(/"/g, '&quot;');

let shopCategory = '';

/* --------------------------------------------------------------------------
   Drawn pictures for each card (24x24, stroked). `icon` on an item in shop.js
   picks one; an `img` photo on the item replaces it.
   -------------------------------------------------------------------------- */
const SHOP_ICONS = {
  bed:        '<path d="M3 19V6M3 15h18v4M21 15v-2.5a3 3 0 0 0-3-3h-7V15"/><circle cx="7" cy="11.5" r="1.7"/>',
  hotel:      '<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M9 8h2M13 8h2M9 12h2M13 12h2M10 21v-4h4v4"/>',
  plane:      '<path d="M21 4 10 14M21 4l-6 17-3.5-7L4.5 10.5 21 4Z"/>',
  bus:        '<rect x="4" y="3.5" width="16" height="13" rx="2.5"/><path d="M4 11h16M8 20v-3.5M16 20v-3.5"/><circle cx="8" cy="14" r=".7"/><circle cx="16" cy="14" r=".7"/>',
  taxi:       '<path d="M5 15l1.6-5A2 2 0 0 1 8.5 8.6h7a2 2 0 0 1 1.9 1.4L19 15"/><rect x="3.5" y="15" width="17" height="4.5" rx="1.5"/><path d="M6.5 19.5V21M17.5 19.5V21"/>',
  shield:     '<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3Z"/><path d="M12 9v6M9 12h6"/>',
  card:       '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3 10h18M7 15h3"/>',
  food:       '<path d="M4 11h16a8 8 0 0 1-16 0Z"/><path d="M9 11V5M13 11l4-7"/>',
  backpack:   '<path d="M8 6a4 4 0 0 1 8 0"/><rect x="5" y="6" width="14" height="15" rx="4"/><path d="M9 10h6M9 14h6v4H9z"/>',
  daypack:    '<path d="M9 5a3 3 0 0 1 6 0"/><rect x="6" y="5" width="12" height="16" rx="3.5"/><path d="M9 12h6"/>',
  pouch:      '<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M4 12h16M9 8V5h6v3"/>',
  bag:        '<path d="M5 9h14l1 11H4L5 9Z"/><path d="M9 9V7a3 3 0 0 1 6 0v2"/><rect x="10.5" y="13" width="3" height="3.5" rx=".7"/>',
  esim:       '<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M10 7.5a3 3 0 0 1 4 0M11 10a1.5 1.5 0 0 1 2 0"/><circle cx="12" cy="17.5" r=".7"/>',
  airtag:     '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3"/><path d="M12 5.5V7"/>',
  headphones: '<path d="M5 14a7 7 0 0 1 14 0"/><rect x="3.5" y="14" width="4" height="6" rx="1.5"/><rect x="16.5" y="14" width="4" height="6" rx="1.5"/>',
  ereader:    '<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M9 8h6M9 11h6M9 14h4"/>',
  charger:    '<rect x="7" y="8" width="10" height="9" rx="2"/><path d="M10 8V4M14 8V4M12 17v3"/>',
  powerbank:  '<rect x="8" y="3" width="8" height="18" rx="2"/><path d="m12.5 8-2 4h3l-2 4"/>',
  plug:       '<rect x="5" y="6" width="14" height="12" rx="2.5"/><path d="M9.5 10v2M14.5 10v2M10 15h4"/>',
  alarm:      '<path d="M6 17v-6a6 6 0 0 1 12 0v6l1.5 2h-15L6 17Z"/><path d="M10 21a2 2 0 0 0 4 0"/>',
  socks:      '<path d="M8 3h7v9l4.5 3.5a2.8 2.8 0 0 1-3.6 4.3L8 13.5V3Z"/><path d="M8 6.5h7"/>',
  towel:      '<rect x="4" y="6" width="16" height="12" rx="1.5"/><path d="M4 10h16M4 14h16"/>'
};
function shopPic(t, name) {
  if (t.img) {
    return '<div class="shop-pic shop-pic--logo"><img src="' + sEsc(t.img) +
           '" alt="' + sEsc(name) + ' logo" loading="lazy"></div>';
  }
  const d = SHOP_ICONS[t.icon];
  return d ? '<div class="shop-pic shop-pic--' + t.category + '" aria-hidden="true">' +
             '<svg viewBox="0 0 24 24">' + d + '</svg></div>' : '';
}


function renderShopFilters() {
  const wrap = document.querySelector('#shop-filters');
  if (!wrap) return;
  const L = sLang();
  const n = {};
  SHOP_ITEMS.forEach(function (t) { n[t.category] = (n[t.category] || 0) + 1; });

  let html = '<button type="button" class="tour-chip" data-c="" aria-pressed="' +
             (shopCategory === '') + '">' + (L === 'ja' ? 'すべて' : 'All') +
             ' (' + SHOP_ITEMS.length + ')</button>';
  SHOP_CATEGORIES.forEach(function (c) {
    if (!n[c.k]) return;
    html += '<button type="button" class="tour-chip" data-c="' + c.k + '" aria-pressed="' +
            (shopCategory === c.k) + '">' + sEsc(c[L]) + ' (' + n[c.k] + ')</button>';
  });
  wrap.innerHTML = html;
}

function renderShopItems() {
  const grid = document.querySelector('#shop-grid');
  if (!grid) return;
  const L = sLang();
  const list = shopCategory ? SHOP_ITEMS.filter(function (t) { return t.category === shopCategory; }) : SHOP_ITEMS;

  const whyLabel  = L === 'ja' ? '私からひとこと' : 'A word from me';
  const buyLabel  = L === 'ja' ? 'サイトを見る' : 'Visit site';
  const draftLabel = L === 'ja' ? 'リンク未設定' : 'Needs your link';
  const checkLabel = L === 'ja' ? '要確認' : 'Needs your check';
  const affiliateLabel = L === 'ja' ? '広告・紹介リンク' : 'Referral link';

  grid.innerHTML = list.map(function (t) {
    const c = t[L];
    const href = c.url || t.url;
    const tracked = !!(href && window.ShiyouAffiliate && window.ShiyouAffiliate.classify(href));
    const sponsored = tracked || t.affiliate === true || !!(href && /^https:\/\/(?:link\.amazon|amzn\.to)\//i.test(href));
    const flag = t.check ? checkLabel
      : (!href ? draftLabel : '');
    return '<article class="tour" data-region="' + t.category + '">' +
      (flag ? '<span class="tour__draft">' + flag + '</span>' : '') +
      shopPic(t, c.name) +
      '<h2 class="tour__name">' + sEsc(c.name) + '</h2>' +
      (t.price ? '<div class="tags"><span class="tag">' + sEsc(t.price) + '</span></div>' : '') +
      (c.what ? '<p class="tour__what">' + sEsc(c.what) + '</p>' : '') +
      '<div class="tour__why">' +
        '<span class="tour__why-label">' + whyLabel + '</span>' +
        '<p>' + sEsc(c.why) + '</p>' +
      '</div>' +
      (sponsored ? '<p class="aff-note">' + affiliateLabel + '</p>' : '') +
      (href
        ? '<a class="btn btn--ghost btn--sm tour__link" href="' + sEsc(href) +
          '" target="_blank" rel="' + (sponsored ? 'noopener sponsored' : 'noopener') + '">' +
          buyLabel + ' →</a>'
        : '<span class="btn btn--ghost btn--sm tour__link" aria-disabled="true" style="opacity:.45;pointer-events:none">' +
          buyLabel + ' →</span>') +
    '</article>';
  }).join('');
}

function setShopLang(l) {
  sRoot.setAttribute('data-lang', l);
  sRoot.setAttribute('lang', l === 'ja' ? 'ja' : 'en');
  try { localStorage.setItem('shiyou-lang', l); } catch (e) { /* private mode */ }
  document.querySelectorAll('.lang__btn').forEach(function (b) {
    b.setAttribute('aria-pressed', String(b.dataset.lang === l));
  });
  renderShopFilters();
  renderShopItems();
}

document.addEventListener('DOMContentLoaded', function () {
  try {
    const saved = localStorage.getItem('shiyou-lang');
    if (saved === 'ja' || saved === 'en') setShopLang(saved);
    else { renderShopFilters(); renderShopItems(); }
  } catch (e) { renderShopFilters(); renderShopItems(); }

  document.querySelectorAll('.lang__btn').forEach(function (b) {
    b.addEventListener('click', function () { setShopLang(b.dataset.lang); });
  });

  const filters = document.querySelector('#shop-filters');
  if (filters) filters.addEventListener('click', function (e) {
    const btn = e.target.closest('.tour-chip');
    if (!btn) return;
    shopCategory = btn.getAttribute('data-c') || '';
    renderShopFilters();
    renderShopItems();
  });
});
