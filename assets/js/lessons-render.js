/* ==========================================================================
   NOTES FROM PEOPLE I MET — renderer
   Pinned-up paper notes: each card sits at a slight angle with a strip of
   washi tape, so a short line of text still reads as something kept rather
   than something typed.
   ========================================================================== */

(function () {

  const escape = s => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  const currentLang = () =>
    document.documentElement.getAttribute('data-lang') || 'en';

  /* A note counts as real once it has words in either language. */
  const hasWords = l => Boolean((l.en && l.en.trim()) || (l.ja && l.ja.trim()));

  function shown() {
    return LESSONS.filter(l => l.example ? SHOW_EXAMPLES : hasWords(l));
  }

  /* Where the note came from: "Ha — Vietnam · met in Ha Giang, 2024",
     dropping whichever parts are missing rather than leaving stray commas. */
  function byline(l, L) {
    const who = [l.name, l.from].filter(Boolean).join(L === 'ja' ? '・' : ' — ');
    const met = [l.where, l.year].filter(Boolean).join(', ');
    if (!who && !met) return '';
    if (!met) return who;
    const prefix = L === 'ja' ? '出会った場所：' : 'met in ';
    return who ? who + ' · ' + prefix + met : prefix + met;
  }

  function card(l, i) {
    const L = currentLang();
    /* Deterministic tilt: derived from the index so a note doesn't jump to a
       new angle every time the language toggles and the list re-renders. */
    const tilt = ((i * 37) % 5) - 2;                 // -2deg … +2deg
    const tape = ['--lavender', '--rose-pale', '--seafoam', '--gold'][i % 4];

    if (l.example) {
      return '<figure class="note note--example" style="--tilt:' + tilt + 'deg">' +
        '<span class="note__tape" style="background:var(' + tape + ')" aria-hidden="true"></span>' +
        '<span class="note__flag">' +
          (L === 'ja' ? '記入例 — 差し替えてください' : 'Example — replace me') +
        '</span>' +
        '<blockquote class="note__text note__text--blank">' +
          (L === 'ja'
            ? 'その人が教えてくれたことを、その人の言葉のまま'
            : 'What they taught you, in their words.') +
        '</blockquote>' +
        '<figcaption class="note__by">' +
          (L === 'ja' ? '名前・出身・出会った場所' : 'Name · where they were from · where you met') +
        '</figcaption>' +
      '</figure>';
    }

    /* Fall back to the other language rather than rendering an empty card. */
    const text = (l[L] && l[L].trim()) ? l[L] : (l.en && l.en.trim() ? l.en : l.ja);
    const by = byline(l, L);

    return '<figure class="note" style="--tilt:' + tilt + 'deg">' +
      '<span class="note__tape" style="background:var(' + tape + ')" aria-hidden="true"></span>' +
      '<blockquote class="note__text">' + escape(text).replace(/\r?\n/g, '<br>') + '</blockquote>' +
      (by ? '<figcaption class="note__by">' + escape(by) + '</figcaption>' : '') +
    '</figure>';
  }

  function render() {
    const wrap = document.getElementById('notes-grid');
    if (!wrap || typeof LESSONS === 'undefined') return;

    const list = shown();
    const section = document.getElementById('notes');

    /* An empty section is worse than no section — hide the whole thing until
       there is something in it. */
    if (section) section.hidden = list.length === 0;
    wrap.innerHTML = list.map(card).join('');
  }

  document.addEventListener('DOMContentLoaded', render);

  /* The language buttons live in main.js; re-render after they run so the
     notes switch language along with everything else. */
  document.addEventListener('click', function (e) {
    if (e.target.closest('.lang__btn')) setTimeout(render, 0);
  });

})();
