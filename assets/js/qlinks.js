/* Floating "Quick links" pill on every page. "Find your destination" is always the
   first link, so the Destination Finder is one tap away from anywhere. */
(function () {
  if (document.getElementById('qlinks')) return;
  var home = /(^|\/)(index\.html)?$/.test(location.pathname);
  var f = home ? '#finder' : 'index.html#finder';
  var items = [
    [f, 'Find your destination', '行き先を診断する', true],
    ['recommend.html', 'My picks', '私のおすすめ'],
    ['shop.html', 'Get ready', '準備する'],
    ['stays.html', 'Stays', '宿'],
    ['guides.html', 'Free guides', '無料旅行ガイド'],
    ['safety.html', 'Safety & emergencies', '安全・緊急情報'],
    ['notes.html', 'The Notebook', 'ノート']
  ];
  var q = document.createElement('div');
  q.className = 'qlinks'; q.id = 'qlinks';
  q.innerHTML = '<button class="qlinks__btn" type="button" aria-expanded="false" aria-controls="qlinks-panel"><span class="en">Quick links</span><span class="ja">クイックリンク</span></button>' +
    '<nav class="qlinks__panel" id="qlinks-panel" aria-label="Quick links" hidden>' +
    items.map(function (i) {
      return '<a href="' + i[0] + '"' + (i[3] ? ' class="qlinks__main"' : '') + '><span class="en">' + i[1] + '</span><span class="ja">' + i[2] + '</span></a>';
    }).join('') + '</nav>';
  document.body.appendChild(q);
  var b = q.querySelector('button'), p = q.querySelector('nav');
  b.addEventListener('click', function () { var o = p.hidden; p.hidden = !o; b.setAttribute('aria-expanded', String(o)); });
  p.addEventListener('click', function () { p.hidden = true; b.setAttribute('aria-expanded', 'false'); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { p.hidden = true; b.setAttribute('aria-expanded', 'false'); } });
})();
