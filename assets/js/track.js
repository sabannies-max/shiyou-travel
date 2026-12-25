/* Analytics events (Umami — no cookies, nothing personal). Page views are counted
   by Umami itself; this adds the clicks the business plan measures. The destination
   quiz sends its own finder-start / finder-complete events from main.js.
   Events: affiliate-click {partner, page, item?} · waitlist-click · email-click */
(function () {
  /* a link counts as affiliate when it carries one of her partner markers */
  var AFF = /Allianceid=|prf\.hn|partner_id=|tag=shiyou|link\.amazon|\.tp\.st|tp\.media|travelpayouts\.com|[?&]referenceID=26503728(?:&|$)|wise\.com\/invite/i;

  function send(name, data) {
    try { if (window.umami && typeof window.umami.track === 'function') window.umami.track(name, data); } catch (e) { /* never block a click */ }
  }
  function page() { return location.pathname.replace(/^\//, '') || 'index.html'; }

  function onClick(e) {
    if (e.type === 'auxclick' && e.button !== 1) return;
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (/^mailto:/i.test(href)) {
      send(/membership/i.test(href) ? 'waitlist-click' : 'email-click', { page: page() });
      return;
    }
    if (AFF.test(href) || /(?:^|\s)sponsored(?:\s|$)/i.test(a.getAttribute('rel') || '')) {
      var host = '';
      try { host = new URL(href, location.href).hostname.replace(/^www\./, ''); } catch (err) { /* keep empty */ }
      var data = { partner: host, page: page() };
      // A stable public card ID identifies the placement, not the visitor.
      var card = a.closest('.stay-card[id], .tour[id], .airline-card[id], .deal-card[id], .social-card[id]');
      if (card && /^(stay|tour|airline|discount|experience|shop)-[a-z0-9-]+$/.test(card.id)) data.item = card.id;
      send('affiliate-click', data);
    }
  }
  document.addEventListener('click', onClick, true);
  document.addEventListener('auxclick', onClick, true);
})();
