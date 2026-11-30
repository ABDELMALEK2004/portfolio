(function () {
  var root = document.documentElement;
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  // Langue : choix mémorisé, sinon langue du navigateur (fr par défaut)
  var lang = get('lang') || ((navigator.language || 'fr').toLowerCase().indexOf('fr') === 0 ? 'fr' : 'en');
  var langBtn = document.getElementById('lang');
  function applyLang(l) {
    root.lang = l;
    langBtn.textContent = l === 'fr' ? 'EN' : 'FR';
    document.title = l === 'fr'
      ? 'Abdelmalek Elmansouri | Cybersécurité'
      : 'Abdelmalek Elmansouri | Cybersecurity';
  }
  applyLang(lang);
  langBtn.addEventListener('click', function () {
    lang = lang === 'fr' ? 'en' : 'fr';
    set('lang', lang);
    applyLang(lang);
  });

  // Thème : choix mémorisé, sinon préférence système
  var themeBtn = document.getElementById('theme');
  var saved = get('theme');
  var dark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  function applyTheme() { root.setAttribute('data-theme', dark ? 'dark' : 'light'); }
  applyTheme();
  themeBtn.addEventListener('click', function () {
    dark = !dark; set('theme', dark ? 'dark' : 'light'); applyTheme();
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
