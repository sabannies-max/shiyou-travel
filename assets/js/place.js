/* place.html?id=hokkaido — one full page per place: ONLY what Shiyou herself recommends,
   her photos (no captions), and ways to find and book. */
(function () {
  const root = document.documentElement;
  const L = () => (root.getAttribute('data-lang') === 'ja' ? 'ja' : 'en');
  const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const id = new URLSearchParams(location.search).get('id') || '';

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
    return lists.find(x => x.id === id);
  }
  const maps = q => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
  const tripadv = q => 'https://www.tripadvisor.com/Search?q=' + encodeURIComponent(q);
  const gyg = q => 'https://www.getyourguide.com/s/?q=' + encodeURIComponent(q) + '&partner_id=GZZ5QOZ&utm_medium=online_publisher&cmp=place-' + encodeURIComponent(id);
  const hw = q => 'https://hostelworld.prf.hn/click/camref:1011l5R6LD/destination:' + encodeURIComponent('https://www.hostelworld.com/s?q=' + q + '&type=city');
  const trip = 'https://www.trip.com/hotels/?Allianceid=10931222&SID=332915878&trip_sub1=place-' + encodeURIComponent(id);

  const btn = (href, label, sponsored) => '<a class="btn btn--ghost btn--sm" href="' + esc(href) + '" target="_blank" rel="' + (sponsored ? 'noopener noreferrer sponsored' : 'noopener noreferrer') + '">' + label + '</a>';

  function render() {
    const l = L(), p = findPlace(), body = document.getElementById('place-body');
    if (!p) { body.innerHTML = '<p>' + (l === 'ja' ? '場所が見つかりませんでした。' : 'Place not found.') + '</p>'; return; }
    const name = p[l].name, g = (typeof PLACE_GUIDE !== 'undefined' && PLACE_GUIDE[id]) || { todo: [], note: {}, skip: {} };
    document.title = name + ' — Shiyou';
    const img = list => '<div class="pgallery">' + list.map(s => '<img src="' + esc(s) + '" alt="" loading="lazy">').join('') + '</div>';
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
    body.innerHTML =
      '<h1 class="display display--xl">' + esc(name) + '</h1>' +
      (g.photos && g.photos.length ? img(g.photos) : '') + picks + note + skip +
      (g.gallery && g.gallery.length ? '<h2 class="pgroup">' + H.pics + '</h2>' + img(g.gallery) : '') +
      '<h2 class="pgroup">' + H.book + '</h2><div class="pitem__btns">' +
        btn(maps(name), H.maps) + btn(gyg(name), H.tours, true) + btn(hw(name), H.stay, true) + btn(trip, H.hotel, true) + btn(tripadv(name), H.ta, false) + ((id === 'jp-backpack') ? btn('https://www.taiheiyo-ferry.co.jp/', l === 'ja' ? '太平洋フェリー公式サイト' : 'Taiheiyo Ferry (official)', false) : '') +
      '</div>' +
      '<p class="aff-note">' + H.aff + '</p>';
  }
  render();
})();
