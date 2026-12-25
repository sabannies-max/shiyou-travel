/* recommend.html — country → city boxes, each with her photo cards and a light line. */
(function () {
  const root = document.documentElement;
  const L = () => (root.getAttribute('data-lang') === 'ja' ? 'ja' : 'en');
  const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  let country = '';

  function setLang(l) {
    root.setAttribute('data-lang', l); root.setAttribute('lang', l === 'ja' ? 'ja' : 'en');
    try { localStorage.setItem('shiyou-lang', l); } catch (e) {}
    document.querySelectorAll('.lang__btn').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
    render();
  }
  document.querySelectorAll('.lang__btn').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  try { const s = localStorage.getItem('shiyou-lang'); if (s === 'ja' || s === 'en') { root.setAttribute('data-lang', s); root.setAttribute('lang', s === 'ja' ? 'ja' : 'en'); document.querySelectorAll('.lang__btn').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === s))); } } catch (e) {}

  const maps = q => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
  const tripadv = q => 'https://www.tripadvisor.com/Search?q=' + encodeURIComponent(q);
  const btn = (href, label) => '<a class="btn btn--ghost btn--sm" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">' + label + '</a>';

  function render() {
    const l = L();
    const countries = []; RECS.forEach(r => { if (countries.indexOf(r.country.ja) < 0) countries.push(r.country.ja); });
    if (!country) country = countries[0];
    document.getElementById('rec-countries').innerHTML = countries.map(c => {
      const name = RECS.find(r => r.country.ja === c).country[l];
      return '<button type="button" class="tour-chip" data-c="' + esc(c) + '" aria-pressed="' + (c === country) + '">' + esc(name) + '</button>';
    }).join('');
    document.getElementById('rec-body').innerHTML = RECS.filter(r => r.country.ja === country).map(function (r) {
      return '<details class="more rbox" open><summary>' + esc(r.city[l]) + ' (' + r.items.length + ')</summary><div class="rgrid">' +
        r.items.map(function (x) {
          return '<article class="rcard"><img src="' + esc(x.p) + '" alt="' + esc(x.t[l]) + '" loading="lazy"><p class="rcard__d">' + esc(x.d[l]) + '</p><div class="pitem__btns">' +
            (x.q ? btn(maps(x.q), l === 'ja' ? 'Google マップで探す' : 'Find on Google Maps') + btn(tripadv(x.q), 'TripAdvisor') : '') + (x.link ? btn(x.link.url, x.link[l]) : '') + '</div></article>';
        }).join('') + '</div></details>';
    }).join('');
  }
  document.getElementById('rec-countries').addEventListener('click', e => { const b = e.target.closest('.tour-chip'); if (b) { country = b.dataset.c; render(); } });
  render();
})();
