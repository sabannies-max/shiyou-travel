/* ==========================================================================
   PHOTO GALLERY
   Lets an activity — a destination card, a route, a tour operator — open the
   photos Shiyou actually took there.

   Two halves:
     1. A probe. SHOTS lists slots, and a slot may name a file that does not
        exist yet. Opening a lightbox onto a missing file shows a broken frame,
        so every file is loaded once up front and only the ones that decode are
        kept. That also gives an honest count for the button label.
     2. decorate(). Any element carrying data-album gets a "Photos (n)" button
        injected, but only if that album has real photos. Renderers therefore
        stay ignorant of the gallery — they just tag a card and move on.

   Wiring an activity to an album is the ACTIVITY_ALBUM map below.
   ========================================================================== */

const Gallery = (function () {

  /* Which activity id maps to which album. An activity with no entry here
     simply never shows a photo button. */
  const ACTIVITY_ALBUM = {
    /* index.html — destination cards (DESTINATIONS[].id) */
    destination: {
      'chiang-mai': 'chiang-mai',
      'ha-giang': 'ha-giang',
      'hoi-an': 'hoi-an',
      'luang-prabang': 'luang-prabang',
      'koh-tao': 'koh-tao',
      'cappadocia': 'cappadocia',
      'istanbul': 'istanbul',
      'venice': 'venice',
      'nusa-penida': 'nusa-penida',
      'colmar': 'colmar+strasbourg',
      'dublin': 'dublin',
      'siem-reap': 'siem-reap',
      'izmit': 'izmit',
      'albisola': 'albisola',
      'chicago': 'chicago',
      'strasbourg': 'strasbourg',
      'siargao': 'siargao',
      'hanoi': 'hanoi',
      'east-java': 'east-java',
      'lombok': 'lombok'
    },
    /* plan.html — Japan place cards (JAPAN_PLACES[].id) */
    japan: {
      'kyoto': 'kyoto',
      'kobe': 'kobe',
      'ise-shima': 'ise-shima',
      'nagano': 'nagano'
    },
    /* plan.html — routes (ROUTES[].id). Multi-stop routes use a combined
       album ('a+b') so every stop's photos show up together. */
    route: {
      'alsace': 'colmar+strasbourg',
      'dolomites': 'venice+cortina',
      'balkans': 'zagreb+belgrade+sofia',
      'turkiye': 'istanbul+cappadocia',
      'ireland': 'dublin',
      'riviera': 'nice+monaco',
      'north-thailand': 'chiang-mai+chiang-rai',
      'vietnam-north': 'ha-giang+hanoi+sapa+ninh-binh',
      'vietnam-central': 'hoi-an+da-nang',
      'laos-slow': 'luang-prabang+vientiane+nong-khiaw',
      'thai-islands': 'bangkok+koh-tao',
      'bali-islands': 'bali+nusa-penida+lombok',
      'cambodia': 'siem-reap'
    },
    /* tours.html — operators (TOURS[].id). The three Ha Giang operators all
       run the loop these photos are from; Mador is in Malang, East Java. */
    tour: {
      'hagiang-motor': 'ha-giang',
      'roadkings': 'ha-giang',
      'bong': 'ha-giang',
      'mador': 'east-java',
      'khaosok': 'khao-sok',
      'slowboat': 'luang-prabang',
      'philippines': 'siargao+cebu+manila'
    }
  };

  const BASE = '/assets/img/shots/';

  let albums = {};        // album key -> [shot, …] (only files that exist)
  let ready = false;
  let lastFocus = null;
  let state = null;       // { key, list, i } while open

  const esc = s => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  const lang = () =>
    document.documentElement.getAttribute('data-lang') === 'ja' ? 'ja' : 'en';

  /* --- Probe -------------------------------------------------------------- */

  /* Ask the server whether the file exists without downloading it (HEAD).
     Over file:// there is no server to ask, so fall back to decoding the
     image — slower, but only happens when the site is opened from disk. */
  function probeByImage(shot) {
    return new Promise(function (resolve) {
      const img = new Image();
      img.onload = function () { resolve(shot); };
      img.onerror = function () { resolve(null); };
      img.src = BASE + shot.file;
    });
  }

  function probe(shot) {
    if (location.protocol === 'file:' || !window.fetch) return probeByImage(shot);
    return fetch(BASE + shot.file, { method: 'HEAD' })
      .then(function (r) { return r.ok ? shot : null; })
      .catch(function () { return probeByImage(shot); });
  }

  function init() {
    if (typeof SHOTS === 'undefined') return Promise.resolve();
    return Promise.all(SHOTS.map(probe)).then(function (found) {
      albums = {};
      found.forEach(function (shot) {
        if (!shot || !shot.album) return;
        (albums[shot.album] = albums[shot.album] || []).push(shot);
      });
      ready = true;
      decorate();
    });
  }

  function albumFor(kind, id) {
    const m = ACTIVITY_ALBUM[kind];
    return m ? m[id] : undefined;
  }

  /* A key like 'zagreb+belgrade+sofia' is a route's combined album. */
  const listFor = key => String(key || '').split('+')
    .reduce(function (all, k) { return all.concat(albums[k] || []); }, []);

  const count = key => listFor(key).length;

  /* --- Button injection --------------------------------------------------- */

  /* Cards are re-rendered on every language switch, which wipes injected
     buttons — so this is safe (and expected) to call repeatedly. */
  function decorate(root) {
    if (!ready) return;
    const L = lang();
    const scope = root || document;

    scope.querySelectorAll('[data-album]').forEach(function (el) {
      const key = el.getAttribute('data-album');
      const n = count(key);
      if (!n) return;
      if (el.querySelector(':scope > .gal-btn')) return;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gal-btn';
      btn.setAttribute('data-album', key);
      btn.innerHTML =
        '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" ' +
        'stroke="currentColor" stroke-width="1.8" aria-hidden="true">' +
        '<rect x="3" y="5" width="18" height="14" rx="2"/>' +
        '<circle cx="8.5" cy="10" r="1.5"/><path d="m21 15-5-5L5 19"/></svg>' +
        '<span>' + (L === 'ja' ? '写真 ' + n + '枚' : 'Photos (' + n + ')') + '</span>';
      el.appendChild(btn);
    });
  }

  /* --- Lightbox ----------------------------------------------------------- */

  function shell() {
    let el = document.getElementById('gal');
    if (el) return el;

    el = document.createElement('div');
    el.id = 'gal';
    el.className = 'gal';
    el.hidden = true;
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.innerHTML =
      '<div class="gal__scrim" data-close></div>' +
      '<div class="gal__box" role="document">' +
        '<button type="button" class="gal__x" data-close aria-label="Close">' +
          '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
          'stroke-width="2" stroke-linecap="round" aria-hidden="true">' +
          '<path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
        '<button type="button" class="gal__nav gal__nav--prev" data-step="-1" aria-label="Previous">' +
          '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
          'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<path d="m15 18-6-6 6-6"/></svg></button>' +
        '<figure class="gal__fig">' +
          '<div class="gal__stage"><img class="gal__img" alt=""></div>' +
          '<figcaption class="gal__cap">' +
            '<p class="gal__meta"><span class="gal__count"></span></p>' +
          '</figcaption>' +
        '</figure>' +
        '<button type="button" class="gal__nav gal__nav--next" data-step="1" aria-label="Next">' +
          '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
          'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<path d="m9 18 6-6-6-6"/></svg></button>' +
      '</div>';

    el.addEventListener('click', function (e) {
      if (e.target.closest('[data-close]')) return close();
      const step = e.target.closest('[data-step]');
      if (step) go(Number(step.getAttribute('data-step')));
    });

    document.body.appendChild(el);
    return el;
  }

  function paint() {
    if (!state) return;
    const el = shell();
    const L = lang();
    const shot = state.list[state.i];

    const img = el.querySelector('.gal__img');
    img.src = BASE + shot.file;
    img.alt = shot[L] || shot.en || '';

    el.querySelector('.gal__count').textContent =
      (state.i + 1) + ' / ' + state.list.length;

    const solo = state.list.length < 2;
    el.querySelectorAll('.gal__nav').forEach(function (b) { b.hidden = solo; });

    /* Preload the neighbours so arrowing through does not flash. */
    [state.i - 1, state.i + 1].forEach(function (j) {
      const n = state.list[(j + state.list.length) % state.list.length];
      if (n) { const p = new Image(); p.src = BASE + n.file; }
    });
  }

  function go(step) {
    if (!state) return;
    state.i = (state.i + step + state.list.length) % state.list.length;
    paint();
  }

  function onKey(e) {
    if (!state) return;
    if (e.key === 'Escape') { e.preventDefault(); return close(); }
    if (e.key === 'ArrowRight') { e.preventDefault(); return go(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); return go(-1); }
    if (e.key !== 'Tab') return;

    /* Keep focus inside the dialog while it is open. */
    const f = shell().querySelectorAll('button:not([hidden])');
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  function open(key, index) {
    const list = listFor(key);
    if (!list.length) return;

    lastFocus = document.activeElement;
    state = { key: key, list: list, i: Math.max(0, Math.min(index || 0, list.length - 1)) };

    const el = shell();
    el.hidden = false;
    document.body.classList.add('gal-open');
    paint();
    document.addEventListener('keydown', onKey);
    el.querySelector('.gal__x').focus();
  }

  function close() {
    const el = document.getElementById('gal');
    if (el) el.hidden = true;
    document.body.classList.remove('gal-open');
    document.removeEventListener('keydown', onKey);
    state = null;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* --- Delegated openers -------------------------------------------------- */

  document.addEventListener('click', function (e) {
    const btn = e.target.closest('.gal-btn');
    if (btn) {
      e.preventDefault();
      e.stopPropagation();
      return open(btn.getAttribute('data-album'), 0);
    }

    /* The map-page scrapbook: clicking a photo opens it in the lightbox at
       that exact frame. Empty slots have no loaded image, so they are skipped. */
    const shotEl = e.target.closest('.shot.has-photo');
    if (shotEl) {
      const img = shotEl.querySelector('img');
      if (!img) return;
      const file = (img.getAttribute('src') || '').split('/').pop().split('?')[0];
      const keys = Object.keys(albums);
      for (let k = 0; k < keys.length; k++) {
        const idx = albums[keys[k]].findIndex(function (s) { return s.file === file; });
        if (idx > -1) { e.preventDefault(); return open(keys[k], idx); }
      }
    }
  });

  function startProbe() {
    if (typeof SHOTS === 'undefined') return;
    const run = function () { init(); };
    if ('requestIdleCallback' in window) requestIdleCallback(run, { timeout: 2500 });
    else window.addEventListener('load', run);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startProbe);
  else startProbe();

  return {
    init: init,
    decorate: decorate,
    open: open,
    close: close,
    count: count,
    albumFor: albumFor,
    isReady: function () { return ready; }
  };

})();
