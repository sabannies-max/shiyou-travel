/* place.html?id=hokkaido — one full page per place: ONLY what Shiyou herself recommends,
   her photos (no captions), and ways to find and book. */
(function () {
  const root = document.documentElement;
  const L = () => (root.getAttribute('data-lang') === 'ja' ? 'ja' : 'en');
  const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const id = root.getAttribute('data-guide-id') || new URLSearchParams(location.search).get('id') || '';

  /* language buttons (this page has no other script that handles them) */
  function setLang(l) {
    root.setAttribute('data-lang', l); root.setAttribute('lang', l === 'ja' ? 'ja' : 'en');
    try { localStorage.setItem('shiyou-lang', l); } catch (e) {}
    document.querySelectorAll('.lang__btn').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
    render();
  }
  document.querySelectorAll('.lang__btn').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  try { const saved = localStorage.getItem('shiyou-lang'); if (saved === 'ja' || saved === 'en') { root.setAttribute('data-lang', saved); root.setAttribute('lang', saved === 'ja' ? 'ja' : 'en'); document.querySelectorAll('.lang__btn').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === saved))); } } catch (e) {}

  function findPlace() {
    const lists = [].concat(
      typeof EUROPE_ROUTES !== 'undefined' ? EUROPE_ROUTES : [],
      typeof ASIA_ROUTES !== 'undefined' ? ASIA_ROUTES : [],
      typeof JAPAN_PLACES !== 'undefined' ? JAPAN_PLACES : [],
      typeof JAPAN_ITINERARIES !== 'undefined' ? JAPAN_ITINERARIES : []);
    return lists.find(x => x.id === id) || (typeof EXISTING_FAVOURITE_GUIDES !== 'undefined' && Object.prototype.hasOwnProperty.call(EXISTING_FAVOURITE_GUIDES,id) ? EXISTING_FAVOURITE_GUIDES[id] : null);
  }
  const maps = q => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
  const tripadv = q => 'https://www.tripadvisor.com/Search?q=' + encodeURIComponent(q);
  const gyg = q => 'https://www.getyourguide.com/s/?q=' + encodeURIComponent(q) + '&partner_id=GZZ5QOZ&utm_medium=online_publisher&cmp=place-' + encodeURIComponent(id);
  const hw = 'https://hostelworld.prf.hn/click/camref:1011l5R6LD'; // verified existing affiliate landing page; old city search redirects to 404
  const trip = 'https://www.trip.com/hotels/?Allianceid=10931222&SID=332915878&trip_sub1=place-' + encodeURIComponent(id);

  const btn = (href, label, sponsored) => '<a class="btn btn--ghost btn--sm" href="' + esc(href) + '" target="_blank" rel="' + (sponsored ? 'noopener sponsored' : 'noopener') + '">' + label + '</a>';

  /* Editorial planning info is separate from personal notes. */
  function freeGuide(p, l) {
    const d = typeof FREE_GUIDE_NOTES !== 'undefined' && FREE_GUIDE_NOTES[id];
    if (!d) return '';
    const ja = l === 'ja', ix = ja ? 1 : 0, t = (en,j) => ja ? j : en;
    const b = typeof EXISTING_BUDGET_ESTIMATES !== 'undefined' && EXISTING_BUDGET_ESTIMATES[id];
    const japan = typeof JAPAN_FREE_GUIDES !== 'undefined' && JAPAN_FREE_GUIDES.includes(id);
    const fact = (label, value) => value ? '<li class="pitem"><h3 class="pitem__t">' + esc(label) + '</h3><p class="pitem__d">' + esc(value) + '</p></li>' : '';
    const route = p[l].line || (p.stops && p.stops.join(' → ')) || '';
    const daily = b ? b[ix] + ': ' + b[2] + t(' / person / day (existing estimate; date and inclusions not confirmed). Not a quote for the full route.', '／人・日（既存の概算。調査時期・含有費用は未確認）。ルート全体の価格ではありません。') : t('No verified daily estimate yet. Check actual prices for your dates.', '確認済みの1日予算はまだありません。希望日程の実際の料金を確認してください。');
    const notes = [
      fact(t('Suggested duration','目安の日数'), p.days ? p.days + t(' days (existing guide)','日（既存ガイド）') : t('Choose according to your dates and activities.','旅行日程・体験内容に合わせて決めましょう。')),
      fact(t('Season','おすすめの時期'), p.season ? p.season[l] : t('Check local weather and operating dates.','現地の天候・営業日を確認してください。')),
      fact(t('Existing route','既存の旅行ルート'),route),
      fact(t('Getting around','交通・移動'),d[ix]),
      fact(t('Daily budget reference','1日の予算の参考'),daily),
      fact(t('What to price separately','別途確認する費用'),d[ix+2]+t('. Also allow for meals, insurance and a contingency fund where relevant.','。必要に応じて食事・保険・予備費も確保してください。'))
    ].join('');
    return '<section class="free-guide"><h2 class="pgroup">'+t('Free planning basics','無料の旅行準備情報')+'</h2><p class="pitem__d">'+t('Editorial guidance for places already on this site; not a record of Shiyou’s spending or a current quote. Confirm dates and prices before booking.','既存掲載地についての編集上の参考情報です。Shiyouの実際の支出記録や現在の見積額ではありません。予約前に日程・費用をご確認ください。')+'</p><ul class="pitems">'+notes+'</ul><div class="pitem__btns">'+
      (d[4]?btn(d[4],t('Official transport / tourism information','公式交通・観光情報')):'')+
      (japan?btn('https://www.japan.travel/en/guide/japan-on-a-budget/',t('Japan budget guide (JNTO)','日本の予算ガイド（JNTO）')):'')+
      btn('https://www.anzen.mofa.go.jp/',t('MOFA travel advice (Japanese)','外務省海外安全情報'))+
      btn('https://www.gov.uk/foreign-travel-advice',t('FCDO travel advice (English)','英国政府渡航情報（英語）'))+
      '<a class="btn btn--ghost btn--sm" href="safety.html">'+t('Free safety guides','無料の安全ガイド')+'</a><a class="btn btn--ghost btn--sm" href="shop.html">'+t('Travel checklist','旅行準備チェックリスト')+'</a><a class="btn btn--ghost btn--sm" href="stays.html">'+t('Stays','宿泊施設')+'</a><a class="btn btn--ghost btn--sm" href="tours.html">'+t('Tours','ツアー')+'</a></div></section>';
  }

  function render() {
    const l = L(), p = findPlace(), body = document.getElementById('place-body');
    if (!p) {
      document.title = l === 'ja' ? '旅行ガイドが見つかりません — Shiyou Travel' : 'Guide not found — Shiyou Travel';
      const robots = document.createElement('meta'); robots.name = 'robots'; robots.content = 'noindex'; if (!document.querySelector('meta[name="robots"]')) document.head.appendChild(robots);
      body.innerHTML = '<p>' + (l === 'ja' ? '場所が見つかりませんでした。' : 'Place not found.') + '</p><a class="btn btn--ghost" href="guides.html">' + (l === 'ja' ? '無料ガイド一覧に戻る' : 'Browse all free guides') + '</a>'; return;
    }
    const name = p[l].name;
    // Search using an existing route stop or city, not a translated route title.
    const bookingQuery = (p.stops && p.stops[0]) || p.mapCity || (p.map && p.map.stops && p.map.stops[0] && p.map.stops[0].en) || p.en.name;
    const g = (typeof PLACE_GUIDE !== 'undefined' && PLACE_GUIDE[id]) || { todo: [], note: {}, skip: {} };
    document.title = name + (l === 'ja' ? '｜無料旅行ガイド・移動・予算 — Shiyou Travel' : ' | Free travel guide, transport & budget — Shiyou Travel');
    const desc = name + (l === 'ja' ? 'の無料旅行ガイド。既存のおすすめ、写真、交通、予算の参考、安全情報を掲載。' : ': free bilingual travel guide with existing recommendations, photos, transport, budget references and safety information.');
    const meta = (key, val, attr) => { let node = document.querySelector('meta[' + attr + '="' + key + '"]'); if (!node) { node = document.createElement('meta'); node.setAttribute(attr,key); document.head.appendChild(node); } node.content = val; };
    const url = 'https://shiyou-otake.netlify.app/guide-' + encodeURIComponent(id) + '.html';
    let canonical = document.querySelector('link[rel="canonical"]'); if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical); } canonical.href = url;
    meta('description',desc,'name'); meta('og:title',document.title,'property'); meta('og:description',desc,'property'); meta('og:url',url,'property');
    const img = list => '<div class="pgallery">' + list.map(s => '<img src="' + esc(s) + '" alt="" loading="lazy">').join('') + '</div>';
    const H = l === 'ja'
      ? { go: '私のおすすめ', say: '私からひとこと', skip: 'これはやめておいて', pics: '私の写真', book: '探す・予約する', maps: 'Google マップで探す', tours: 'ツアーを探す（GetYourGuide）', stay: 'ホステル一覧（Hostelworld）', hotel: 'ホテルを探す（Trip.com）', ta: 'TripAdvisor で見る',
          aff: 'GetYourGuide・Hostelworld・Trip.com のボタンは紹介リンクです。紹介リンクから予約が成立すると、私が収益を得る場合があります。' }
      : { go: 'My picks', say: 'What I would tell you', skip: 'Skip this', pics: 'My photos', book: 'Find & book', maps: 'Find on Google Maps', tours: 'Find tours (GetYourGuide)', stay: 'Browse hostels (Hostelworld)', hotel: 'Find hotels (Trip.com)', ta: 'See on TripAdvisor',
          aff: 'The GetYourGuide, Hostelworld and Trip.com buttons are referral links: if a booking is made through one, I may earn a commission.' };
    const picks = g.todo.length
      ? '<h2 class="pgroup">' + H.go + '</h2><ul class="pitems">' + g.todo.map(function (x) {
          const q = x.q || (name + ' ' + x.t[l]);
          return '<li class="pitem"><h3 class="pitem__t">' + esc(x.t[l]) + '</h3><div class="pitem__btns">' + btn(maps(q), H.maps) + btn(tripadv(q), 'TripAdvisor') + '</div></li>';
        }).join('') + '</ul>' : '';
    const note = (g.note && g.note[l]) ? '<h2 class="pgroup">' + H.say + '</h2><p class="pitem__d">' + esc(g.note[l]) + '</p>' : '';
    const skip = (g.skip && g.skip[l]) ? '<h2 class="pgroup">' + H.skip + '</h2><p class="pitem__d">' + esc(g.skip[l]) + '</p>' : '';
    body.innerHTML =
      '<h1 class="display display--xl">' + esc(name) + '</h1><p class="label">' + (l === 'ja' ? '無料ガイド・登録不要' : 'Free guide · No account needed') + '</p><p><a class="btn btn--ghost btn--sm" href="#find-book">' + (l === 'ja' ? '予約・料金を探す ↓' : 'Find & book ↓') + '</a></p>' +
      (g.photos && g.photos.length ? img(g.photos) : p.img ? img([p.img]) : '') + (p.note ? '<h2 class="pgroup">' + (l === 'ja' ? '既存サイトの紹介文' : 'From the existing site') + '</h2><p class="pitem__d">' + esc(p.note[l]) + '</p>' : '') + picks + note + skip + freeGuide(p, l) +
      (g.gallery && g.gallery.length ? '<h2 class="pgroup">' + H.pics + '</h2>' + img(g.gallery) : '') +
      '<section id="find-book"><h2 class="pgroup">' + H.book + '</h2><p class="aff-note">' + H.aff + '</p><p class="pitem__d">' + (l === 'ja' ? '旅行ガイドは無料です。予約・購入は外部サイトで行い、料金・空き状況は各サービスで確認してください。' : 'The guide is free. Book or buy directly with each provider and confirm its current prices and availability.') + '</p><div class="pitem__btns">' +
        btn(maps(name), H.maps) + btn(gyg(bookingQuery), H.tours, true) + btn(hw, H.stay, true) + btn(trip, H.hotel, true) + btn(tripadv(name), H.ta, false) + ((id === 'jp-backpack') ? btn('https://www.taiheiyo-ferry.co.jp/', l === 'ja' ? '太平洋フェリー公式サイト' : 'Taiheiyo Ferry (official)', false) : '') +
      '</div>' +
      '<p class="pitem__d">' + (l === 'ja' ? '宿泊施設のおすすめ・ツアー・航空券などの準備情報も無料で確認できます。' : 'Browse the existing stay recommendations, tour picks and trip preparation resources for free.') + '</p><div class="pitem__btns"><a class="btn btn--ghost btn--sm" href="stays.html">' + (l === 'ja' ? '宿泊施設' : 'Stays') + '</a><a class="btn btn--ghost btn--sm" href="tours.html">' + (l === 'ja' ? 'ツアー' : 'Tours') + '</a><a class="btn btn--ghost btn--sm" href="shop.html#step-2">' + (l === 'ja' ? '航空券・旅行準備' : 'Flights & travel preparation') + '</a></div></section>';
  }
  render();
})();
