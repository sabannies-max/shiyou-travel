/* ADHD-friendly text: a long paragraph shows its first sentence, and the rest
   sits behind a "詳しく見る / Read more" button. No words are changed or
   dropped — it only folds what is already written. */
(function () {
  var MAX = { en: 150, ja: 80 };
  var SKIP = 'header,nav,footer,details,summary,.sitesearch,.inspire-bar,.vfilm,.lang,button,.btn,.more,[data-no-fold]';

  function balanced(html) {
    var tags = ['a', 'strong', 'em', 'b', 'i', 'span'];
    for (var i = 0; i < tags.length; i++) {
      var o = (html.match(new RegExp('<' + tags[i] + '[\\s>]', 'gi')) || []).length;
      var c = (html.match(new RegExp('</' + tags[i] + '>', 'gi')) || []).length;
      if (o !== c) return false;
    }
    return true;
  }
  /* index just after the first sentence end that keeps the tags balanced */
  function cut(html, l) {
    var re = l === 'ja' ? /[。！？]|<br\s*\/?>/gi : /[.!?](?=\s)/g, m;
    while ((m = re.exec(html))) {
      var at = m.index + m[0].length;
      if (l === 'ja') while (html.charAt(at) === '」' || html.charAt(at) === '）') at++;
      if (balanced(html.slice(0, at)) && html.slice(at).replace(/<[^>]+>/g, '').trim().length > 12) return at;
    }
    return -1;
  }

  function fold() {
    document.querySelectorAll('p').forEach(function (p) {
      if (p.closest(SKIP) || p.dataset.folded) return;
      var en = p.querySelector(':scope > .en'), ja = p.querySelector(':scope > .ja');
      if (!en && !ja) return;
      var needs = [];
      [['en', en], ['ja', ja]].forEach(function (x) {
        if (x[1] && x[1].textContent.trim().length > MAX[x[0]]) needs.push(x);
      });
      if (!needs.length) return;
      var restEn = '', restJa = '', did = false;
      [['en', en], ['ja', ja]].forEach(function (x) {
        var l = x[0], node = x[1];
        if (!node) return;
        var html = node.innerHTML, at = cut(html, l);
        if (at < 0 || node.textContent.trim().length <= MAX[l]) return;
        node.innerHTML = html.slice(0, at);
        if (l === 'en') restEn = html.slice(at).trim(); else restJa = html.slice(at).trim();
        did = true;
      });
      if (!did) return;
      var d = document.createElement('details');
      d.className = 'more';
      d.innerHTML = '<summary><span class="en">Read more</span><span class="ja">詳しく見る</span></summary>' +
        '<p>' + (restEn ? '<span class="en">' + restEn + '</span>' : '') + (restJa ? '<span class="ja">' + restJa + '</span>' : '') + '</p>';
      p.dataset.folded = '1';
      p.parentNode.insertBefore(d, p.nextSibling);
    });
  }

  function start() { fold(); setTimeout(fold, 1200); setTimeout(fold, 3500); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
