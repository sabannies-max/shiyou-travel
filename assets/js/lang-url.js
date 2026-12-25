/* The URL decides the page language. /ja/ and budget-ja are Japanese. */
(function () {
  var path = location.pathname;
  var ja = /^\/ja(?:\/|$)/.test(path) || /(?:^|\/)budget-ja(?:\.html)?$/.test(path);
  var lang = ja ? 'ja' : 'en';
  var root = document.documentElement;
  root.lang = lang;
  root.setAttribute('data-lang', lang);
  try { localStorage.setItem('shiyou-lang', lang); } catch (e) {}
})();
