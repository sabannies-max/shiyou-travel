/* Phase 4: track explicit partner link clicks, not confirmed sales.
   Preserve existing partner/page event fields; add provider and placement.
   No user-entered search terms, full URLs, emails or referral IDs are sent. */
(function () {
  function classify(href) {
    try {
      var u = new URL(href, location.href), h = u.hostname.toLowerCase().replace(/^www\./,''), p = u.searchParams;
      if (u.protocol !== 'https:' && u.protocol !== 'http:') return null;
      var provider = '';
      if (h === 'trip.com' && p.has('Allianceid') && p.has('SID')) provider = 'trip.com';
      else if (h === 'hostelworld.prf.hn' && /camref:/i.test(u.pathname)) provider = 'hostelworld';
      else if (h === 'getyourguide.com' && p.has('partner_id')) provider = 'getyourguide';
      else if (h === 'link.amazon' && u.pathname === '/B02OrH9bM') provider = 'amazon'; // verified redirect to the existing tagged Amazon product
      else if (/^amazon\.(co\.jp|com|co\.uk|de|fr|it|es|ca|com\.au)$/.test(h) && p.has('tag')) provider = 'amazon';
      else if (/^(airalo|yesim|saily|aviasales)\.tp\.st$/.test(h)) provider = h.split('.')[0];
      else if (h === 'safetywing.com' && p.has('referenceID')) provider = 'safetywing';
      else if (h === 'wise.com' && /^\/invite\//.test(u.pathname)) provider = 'wise';
      return provider ? {partner:h,provider:provider} : null;
    } catch(e) { return null; }
  }
  window.ShiyouAffiliate = { classify: classify };
  function send(name, data) {
    try { if (window.umami && typeof window.umami.track === 'function') window.umami.track(name, data); } catch(e) {}
  }
  function page() {
    var p = location.pathname.replace(/^\//,'').replace(/\/$/,'') || 'index.html';
    if (/^guide-[a-z0-9-]+\.html$/.test(p)) return 'place.html';
    return /^(index|shop|stays|tours|place|plan|recommend|map|notes|about|privacy|checklist|guides|safety|inspire)(\.html)?$/.test(p) ? p.replace(/\.html$/,'') + '.html' : 'other';
  }
  document.addEventListener('click', function(e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href') || '', current = page();
    if (/^mailto:/i.test(href)) {
      send(/membership/i.test(href) ? 'waitlist-click' : 'email-click', {page:current});
      return;
    }
    var aff = classify(href);
    if (!aff) return;
    var context = a.closest('#find-book,#step-1,#step-2,#step-3,#step-4,#step-5,#shop-list,#app-map,#stay-list,#tours-grid');
    var placement = context ? context.id : 'other';
    send('affiliate-click',{partner:aff.partner,provider:aff.provider,page:current,placement:placement});
  },true);
})();
