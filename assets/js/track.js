/* Analytics events (Umami — no cookies, nothing personal). Page views are counted
   by Umami itself; this adds the clicks the business plan measures. The destination
   quiz sends its own finder-start / finder-complete events from main.js.
   Events: affiliate-click {partner, page} · waitlist-click · email-click */
(function () {
  /* a link counts as affiliate when it carries one of her partner markers */
  var AFF = /Allianceid=|prf\.hn|partner_id=|tag=shiyou|\.tp\.st|safetywing\.com|wise\.com\/invite/i;

  function send(name, data) {
    try { if (window.umami && typeof window.umami.track === 'function') window.umami.track(name, data); } catch (e) { /* never block a click */ }
  }
  function page() { return location.pathname.replace(/^\//, '') || 'index.html'; }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (/^mailto:/i.test(href)) {
      send(/membership/i.test(href) ? 'waitlist-click' : 'email-click', { page: page() });
      return;
    }
    if (/amazon\.com\/dp\/B0HWPC1G34/i.test(href)) { send('journal-click', {page:page()}); }
    if (AFF.test(href)) {
      var host = '';
      try { host = new URL(href, location.href).hostname.replace(/^www\./, ''); } catch (err) { /* keep empty */ }
      send('affiliate-click', { partner: host, page: page() });
    }
  }, true);
})();
