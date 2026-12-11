/* ==========================================================================
   PASSPORT — countries visited + the counts derived from them.
   Split out of main.js so the About page can show the same numbers.
   Load this BEFORE main.js on the home page.
   ========================================================================== */

/* Countries actually visited — powers the world map and the passport list.
   `map` is the Natural Earth country name in worldmap.js; it differs from the
   display name in a few cases (Türkiye/Turkey, USA/United States of America).
   `pin` is [lon, lat] for countries too small to render at this map scale. */
const PASSPORT = [
  { en: 'Japan',       ja: '日本',         map: 'Japan',        places: ['Hokkaido', 'Aomori', 'Iwate', 'Miyagi', 'Saitama', 'Chiba', 'Tokyo', 'Kanagawa', 'Niigata', 'Fukui', 'Nagano', 'Gifu', 'Aichi', 'Mie', 'Shiga', 'Kyoto', 'Osaka', 'Hyogo', 'Nara', 'Wakayama', 'Tottori', 'Shimane', 'Okayama', 'Fukuoka', 'Kagoshima', 'Okinawa'] },
  { en: 'Thailand',    ja: 'タイ',         map: 'Thailand',     places: ['Bangkok', 'Chiang Mai', 'Chiang Rai', 'Koh Tao', 'Khao Sok'] },
  { en: 'Vietnam',     ja: 'ベトナム',     map: 'Vietnam',      places: ['Hanoi', 'Sapa', 'Ha Giang', 'Ninh Binh', 'Hoi An'] },
  { en: 'Laos',        ja: 'ラオス',       map: 'Laos',         places: ['Luang Prabang', 'Vang Vieng', 'Vientiane'] },
  { en: 'Cambodia',    ja: 'カンボジア',   map: 'Cambodia',     places: ['Siem Reap'] },
  { en: 'Indonesia',   ja: 'インドネシア', map: 'Indonesia',    places: ['Bali', 'Nusa Penida', 'Lombok', 'Malang'] },
  { en: 'Philippines', ja: 'フィリピン',   map: 'Philippines',  places: ['Manila', 'Cebu', 'Siargao'] },
  { en: 'Türkiye',     ja: 'トルコ',       map: 'Turkey',       places: ['Istanbul', 'Cappadocia', 'Izmit'] },
  { en: 'France',      ja: 'フランス',     map: 'France',       places: ['Paris', 'Nice', 'Cannes', 'Strasbourg', 'Colmar'] },
  { en: 'Italy',       ja: 'イタリア',     map: 'Italy',        places: ['Venice', 'Cortina', 'Albisola', 'Savona', 'Genoa', 'Milan', 'Turin'] },
  { en: 'Ireland',     ja: 'アイルランド', map: 'Ireland',      places: ['Dublin'] },
  { en: 'Croatia',     ja: 'クロアチア',   map: 'Croatia',      places: ['Zagreb'] },
  { en: 'Serbia',      ja: 'セルビア',     map: 'Serbia',       places: ['Belgrade'] },
  { en: 'Bulgaria',    ja: 'ブルガリア',   map: 'Bulgaria',     places: ['Sofia'] },
  { en: 'Monaco',      ja: 'モナコ',       map: null, pin: [7.42, 43.73], places: ['Monaco'] },
  { en: 'USA',         ja: 'アメリカ',     map: 'United States of America', places: ['Chicago', 'Charlotte', 'Minneapolis'] },
  { en: 'Canada',      ja: 'カナダ',       map: 'Canada',       places: ['Vancouver'], solo: false },
  { en: 'Switzerland', ja: 'スイス',       map: 'Switzerland',  places: ['Montreux', 'Geneva'] }
];

/* --------------------------------------------------------------------------
   QUIZ QUESTIONS
   -------------------------------------------------------------------------- */

/* --------------------------------------------------------------------------
   PASSPORT COUNTS
   The country and city numbers on the page are derived from PASSPORT above,
   never typed by hand. They drifted once (the array said 17 while the copy
   said 16), so anything wearing data-count="countries" or data-count="cities"
   is filled in from the data at load.
   -------------------------------------------------------------------------- */

function paintPassportCounts() {
  /* Japan is home, so it is kept on the map but left out of every count.
     A country with solo: false is left out of the solo count. Since 2026-11-01:
     17 countries, 16 solo — Canada was not a solo trip (her words). */
  var abroad = PASSPORT.filter(function (c) { return c.en !== 'Japan'; });
  var countries = abroad.length;
  var solo = abroad.filter(function (c) { return c.solo !== false; }).length;
  var cities = abroad.reduce(function (n, c) {
    return n + ((c.places && c.places.length) || 0);
  }, 0);
  document.querySelectorAll('[data-count]').forEach(function (el) {
    var key = el.getAttribute('data-count');
    if (key === 'countries') el.textContent = countries;
    if (key === 'cities') el.textContent = cities;
    if (key === 'solo') el.textContent = solo;
  });
}

document.addEventListener('DOMContentLoaded', paintPassportCounts);
