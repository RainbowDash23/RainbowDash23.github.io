/* Synchronous theme & language bootstrap (external script for strict CSP, zero FOUC) */
(function initPreferences() {
  var root = document.documentElement;
  var theme = 'dark';
  var lang = 'es';

  try {
    var savedTheme = window.localStorage.getItem('ja-portfolio-theme');
    if (savedTheme === 'light' || savedTheme === 'dark') {
      theme = savedTheme;
    }
  } catch (_err) {
    theme = 'dark';
  }

  try {
    var savedLang = window.localStorage.getItem('ja-portfolio-lang');
    if (savedLang === 'es' || savedLang === 'en') {
      lang = savedLang;
    }
  } catch (_err) {
    lang = 'es';
  }

  root.setAttribute('data-theme', theme);
  root.setAttribute('lang', lang);
})();
