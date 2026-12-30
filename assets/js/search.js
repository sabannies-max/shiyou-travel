/* Site search — sits under the header on every page.
   On first use it loads each page into a hidden sandboxed frame (so cards drawn
   by the page scripts are included), collects the text in both languages and
   searches that in the browser. Nothing is sent anywhere. */
(function () {
  var PAGES = ['index.html','finder.html','shop.html','checklist.html','plan.html','map.html','stays.html','tours.html','notes.html','about.html','/airlines','backpacking.html','discounts.html','recommend.html','inspire.html','safety.html','budget.html','saved.html','guides.html','life-change.html','enter-2027.html'];
  var BLOCKS = 'h1,h2,h3,h4,p,li,td,summary,dt,dd,figcaption,.stay-card__name';
  var SKIP = 'header,nav,footer,script,style,.inspire-bar,.skip-link,.sitesearch,svg';
  var root = document.documentElement;
  var index = null, loading = null;

  function lang() { return root.getAttribute('data-lang') === 'ja' ? 'ja' : 'en'; }
  function norm(s) { return (s || '').replace(/\s+/g, ' ').trim(); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }

  /* ---- build the bar ---- */
  var bar = document.querySelector('.sitesearch');
  if (!bar) {
    bar = el('div', 'sitesearch');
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
  }

  var input = bar.querySelector('input'), panel = bar.querySelector('.sitesearch__panel'), clear = bar.querySelector('.sitesearch__clear');
  function setPlaceholder() {
    input.placeholder = lang() === 'ja' ? 'サイト内を検索（例：eSIM、ホステル、京都）' : 'Search the site (e.g. eSIM, hostel, Kyoto)';
    input.setAttribute('aria-label',lang()==='ja'?'サイト内を検索':'Search the site');
    clear.setAttribute('aria-label',lang()==='ja'?'検索語を消去':'Clear search');
  }
  setPlaceholder();
  new MutationObserver(function () { setPlaceholder(); run(); }).observe(root, { attributes: true, attributeFilter: ['data-lang'] });

  /* ---- collect text from one rendered page ---- */
  function langText(node, l) {
    var spans = node.querySelectorAll('.' + l);
    if (!spans.length) return node.querySelector('.en,.ja') ? '' : norm(node.textContent);
    var out = [];
    spans.forEach(function (s) { if (!s.parentNode.closest('.' + l)) out.push(norm(s.textContent)); });
    return norm(out.join(' '));
  }
  function collect(doc, page) {
    var titleNode=doc.querySelector('title');
    var title={en:norm(((titleNode&&titleNode.dataset.titleEn)||doc.title||'').split(/ [—-] /)[0])||page,ja:norm(((titleNode&&titleNode.dataset.titleJa)||doc.title||'').split(/ [—-] /)[0])||page};
    var out = [], seen = {}, heading = { en: '', ja: '' };
    doc.querySelectorAll(BLOCKS).forEach(function (n) {
      if (n.closest(SKIP) || n.querySelector(BLOCKS)) return;
      var en = langText(n, 'en'), ja = langText(n, 'ja');
      if (!en && !ja) return;
      if (!en) en = ja; if (!ja) ja = en;
      var isHead = /^H[1-4]$/.test(n.tagName);
      if (isHead) heading = { en: en, ja: ja };
      var sec = n.closest('[id]');
      var key = page + '|' + en + '|' + ja;
      if (seen[key]) return; seen[key] = 1;
      out.push({ page: page, title: title, id: sec ? sec.id : '', head: isHead, h: { en: heading.en, ja: heading.ja }, en: en, ja: ja, low: (en + ' ' + ja).toLowerCase() });
    });
    return out;
  }
  function loadPage(page) {
    return fetch(page, { cache: 'no-cache' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (html) {
      if (!html) return [];
      html = html.replace(/<script[^>]*(emrldtp|travelpayouts|search\.js|nowprocket)[^>]*>[\s\S]*?<\/script>/gi, '')
                 .replace(/<img[^>]*>/gi, '').replace(/<link[^>]*>/gi, '');
      html = html.replace(/<head([^>]*)>/i, '<head$1><base href="' + new URL('.', location.href).href + '">');
      return new Promise(function (resolve) {
        var f = document.createElement('iframe');
        f.setAttribute('sandbox', 'allow-same-origin allow-scripts');
        f.setAttribute('aria-hidden', 'true'); f.tabIndex = -1;
        f.style.cssText = 'position:absolute;left:-9999px;width:1000px;height:600px;border:0;visibility:hidden';
        var done = false;
        function finish() {
          if (done) return; done = true;
          var res = []; try { res = collect(f.contentDocument, page); } catch (e) {}
          f.remove(); resolve(res);
        }
        f.onload = function () { setTimeout(finish, 700); };
        setTimeout(finish, 6000);
        f.srcdoc = html;
        document.body.appendChild(f);
      });
    }).catch(function () { return []; });
  }
  function build() {
    if (index) return Promise.resolve(index);
    if (loading) return loading;
    loading = Promise.all(PAGES.map(loadPage)).then(function (all) {
      index = [].concat.apply([], all);
      function tool(page, id, en, ja) {
        index.unshift({ page: page, id: id, en: en, ja: ja, low: (en + ' ' + ja).toLowerCase(),
          title: { en: 'Trip planner', ja: '旅行計画' }, h: { en: '', ja: '' }, head: true });
      }
      tool('budget.html', '', 'Travel budget calculator · flights, stays and daily costs', '旅行予算シミュレーター・航空券・宿泊・旅費');
      tool('saved.html', '', 'Saved places · save and compare destinations', '保存リスト・保存した旅先・お気に入り・旅行比較');
      tool('guides.html', '', 'Free travel guides · destination guides', '無料旅行ガイド・行き先ガイド');
      tool('life-change.html', '', 'How I changed myself · journal prompts', '私が自分を変えるためにしたこと・自分への質問');
      tool('enter-2027.html', '', 'Enter 2027 with intention · New Year journal guide', '意志を持って2027年を始める・新年のジャーナルガイド');
      return index;
    });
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
        a.href = (b.page === 'budget.html' && L === 'ja' ? ( /^\/ja(?:\/|$)/.test(location.pathname) ? '/ja/budget' : 'budget-ja.html') : b.page) + (b.id ? '#' + b.id : '');
        var top = el('span', 'sitesearch__where', b.title[L] + (b.h[L] && !b.head ? ' › ' + b.h[L] : ''));
        var txt = el('span', 'sitesearch__text');
        highlight(txt, snippet(b[L], terms), terms);
        a.appendChild(top); a.appendChild(txt); panel.appendChild(a);
      });
      if (hits.length > 24) panel.appendChild(el('p', 'sitesearch__none', (L === 'ja' ? 'ほかにも ' : 'Plus ') + (hits.length - 24) + (L === 'ja' ? ' 件あります。言葉を足して絞ってください。' : ' more — add a word to narrow it down.')));
    });
  }
  input.addEventListener('focus', function () { build(); });
  input.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(run, 150); });
  clear.addEventListener('click', function () { input.value = ''; run(); input.focus(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { panel.hidden = true; }
    if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); input.focus(); }
  });
  document.addEventListener('click', function (e) { if (!bar.contains(e.target)) panel.hidden = true; });
  input.addEventListener('focus', function () { if (input.value.trim()) run(); });
})();
