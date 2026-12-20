/* ==========================================================================
   NOTEBOOK PAGE — chrome only.
   Language toggle, mobile nav, footer year. The notebook itself is built by
   notes-render.js and does not change with the toggle: every note shows both
   languages at once, which is the point of the page.
   ========================================================================== */

(function () {

  const root = document.documentElement;

  function setLang(l) {
    root.setAttribute('data-lang', l);
    root.setAttribute('lang', l === 'ja' ? 'ja' : 'en');
    try { localStorage.setItem('shiyou-lang', l); } catch (e) { /* private mode */ }
    document.querySelectorAll('.lang__btn').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === l));
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    let saved = 'en';
    try { saved = localStorage.getItem('shiyou-lang') || (navigator.language.toLowerCase().startsWith('ja') ? 'ja' : 'en'); } catch (e) { /* ignore */ }

    document.querySelectorAll('.lang__btn').forEach(function (b) {
      b.addEventListener('click', function () { setLang(b.dataset.lang); });
    });

    const toggle = document.querySelector('.nav-toggle');
    const list = document.querySelector('.nav__list');
    if (toggle && list) toggle.addEventListener('click', function () {
      const open = list.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });

    setLang(saved);

    const year = document.querySelector('#year');
    if (year) year.textContent = new Date().getFullYear();
  });

})();
