/* Destination comparison. Uses only published destination notes and the
   existing budget-calculator country defaults. Missing splits stay blank. */
(function () {
  const root = document.getElementById('dest-compare');
  if (!root) return;

  const DEST = [
    { id: 'chiang-mai', img: '/assets/img/chiang-mai.jpg', countryKey: 'Thailand', beginner: 3, budget: 'low', days: [7, 14],
      en: { name: 'Chiang Mai', country: 'Thailand', daily: '¥6,000–9,000', stay: 'Social hostels & guesthouses', transit: 'Very easy' },
      ja: { name: 'チェンマイ', country: 'タイ', daily: '6,000〜9,000円', stay: '交流しやすいホステル・ゲストハウス', transit: 'とても簡単' } },
    { id: 'ha-giang', img: '/assets/img/ha-giang.jpg', countryKey: 'Vietnam', beginner: 1, budget: 'low', days: [4, 7],
      en: { name: 'Ha Giang Loop', country: 'Vietnam', daily: '¥5,000–8,000', stay: 'Homestays', transit: 'Hard — easy rider recommended' },
      ja: { name: 'ハザン・ループ', country: 'ベトナム', daily: '5,000〜8,000円', stay: 'ホームステイ', transit: '難しい（イージーライダー推奨）' } },
    { id: 'hoi-an', img: '/assets/img/hoi-an.jpg', countryKey: 'Vietnam', beginner: 3, budget: 'low', days: [4, 8],
      en: { name: 'Hoi An', country: 'Vietnam', daily: '¥5,000–8,000', stay: 'Family homestays with pools', transit: 'Easy' },
      ja: { name: 'ホイアン', country: 'ベトナム', daily: '5,000〜8,000円', stay: 'プール付き家族経営ホームステイ', transit: '簡単' } },
    { id: 'luang-prabang', img: '/assets/img/shots/luang-prabang-a07.jpg', countryKey: '', beginner: 2, budget: 'low', days: [4, 7],
      en: { name: 'Luang Prabang', country: 'Laos', daily: '¥6,000–9,000', stay: 'Riverside guesthouses', transit: 'Moderate — slow boat or short flight' },
      ja: { name: 'ルアンパバーン', country: 'ラオス', daily: '6,000〜9,000円', stay: '川沿いのゲストハウス', transit: '普通（スローボートか短距離フライト）' } },
    { id: 'koh-tao', img: '/assets/img/koh-tao.jpg', countryKey: 'Thailand', beginner: 2, budget: 'low', days: [5, 10],
      en: { name: 'Koh Tao', country: 'Thailand', daily: '¥7,000–11,000', stay: 'Dive school dorms', transit: 'Moderate — night boat or ferry' },
      ja: { name: 'タオ島', country: 'タイ', daily: '7,000〜11,000円', stay: 'ダイブスクールのドミトリー', transit: '普通（ナイトボート・フェリー）' } },
    { id: 'cappadocia', img: '/assets/img/cappadocia.jpg', countryKey: '', beginner: 2, budget: 'mid', days: [3, 5],
      en: { name: 'Cappadocia', country: 'Türkiye', daily: '¥10,000–16,000', stay: 'Cave hotels in Göreme', transit: 'Moderate — night bus or fly to Kayseri' },
      ja: { name: 'カッパドキア', country: 'トルコ', daily: '10,000〜16,000円', stay: 'ギョレメの洞窟ホテル', transit: '普通（夜行バス・カイセリ空港）' } },
    { id: 'istanbul', img: '/assets/img/istanbul.jpg', countryKey: '', beginner: 1, budget: 'mid', days: [4, 7],
      en: { name: 'Istanbul', country: 'Türkiye', daily: '¥9,000–15,000', stay: 'Kadıköy or Beyoğlu, not Sultanahmet', transit: 'Easy — excellent metro & ferries' },
      ja: { name: 'イスタンブール', country: 'トルコ', daily: '9,000〜15,000円', stay: 'カドゥキョイかベイオール（スルタンアフメットは避ける）', transit: '簡単（地下鉄・フェリーが優秀）' } },
    { id: 'venice', img: '/assets/img/venice.jpg', countryKey: '', beginner: 3, budget: 'high', days: [3, 6],
      en: { name: 'Venice & Cortina', country: 'Italy', daily: '¥17,000–25,000', stay: 'Cannaregio, not San Marco', transit: 'Easy — train + bus' },
      ja: { name: 'ヴェネツィア＆コルティナ', country: 'イタリア', daily: '17,000〜25,000円', stay: 'カンナレージョ（サンマルコは避ける）', transit: '簡単（鉄道＋バス）' } },
    { id: 'nusa-penida', img: '/assets/img/nusa-penida.jpg', countryKey: 'Indonesia', beginner: 2, budget: 'mid', days: [7, 14],
      en: { name: 'Bali & Nusa Penida', country: 'Indonesia', daily: '¥8,000–14,000', stay: 'Ubud homestays, Penida guesthouses', transit: 'Moderate — boat and local transport' },
      ja: { name: 'バリ島＆ヌサペニダ', country: 'インドネシア', daily: '8,000〜14,000円', stay: 'ウブドのホームステイ、ペニダのゲストハウス', transit: '普通（船と現地の移動手段）' } },
    { id: 'colmar', img: '/assets/img/colmar.jpg', countryKey: 'France', beginner: 3, budget: 'high', days: [3, 6],
      en: { name: 'Colmar & Strasbourg', country: 'France', daily: '¥18,000–26,000', stay: 'Small hotels in the old town', transit: 'Very easy — trains everywhere' },
      ja: { name: 'コルマール＆ストラスブール', country: 'フランス', daily: '18,000〜26,000円', stay: '旧市街の小さなホテル', transit: 'とても簡単（鉄道網が充実）' } },
    { id: 'dublin', img: '/assets/img/dublin.jpg', countryKey: '', beginner: 3, budget: 'high', days: [3, 6],
      en: { name: 'Dublin', country: 'Ireland', daily: '¥16,000–24,000', stay: 'Central hostels & B&Bs', transit: 'Easy' },
      ja: { name: 'ダブリン', country: 'アイルランド', daily: '16,000〜24,000円', stay: '中心部のホステル・B&B', transit: '簡単' } },
    { id: 'siem-reap', img: '/assets/img/siem-reap.jpg', countryKey: '', beginner: 2, budget: 'low', days: [3, 5],
      en: { name: 'Siem Reap', country: 'Cambodia', daily: '¥6,000–10,000', stay: 'Guesthouses with pools', transit: 'Easy — tuk-tuk everywhere' },
      ja: { name: 'シェムリアップ', country: 'カンボジア', daily: '6,000〜10,000円', stay: 'プール付きゲストハウス', transit: '簡単（トゥクトゥク）' } }
  ];

  /* Same illustrative USD defaults already used on /budget and /budget-ja.
     room, food, local transit. Not live prices. */
  const PRESETS = {
    Vietnam: { stay: 12, food: 12, transit: 4 },
    Thailand: { stay: 18, food: 15, transit: 6 },
    Indonesia: { stay: 18, food: 15, transit: 6 },
    France: { stay: 55, food: 35, transit: 12 }
  };

  const MAX = 3;
  const state = { ids: ['chiang-mai', 'hoi-an'], days: 7, edits: {}, filter: 'all' };

  const lang = () => (document.documentElement.getAttribute('data-lang') === 'ja' || document.documentElement.lang === 'ja') ? 'ja' : 'en';
  const t = () => lang() === 'ja' ? {
    title: '旅行先を比較する',
    lead: '最大3か所まで選べます。1日予算はサイトに掲載済みの目安です。宿泊・食費・交通の内訳は、予算ページと同じ国別の仮の初期値がある場合だけ入れます。ない国は空欄のまま、自分の見積もりを入れてください。',
    pick: '比べる場所',
    filter: '絞り込み',
    all: 'すべて',
    chosen: '選んだ行き先',
    days: '日数',
    daysHint: '1〜90の整数',
    needTwo: '比較するには2か所以上選んでください。',
    tooMany: '選べるのは3か所までです。',
    published: '掲載済みの1日予算',
    stayStyle: '宿のスタイル',
    transitEase: '移動のしやすさ',
    stay: '宿泊費 / 泊（USD）',
    food: '食費 / 日（USD）',
    transit: '交通費 / 日（USD）',
    total: 'この日数の合計目安',
    preset: '予算ページと同じ仮の初期値',
    blank: '掲載データなし。自分の見積もりを入力',
    invalid: '日数は1〜90、費用は0〜10000の数字にしてください。',
    none: '未入力',
    beginner: '初心者向け度',
    bandLabel: '予算帯',
    band: { low: '低め', mid: '中くらい', high: '高め' }
  } : {
    title: 'Compare destinations',
    lead: 'Choose up to 3 places. Daily ranges are the notes already published on this site. Stay, food and transit splits appear only when the budget calculator already has a country default. Other countries stay blank until you enter your own estimate.',
    pick: 'Places to compare',
    filter: 'Filter by',
    all: 'All',
    chosen: 'Selected places',
    days: 'Days',
    daysHint: 'Whole number from 1 to 90',
    needTwo: 'Choose at least 2 places to compare.',
    tooMany: 'You can compare 3 places at most.',
    published: 'Published daily budget',
    stayStyle: 'Stay style',
    transitEase: 'Getting around',
    stay: 'Stay / night (USD)',
    food: 'Food / day (USD)',
    transit: 'Transit / day (USD)',
    total: 'Estimate for these days',
    preset: 'Same illustrative default as the budget page',
    blank: 'No published split — enter your own estimate',
    invalid: 'Use 1–90 days and costs from 0 to 10000.',
    none: 'Not entered',
    beginner: 'First-timer score',
    bandLabel: 'Budget band',
    band: { low: 'Lower', mid: 'Middle', high: 'Higher' }
  };

  function money(n) {
    return n.toLocaleString(lang() === 'ja' ? 'ja-JP' : 'en-US', { style: 'currency', currency: 'USD' });
  }
  function dest(id) { return DEST.find(d => d.id === id); }
  function presetFor(d) { return d && d.countryKey ? PRESETS[d.countryKey] : null; }
  function valuesFor(d) {
    const saved = state.edits[d.id];
    if (saved) return saved;
    const p = presetFor(d);
    return p ? { stay: String(p.stay), food: String(p.food), transit: String(p.transit), source: 'preset' } : { stay: '', food: '', transit: '', source: 'blank' };
  }
  function parseCost(raw) {
    if (raw === '' || raw == null) return { ok: true, empty: true, n: 0 };
    const n = Number(raw);
    if (!Number.isFinite(n) || n < 0 || n > 10000) return { ok: false };
    return { ok: true, empty: false, n: n };
  }
  function parseDays(raw) {
    const n = Number(raw);
    if (!Number.isInteger(n) || n < 1 || n > 90) return { ok: false };
    return { ok: true, n: n };
  }

  function render() {
    const L = t();
    const chosen = state.ids.map(dest).filter(Boolean);
    const shown = DEST.filter(d => state.filter === 'all' || d.budget === state.filter);
    const filters = [['all', L.all], ['low', L.band.low], ['mid', L.band.mid], ['high', L.band.high]];
    const filterHtml =
      '<p class="budget-filter-label">' + L.filter + '</p>' +
      '<div class="budget-filters" role="group" aria-label="' + L.filter + '">' +
        filters.map(f => '<button type="button" class="budget-filter" data-filter="' + f[0] + '" aria-pressed="' + (state.filter === f[0]) + '"><span class="budget-filter__dot" aria-hidden="true"></span>' + f[1] + '</button>').join('') +
      '</div>';
    const filterHost = document.getElementById('compare-filters');
    if (filterHost) filterHost.innerHTML = filterHtml;
    root.innerHTML =
      '<div class="compare compare--shop">' +
        (document.getElementById('compare-heading') ? '' : '<h3 class="display display--m">' + L.title + '</h3>') +
        (filterHost ? '' : '<div class="budget-toolbar">' + filterHtml + '</div>') +
        '<p class="compare__lead">' + L.lead + '</p>' +
        '<div class="budget-rail" id="compare-rail">' + shown.map(placeCard).join('') + '</div>' +
        '<div class="budget-railbar" aria-hidden="true"><span></span></div>' +
        '<div class="budget-edits">' +
          '<div class="budget-toolbar">' +
            '<h3 class="budget-chosen">' + L.chosen + '</h3>' +
            '<label class="compare__days">' + L.days +
              '<input id="compare-days" type="number" min="1" max="90" step="1" value="' + state.days + '">' +
              '<small>' + L.daysHint + '</small></label>' +
          '</div>' +
          '<p class="compare__status" id="compare-status" role="status"></p>' +
          '<div class="compare__grid budget-rail budget-rail--results">' + chosen.map(card).join('') + '</div>' +
        '</div>' +
      '</div>';
    bind();
    update();
    syncRail();
  }

  function placeCard(d) {
    const c = d[lang()];
    const on = state.ids.indexOf(d.id) >= 0;
    return '<button type="button" class="budget-place" data-id="' + d.id + '" aria-pressed="' + on + '">' +
      '<img src="' + d.img + '" alt="' + c.name + ', ' + c.country + '">' +
      '<span class="budget-place__name">' + c.name + '</span>' +
      '<span class="budget-place__meta">' + c.daily + '</span>' +
    '</button>';
  }

  function syncRail() {
    const rail = root.querySelector('#compare-rail');
    const bar = root.querySelector('.budget-railbar span');
    if (!rail || !bar) return;
    const max = rail.scrollWidth - rail.clientWidth;
    const p = max > 0 ? rail.scrollLeft / max : 0;
    bar.style.left = (p * 70) + '%';
  }

  function card(d) {
    const L = t();
    const c = d[lang()];
    const v = valuesFor(d);
    return '<article class="compare__card" data-id="' + d.id + '">' +
      '<img class="compare__photo" src="' + d.img + '" alt="">' +
      '<h4>' + c.name + '</h4>' +
      '<p class="compare__country">' + c.country + '</p>' +
      '<dl>' +
        '<div><dt>' + L.published + '</dt><dd>' + c.daily + '</dd></div>' +
        '<div><dt>' + L.bandLabel + '</dt><dd>' + L.band[d.budget] + '</dd></div>' +
        '<div><dt>' + L.beginner + '</dt><dd>' + d.beginner + ' / 3</dd></div>' +
        '<div><dt>' + L.stayStyle + '</dt><dd>' + c.stay + '</dd></div>' +
        '<div><dt>' + L.transitEase + '</dt><dd>' + c.transit + '</dd></div>' +
      '</dl>' +
      '<p class="compare__note">' + (v.source === 'preset' ? L.preset : L.blank) + '</p>' +
      '<label>' + L.stay + '<input data-k="stay" type="number" min="0" max="10000" step="0.01" value="' + v.stay + '"></label>' +
      '<label>' + L.food + '<input data-k="food" type="number" min="0" max="10000" step="0.01" value="' + v.food + '"></label>' +
      '<label>' + L.transit + '<input data-k="transit" type="number" min="0" max="10000" step="0.01" value="' + v.transit + '"></label>' +
      '<p class="compare__total"><span>' + L.total + '</span> <b data-compare-total>—</b></p>' +
    '</article>';
  }

  function bind() {
    document.querySelectorAll('.budget-filter').forEach(btn => {
      btn.addEventListener('click', () => {
        state.filter = btn.dataset.filter;
        render();
      });
    });
    root.querySelectorAll('.budget-place').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        if (state.ids.indexOf(id) >= 0) {
          state.ids = state.ids.filter(x => x !== id);
        } else if (state.ids.length >= MAX) {
          status(t().tooMany);
          return;
        } else {
          state.ids.push(id);
        }
        render();
      });
    });
    const rail = root.querySelector('#compare-rail');
    if (rail) rail.addEventListener('scroll', syncRail, { passive: true });
    const days = root.querySelector('#compare-days');
    days.addEventListener('input', () => { state.days = days.value; update(); });
    root.querySelectorAll('.compare__card').forEach(cardEl => {
      cardEl.querySelectorAll('input[data-k]').forEach(input => {
        input.addEventListener('input', () => {
          const id = cardEl.dataset.id;
          const current = valuesFor(dest(id));
          state.edits[id] = {
            stay: cardEl.querySelector('[data-k="stay"]').value,
            food: cardEl.querySelector('[data-k="food"]').value,
            transit: cardEl.querySelector('[data-k="transit"]').value,
            source: current.source === 'preset' ? 'edited' : 'blank'
          };
          update();
        });
      });
    });
  }

  function status(msg) {
    const el = root.querySelector('#compare-status');
    if (el) el.textContent = msg || '';
  }

  function update() {
    const L = t();
    const days = parseDays(root.querySelector('#compare-days').value);
    let bad = !days.ok;
    if (state.ids.length < 2) status(L.needTwo);
    else if (!days.ok) status(L.invalid);
    else status('');

    root.querySelectorAll('.compare__card').forEach(cardEl => {
      const stay = parseCost(cardEl.querySelector('[data-k="stay"]').value);
      const food = parseCost(cardEl.querySelector('[data-k="food"]').value);
      const transit = parseCost(cardEl.querySelector('[data-k="transit"]').value);
      const out = cardEl.querySelector('[data-compare-total]');
      if (!stay.ok || !food.ok || !transit.ok || !days.ok) {
        bad = true;
        out.textContent = L.invalid;
        return;
      }
      if (stay.empty && food.empty && transit.empty) {
        out.textContent = L.none;
        return;
      }
      const nights = Math.max(0, days.n - 1);
      const total = nights * stay.n + days.n * food.n + days.n * transit.n;
      out.textContent = money(total);
    });
    if (bad && days.ok === false) status(L.invalid);
    else if (bad) status(L.invalid);
  }

  render();
  new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['data-lang', 'lang'] });
})();
