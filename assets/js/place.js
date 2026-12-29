/* place.html?id=hokkaido and guide-*.html — one full page per place: ONLY what Shiyou herself recommends,
   her photos (no captions), and ways to find and book. */
(function () {
  const root = document.documentElement;
  const L = () => (root.getAttribute('data-lang') === 'ja' ? 'ja' : 'en');
  const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const id = root.getAttribute('data-guide-id') || new URLSearchParams(location.search).get('id') || '';
  const jaPath = /^\/ja(?:\/|$)/.test(location.pathname);

  function pageHref(file) {
    if (!jaPath) return file;
    if (file === 'index.html') return '/ja/';
    return '/ja/' + file.replace(/\.html$/, '');
  }
  function asset(src) {
    if (!src || /^(?:https?:|\/|data:)/.test(src)) return src;
    return (jaPath ? '/' : '') + src;
  }

  /* URL language wins. Language buttons are handled by site-language.js. */
  root.setAttribute('data-lang', jaPath || /(?:^|\/)budget-ja(?:\.html)?$/.test(location.pathname) ? 'ja' : (root.getAttribute('data-lang') === 'ja' ? 'ja' : 'en'));
  if (jaPath) { root.setAttribute('data-lang', 'ja'); root.setAttribute('lang', 'ja'); }

  function findPlace() {
    const lists = [].concat(
      typeof EUROPE_ROUTES !== 'undefined' ? EUROPE_ROUTES : [],
      typeof ASIA_ROUTES !== 'undefined' ? ASIA_ROUTES : [],
      typeof JAPAN_PLACES !== 'undefined' ? JAPAN_PLACES : [],
      typeof JAPAN_ITINERARIES !== 'undefined' ? JAPAN_ITINERARIES : []);
    return lists.find(x => x.id === id) || (typeof EXISTING_FAVOURITE_GUIDES !== 'undefined' && Object.prototype.hasOwnProperty.call(EXISTING_FAVOURITE_GUIDES, id) ? EXISTING_FAVOURITE_GUIDES[id] : null);
  }
  const maps = q => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
  const tripadv = q => 'https://www.tripadvisor.com/Search?q=' + encodeURIComponent(q);
  const gyg = q => 'https://www.getyourguide.com/s/?q=' + encodeURIComponent(q) + '&partner_id=GZZ5QOZ&utm_medium=online_publisher&cmp=place-' + encodeURIComponent(id);
  const hwGeneric = 'https://hostelworld.prf.hn/click/camref:1011l5R6LD';
  /* Confirmed Hostelworld destination pages only. Multi-stop routes stay on the generic link. */
  const HW_DESTINATION = {
    kyoto: 'https://www.hostelworld.com/hostels/asia/japan/kyoto/',
    tokyo: 'https://www.hostelworld.com/hostels/asia/japan/tokyo/',
    osaka: 'https://www.hostelworld.com/hostels/asia/japan/osaka/',
    kobe: 'https://www.hostelworld.com/hostels/asia/japan/kobe/',
    nara: 'https://www.hostelworld.com/hostels/asia/japan/nara/',
    kanazawa: 'https://www.hostelworld.com/hostels/asia/japan/kanazawa/',
    hiroshima: 'https://www.hostelworld.com/hostels/asia/japan/hiroshima/',
    takayama: 'https://www.hostelworld.com/hostels/asia/japan/hida-takayama/',
    hakone: 'https://www.hostelworld.com/hostels/asia/japan/hakone/',
    okinawa: 'https://www.hostelworld.com/hostels/asia/japan/okinawa/',
    hokkaido: 'https://www.hostelworld.com/hostels/asia/japan/r/hokkaido/',
    chicago: 'https://www.hostelworld.com/hostels/north-america/usa/chicago/',
    siargao: 'https://www.hostelworld.com/hostels/asia/philippines/siargao-island/'
  };
  const hw = HW_DESTINATION[id]
    ? hwGeneric + '/destination:' + encodeURIComponent(HW_DESTINATION[id])
    : hwGeneric;
  const trip = 'https://www.trip.com/hotels/?Allianceid=10931222&SID=332915878&trip_sub1=place-' + encodeURIComponent(id);
  const RELATED_GUIDES = {
    alsace: ['riviera'],
    dolomites: ['riviera', 'albisola'],
    balkans: ['turkiye'],
    turkiye: ['balkans'],
    ireland: ['riviera'],
    riviera: ['alsace', 'dolomites'],
    'north-thailand': ['laos-slow', 'thai-islands'],
    'vietnam-north': ['vietnam-central'],
    'vietnam-central': ['vietnam-north', 'cambodia'],
    'laos-slow': ['north-thailand'],
    'thai-islands': ['north-thailand'],
    'bali-islands': ['east-java', 'siargao'],
    cambodia: ['vietnam-central'],
    kyoto: ['osaka', 'nara'],
    tokyo: ['hakone'],
    osaka: ['kyoto', 'kobe'],
    kobe: ['osaka'],
    nara: ['kyoto'],
    'ise-shima': ['nara'],
    hakone: ['tokyo'],
    kanazawa: ['takayama'],
    hiroshima: ['osaka'],
    takayama: ['kanazawa'],
    nagano: ['tokyo'],
    okinawa: ['kyoto'],
    hokkaido: ['jp-backpack'],
    'jp-backpack': ['kyoto', 'tokyo', 'hokkaido'],
    albisola: ['dolomites'],
    chicago: [],
    siargao: ['bali-islands'],
    'east-java': ['bali-islands']
  };

  const btn = (href, label, sponsored) => '<a class="btn btn--ghost btn--sm" href="' + esc(href) + '" target="_blank" rel="' + (sponsored ? 'noopener noreferrer sponsored' : 'noopener noreferrer') + '">' + label + '</a>';
  const localBtn = (href, label) => '<a class="btn btn--ghost btn--sm" href="' + esc(href) + '">' + label + '</a>';

  function freeGuide(p, l) {
    const d = typeof FREE_GUIDE_NOTES !== 'undefined' && FREE_GUIDE_NOTES[id];
    if (!d) return '';
    const ja = l === 'ja', ix = ja ? 1 : 0, t = (en, j) => ja ? j : en;
    const b = typeof EXISTING_BUDGET_ESTIMATES !== 'undefined' && EXISTING_BUDGET_ESTIMATES[id];
    const japan = typeof JAPAN_FREE_GUIDES !== 'undefined' && JAPAN_FREE_GUIDES.includes(id);
    const fact = (label, value) => value ? '<li class="pitem"><h3 class="pitem__t">' + esc(label) + '</h3><p class="pitem__d">' + esc(value) + '</p></li>' : '';
    const route = p[l].line || (p.stops && p.stops.join(' → ')) || '';
    const daily = b ? b[ix] + ': ' + b[2] + t(' / person / day (existing estimate; date and inclusions not confirmed). Not a quote for the full route.', '／人・日（既存の概算。調査時期・含有費用は未確認）。ルート全体の価格ではありません。') : t('No verified daily estimate yet. Check actual prices for your dates.', '確認済みの1日予算はまだありません。希望日程の実際の料金を確認してください。');
    const notes = [
      fact(t('Suggested duration', '目安の日数'), p.days ? p.days + t(' days (existing guide)', '日（既存ガイド）') : t('Choose according to your dates and activities.', '旅行日程・体験内容に合わせて決めましょう。')),
      fact(t('Season', 'おすすめの時期'), p.season ? p.season[l] : t('Check local weather and operating dates.', '現地の天候・営業日を確認してください。')),
      fact(t('Existing route', '既存の旅行ルート'), route),
      fact(t('Getting around', '交通・移動'), d[ix]),
      fact(t('Daily budget reference', '1日の予算の参考'), daily),
      fact(t('What to price separately', '別途確認する費用'), d[ix + 2] + t('. Also allow for meals, insurance and a contingency fund where relevant.', '。必要に応じて食事・保険・予備費も確保してください。'))
    ].join('');
    return '<section class="free-guide"><h2 class="pgroup">' + t('Free planning basics', '無料の旅行準備情報') + '</h2><p class="pitem__d">' + t('Editorial guidance for places already on this site; not a record of Shiyou’s spending or a current quote. Confirm dates and prices before booking.', '既存掲載地についての編集上の参考情報です。Shiyouの実際の支出記録や現在の見積額ではありません。予約前に日程・費用をご確認ください。') + '</p><ul class="pitems">' + notes + '</ul><div class="pitem__btns">' +
      (d[4] ? btn(d[4], t('Official transport / tourism information', '公式交通・観光情報')) : '') +
      (japan ? btn('https://www.japan.travel/en/guide/japan-on-a-budget/', t('Japan budget guide (JNTO)', '日本の予算ガイド（JNTO）')) : '') +
      btn('https://www.anzen.mofa.go.jp/', t('MOFA travel advice (Japanese)', '外務省海外安全情報')) +
      btn('https://www.gov.uk/foreign-travel-advice', t('FCDO travel advice (English)', '英国政府渡航情報（英語）')) +
      localBtn(pageHref('safety.html'), t('Free safety guides', '無料の安全ガイド')) +
      localBtn(pageHref('checklist.html'), t('Travel checklist', '旅行準備チェックリスト')) +
      localBtn(pageHref('budget.html'), t('Budget calculator', '予算シミュレーター')) +
      localBtn(pageHref('stays.html'), t('Stays', '宿泊施設')) +
      localBtn(pageHref('tours.html'), t('Tours', 'ツアー')) +
      relatedGuideButtons(l) +
      '</div></section>';
  }

  function relatedGuideButtons(l) {
    const ids = RELATED_GUIDES[id] || [];
    return ids.map(function (rid) {
      const related = [].concat(
        typeof EUROPE_ROUTES !== 'undefined' ? EUROPE_ROUTES : [],
        typeof ASIA_ROUTES !== 'undefined' ? ASIA_ROUTES : [],
        typeof JAPAN_PLACES !== 'undefined' ? JAPAN_PLACES : [],
        typeof JAPAN_ITINERARIES !== 'undefined' ? JAPAN_ITINERARIES : []
      ).find(function (x) { return x.id === rid; }) ||
        (typeof EXISTING_FAVOURITE_GUIDES !== 'undefined' && EXISTING_FAVOURITE_GUIDES[rid]) || null;
      if (!related) return '';
      return localBtn(pageHref('guide-' + rid + '.html'), related[l].name);
    }).join('');
  }

  function render() {
    const l = L(), p = findPlace(), body = document.getElementById('place-body');
    if (!body) return;
    if (!p) { body.innerHTML = '<p>' + (l === 'ja' ? '場所が見つかりませんでした。' : 'Place not found.') + '</p><p><a class="btn btn--ghost" href="' + pageHref('guides.html') + '">' + (l === 'ja' ? '無料ガイド一覧に戻る' : 'Browse all free guides') + '</a></p>'; return; }
    const name = p[l].name, g = (typeof PLACE_GUIDE !== 'undefined' && PLACE_GUIDE[id]) || { todo: [], note: p.note || {}, skip: {} };
    if (root.getAttribute('data-guide-id')) {
      document.title = name + (l === 'ja' ? '｜無料旅行ガイド — Shiyou Travel' : ' | Free travel guide — Shiyou Travel');
    } else {
      document.title = name + ' — Shiyou';
    }
    const img = list => '<div class="pgallery">' + list.map(s => '<img src="' + esc(asset(s)) + '" alt="" loading="lazy">').join('') + '</div>';
    const H = l === 'ja'
      ? { go: '私がおすすめする観光スポット・体験', say: 'Shiyouの旅行アドバイス', skip: '旅行のヒント', pics: '旅先で出会った景色', book: '探す・予約する', maps: 'Googleマップで見る', tours: 'ツアーを探す（GetYourGuide）', stay: 'ホステルを探す（Hostelworld）', hotel: 'ホテルを探す（Trip.com）', ta: 'TripAdvisor で見る',
          aff: 'GetYourGuide・Hostelworld・Trip.com のボタンは紹介リンクです。紹介リンクから予約が成立すると、私が収益を得る場合があります。' }
      : { go: 'Places and experiences I recommend', say: 'Shiyou’s travel advice', skip: 'Travel tips', pics: 'Scenes from my travels', book: 'Find & book', maps: 'View on Google Maps', tours: 'Find tours (GetYourGuide)', stay: 'Find hostels (Hostelworld)', hotel: 'Find hotels (Trip.com)', ta: 'See on TripAdvisor',
          aff: 'The GetYourGuide, Hostelworld and Trip.com buttons are referral links: if a booking is made through one, I may earn a commission.' };
    const picks = g.todo.length
      ? '<h2 class="pgroup">' + H.go + '</h2><ul class="pitems">' + g.todo.map(function (x) {
          const q = x.q || (name + ' ' + x.t[l]);
          return '<li class="pitem"><h3 class="pitem__t">' + esc(x.t[l]) + '</h3><div class="pitem__btns">' + btn(maps(q), H.maps) + btn(tripadv(q), 'TripAdvisor') + '</div></li>';
        }).join('') + '</ul>' : '';
    const note = (g.note && g.note[l]) ? '<h2 class="pgroup">' + H.say + '</h2><p class="pitem__d">' + esc(g.note[l]) + '</p>' : '';
    const skip = (g.skip && g.skip[l]) ? '<h2 class="pgroup">' + H.skip + '</h2><p class="pitem__d">' + esc(g.skip[l]) + '</p>' : '';
    const hero = p.img ? img([p.img]) : '';
    body.innerHTML =
      '<h1 class="display display--xl">' + esc(name) + '</h1>' +
      (g.photos && g.photos.length ? img(g.photos) : hero) + picks + note + skip +
      (g.gallery && g.gallery.length ? '<h2 class="pgroup">' + H.pics + '</h2>' + img(g.gallery) : '') +
      freeGuide(p, l) +
      '<h2 class="pgroup">' + H.book + '</h2><div class="pitem__btns">' +
        btn(maps(name), H.maps) + btn(gyg(name), H.tours, true) + btn(hw, H.stay, true) + btn(trip, H.hotel, true) + btn(tripadv(name), H.ta, false) + ((id === 'jp-backpack') ? btn('https://www.taiheiyo-ferry.co.jp/', l === 'ja' ? '太平洋フェリー公式サイト' : 'Taiheiyo Ferry (official)', false) : '') +
      '</div>' +
      '<p class="aff-note">' + H.aff + '</p>';
  }
  render();
})();
