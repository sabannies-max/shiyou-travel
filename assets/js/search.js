/* Site search — uses two pre-generated, same-origin JSON indexes. No page iframes, no tracker scripts, no query transmission. Regenerate with node scripts/build-search-index.cjs after content edits. */
(function () {
  var INDEX_FILES = ['assets/search-static.json?v=20261218travel','assets/search-dynamic.json?v=20261217p5'];
  var root = document.documentElement;
  var index = null, loading = null;

  function lang() { return root.getAttribute('data-lang') === 'ja' ? 'ja' : 'en'; }
  function norm(s) { return (s || '').replace(/\s+/g, ' ').trim(); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }

  /* ---- build the bar ---- */
  var bar = el('div', 'sitesearch');
  bar.setAttribute('role', 'search');
  bar.innerHTML =
    '<div class="container sitesearch__inner">' +
    '<label class="sitesearch__field"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>' +
    '<input type="search" class="sitesearch__input" autocomplete="off" aria-label="Search the site">' +
    '<button type="button" class="sitesearch__clear" aria-label="Clear">×</button></label>' +
    '<div class="sitesearch__panel" hidden aria-live="polite"></div></div>';
  var anchor = document.querySelector('.inspire-bar') || document.querySelector('.header');
  if (!anchor) return;
  if (anchor.classList.contains('inspire-bar')) anchor.parentNode.insertBefore(bar, anchor);
  else anchor.parentNode.insertBefore(bar, anchor.nextSibling);

  var input = bar.querySelector('input'), panel = bar.querySelector('.sitesearch__panel'), clear = bar.querySelector('.sitesearch__clear');
  function setPlaceholder() {
    const ja = lang() === 'ja';
    input.placeholder = ja ? 'サイト内を検索（例：eSIM、ホステル、京都）' : 'Search the site (e.g. eSIM, hostel, Kyoto)';
    input.setAttribute('aria-label', ja ? 'サイト内を検索' : 'Search the site');
    clear.setAttribute('aria-label', ja ? '検索をクリア' : 'Clear search');
  }
  setPlaceholder();
  new MutationObserver(function () { setPlaceholder(); run(); }).observe(root, { attributes: true, attributeFilter: ['data-lang'] });

  /* ---- fetch inert search records only; no page execution ---- */
  function unpack(r) {
    if (!Array.isArray(r) || r.length !== 8 || !/^[a-z0-9-]+\.html$/.test(r[0])) return null;
    return {page:r[0],title:r[1],id:r[2],head:!!r[3],h:{en:r[4],ja:r[5]},en:r[6],ja:r[7],low:(r[6]+' '+r[7]).toLowerCase()};
  }
  function build() {
    if (index) return Promise.resolve(index);
    if (loading) return loading;
    loading = Promise.all(INDEX_FILES.map(function (path) {
      return fetch(path).then(function (r) { if (!r.ok) throw new Error('Search index unavailable'); return r.json(); });
    })).then(function (parts) {
      index = [].concat.apply([], parts).map(unpack).filter(Boolean);
      loading = null; return index;
    }).catch(function (e) { loading = null; throw e; });
    return loading;
  }

  /* ---- search + render ---- */
  function highlight(parent, text, terms) {
    var low = text.toLowerCase(), pos = 0, hits = [];
    terms.forEach(function (t) { var i = low.indexOf(t); if (i > -1) hits.push([i, i + t.length]); });
    hits.sort(function (a, b) { return a[0] - b[0]; });
    hits.forEach(function (h) {
      if (h[0] < pos) return;
      parent.appendChild(document.createTextNode(text.slice(pos, h[0])));
      parent.appendChild(el('mark', '', text.slice(h[0], h[1])));
      pos = h[1];
    });
    parent.appendChild(document.createTextNode(text.slice(pos)));
  }
  function snippet(text, terms) {
    if (text.length <= 140) return text;
    var low = text.toLowerCase(), at = -1;
    terms.forEach(function (t) { var i = low.indexOf(t); if (i > -1 && (at < 0 || i < at)) at = i; });
    var s = Math.max(0, at - 40);
    return (s ? '… ' : '') + text.slice(s, s + 140) + ' …';
  }
  var timer;
  function run() {
    var q = input.value.trim().toLowerCase();
    clear.style.display = q ? 'block' : 'none';
    if (!q) { panel.hidden = true; panel.textContent = ''; return; }
    panel.hidden = false;
    if (!index) { panel.textContent = lang() === 'ja' ? '読み込み中…' : 'Loading…'; }
    build().then(function () {
      if (input.value.trim().toLowerCase() !== q) return;
      var terms = q.split(/\s+/), L = lang();
      var hits = [];
      index.forEach(function (b) {
        for (var i = 0; i < terms.length; i++) if (b.low.indexOf(terms[i]) < 0) return;
        hits.push({ b: b, s: (b.head ? 3 : 0) + (b[L].toLowerCase().indexOf(q) > -1 ? 2 : 0) + (b.page === 'index.html' ? 0 : 0.5) });
      });
      hits.sort(function (a, b) { return b.s - a.s; });
      panel.textContent = '';
      if (!hits.length) { panel.appendChild(el('p', 'sitesearch__none', L === 'ja' ? '見つかりませんでした。別の言葉で試してみてください。' : 'Nothing found. Try another word.')); return; }
      hits.slice(0, 24).forEach(function (h) {
        var b = h.b;
        var a = el('a', 'sitesearch__hit');
        a.href = b.page + (b.id ? '#' + b.id : '');
        var top = el('span', 'sitesearch__where', b.title + (b.h[L] && !b.head ? ' › ' + b.h[L] : ''));
        var txt = el('span', 'sitesearch__text');
        highlight(txt, snippet(b[L], terms), terms);
        a.appendChild(top); a.appendChild(txt); panel.appendChild(a);
      });
      if (hits.length > 24) panel.appendChild(el('p', 'sitesearch__none', (L === 'ja' ? 'ほかにも ' : 'Plus ') + (hits.length - 24) + (L === 'ja' ? ' 件あります。言葉を足して絞ってください。' : ' more — add a word to narrow it down.')));
    }).catch(function () { if (input.value.trim().toLowerCase() === q) panel.textContent = lang() === 'ja' ? '検索データを読み込めませんでした。もう一度お試しください。' : 'Could not load search. Please try again.'; });
  }
  input.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(run, 150); });
  clear.addEventListener('click', function () { input.value = ''; run(); input.focus(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { panel.hidden = true; }
    if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); input.focus(); }
  });
  document.addEventListener('click', function (e) { if (!bar.contains(e.target)) panel.hidden = true; });
  input.addEventListener('focus', function () { if (input.value.trim()) run(); });
})();
