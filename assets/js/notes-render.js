/* ==========================================================================
   THE NOTEBOOK — renderer
   --------------------------------------------------------------------------
   Two halves.

   FREE   full notebook pages: the photograph, then every note on it with
          English and Japanese side by side. This page deliberately ignores
          the site-wide language toggle — reading the two together is the
          whole point. Nothing here uses the .en / .ja classes, so the global
          show/hide rules leave it alone.

   LOCKED the rest, as sealed cards carrying only who wrote each note and
          what language it is in. The words are not in this file, not in the
          page, and not on the server — see assets/js/notes-free.js.
   ========================================================================== */

(function () {

  const IMG = '/assets/img/notes-free/';

  const escape = s => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  /* Line breaks inside a note are meaningful — the haiku, the signature
     line — so keep them. */
  const lines = s => escape(s).replace(/\n/g, '<br>');

  const LANGS = {
    en: { en: 'English',    ja: '英語' },
    ja: { en: 'Japanese',   ja: '日本語' },
    fr: { en: 'French',     ja: 'フランス語' },
    vi: { en: 'Vietnamese', ja: 'ベトナム語' },
    de: { en: 'German',     ja: 'ドイツ語' },
    nl: { en: 'Dutch',      ja: 'オランダ語' },
    id: { en: 'Indonesian', ja: 'インドネシア語' },
    tl: { en: 'Tagalog',    ja: 'タガログ語' },
    zh: { en: 'Chinese',    ja: '中国語' },
    da: { en: 'Danish',     ja: 'デンマーク語' }
  };

  const langName = code => LANGS[code] || { en: code, ja: code };

  /* "Anna — France · the Ha Giang Loop", dropping whatever is missing rather
     than leaving stray dashes behind. */
  function signature(n) {
    const who = [n.by, n.from].filter(Boolean).join(' — ');
    const parts = [who, n.where].filter(Boolean);
    if (!parts.length) {
      return '<span class="sig__anon">unsigned<span class="sig__anon-ja">署名なし</span></span>';
    }
    return escape(parts.join(' · '));
  }

  /* ---------------------------------------------------------------- FREE */

  function column(kind, label, text, isOriginal) {
    return '' +
      '<div class="qcol qcol--' + kind + '">' +
        '<span class="qcol__label">' + escape(label) +
          (isOriginal ? '<em class="qcol__asis">as written</em>' : '') +
        '</span>' +
        '<blockquote class="qcol__text">' + lines(text) + '</blockquote>' +
      '</div>';
  }

  function note(n) {
    const L  = n.lang || 'en';
    const ja = n.ja || (L === 'ja' ? n.orig : '');

    /* The original gets its own block only when it is neither of the two
       columns already on screen. */
    let original = '';
    if (n.orig && L !== 'en' && L !== 'ja') {
      original =
        '<div class="qorig" lang="' + escape(L) + '">' +
          '<span class="qorig__label">' + escape(langName(L).en) +
            ' <span class="qorig__label-ja">' + escape(langName(L).ja) + '</span>' +
          '</span>' +
          '<p class="qorig__text">' + lines(n.orig) + '</p>' +
        '</div>';
    }

    return '' +
      '<figure class="nbq' + (n.unsure ? ' nbq--unsure' : '') + '">' +
        original +
        '<div class="nbq__pair">' +
          column('en', 'English', n.en, L === 'en') +
          column('ja', '日本語',  ja,   L === 'ja') +
        '</div>' +
        (n.by || n.from || n.where ? '<figcaption class="sig">' + signature(n) + '</figcaption>' : '') +
        (n.unsure
          ? '<p class="nbq__flag">Some words here were hard to read — this transcription may be off.' +
            '<span class="nbq__flag-ja">読み取りにくい箇所があり、書き起こしが正確でない可能性があります。</span></p>'
          : '') +
      '</figure>';
  }

  function leaf(page, i) {
    const shots = (page.photos || []).map(function (src, k) {
      const label = 'Enlarge notebook page ' + (i + 1) +
                    (page.photos.length > 1 ? ', image ' + (k + 1) : '');
      return '<button class="nbshot" type="button" data-full="' + IMG + escape(src) + '" ' +
               'aria-label="' + escape(label) + '">' +
               /* The free pages are 1400x1050 or 1300x975 — both 4:3, so one
                  ratio keeps the lazy rows from reflowing as they arrive. */
               '<img src="' + IMG + escape(src) + '" alt="" loading="lazy" ' +
                    'decoding="async" width="1300" height="975">' +
             '</button>';
    }).join('');

    return '' +
      '<article class="leaf" id="leaf-' + (i + 1) + '">' +
        '<div class="leaf__shots">' + shots + '</div>' +
        '<div class="leaf__notes">' + (page.notes || []).map(note).join('') + '</div>' +
      '</article>';
  }

  const leaves = document.getElementById('leaves');
  if (leaves) leaves.innerHTML = FREE.map(leaf).join('');

  /* -------------------------------------------------------------- LOCKED */

  function sealed(page, i) {
    const rows = page.map(function (n) {
      const who = [n.by, n.from].filter(Boolean).join(' — ') ||
                  '<span class="sig__anon">unsigned</span>';
      /* A two-letter code rather than a word: the chip sits next to names in
         both languages, and "英語" beside "Anna — France" reads oddly in
         English while "English" is too long for the card. */
      const code = (n.lang || 'en').toUpperCase();
      const L = langName(n.lang || 'en');
      return '<li class="sealed__row">' +
               '<span class="sealed__who">' + (n.by || n.from ? escape(who) : who) + '</span>' +
               '<span class="sealed__lang" title="' + escape(L.en + ' / ' + L.ja) + '">' +
                 escape(code) +
               '</span>' +
             '</li>';
    }).join('');

    return '' +
      '<article class="sealed" aria-label="Locked notebook page">' +
        '<span class="sealed__no">' + String(i + 1).padStart(2, '0') + '</span>' +
        '<ul class="sealed__list">' + rows + '</ul>' +
        '<span class="sealed__lock" aria-hidden="true">' +
          '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
            '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>' +
          '</svg>' +
        '</span>' +
      '</article>';
  }

  const wall = document.getElementById('sealed-grid');
  if (wall) wall.innerHTML = LOCKED.map(sealed).join('');

  /* --------------------------------------------------------------- Counts */

  const freeNotes   = FREE.reduce((n, p) => n + p.notes.length, 0);
  const lockedNotes = LOCKED.reduce((n, p) => n + p.length, 0);
  const langs = new Set();
  FREE.forEach(p => p.notes.forEach(n => langs.add(n.lang || 'en')));
  LOCKED.forEach(p => p.forEach(n => langs.add(n.lang || 'en')));

  const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  set('count-notes',  freeNotes + lockedNotes);
  set('count-pages',  FREE.length + LOCKED.length);
  set('count-langs',  langs.size);
  set('count-free',      freeNotes);
  set('count-locked',    lockedNotes);
  set('count-locked-ja', lockedNotes);

  /* ------------------------------------------------------------- Lightbox
     A plain dialog with the page at full size, so the handwriting can
     actually be read. Escape and a click outside both close it. */

  const box    = document.getElementById('lightbox');
  const boxImg = box ? box.querySelector('img') : null;
  let lastFocus = null;

  function openBox(src, label) {
    if (!box || !boxImg) return;
    lastFocus = document.activeElement;
    boxImg.src = src;
    boxImg.alt = label || '';
    box.hidden = false;
    document.body.style.overflow = 'hidden';
    const close = box.querySelector('.lightbox__close');
    if (close) close.focus();
  }

  function closeBox() {
    if (!box) return;
    box.hidden = true;
    boxImg.src = '';
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  if (leaves) leaves.addEventListener('click', function (e) {
    const btn = e.target.closest('.nbshot');
    if (btn) openBox(btn.dataset.full, btn.getAttribute('aria-label'));
  });

  if (box) {
    box.addEventListener('click', function (e) {
      if (e.target === box || e.target.closest('.lightbox__close')) closeBox();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !box.hidden) closeBox();
    });
  }

})();
