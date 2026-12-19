/* Synchronous language bootstrap (external script for strict CSP, zero FOUC) */
(function initLanguage() {
  var lang = 'es';

  try {
    var savedLang = window.localStorage.getItem('ja-portfolio-lang');
    if (savedLang === 'es' || savedLang === 'en') {
      lang = savedLang;
    }
  } catch (_err) {
    lang = 'es';
  }

  document.documentElement.setAttribute('lang', lang);
})();
