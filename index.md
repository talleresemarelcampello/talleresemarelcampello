---
layout: home
locale: es
---

{%- comment -%}
  Sugerencia de idioma no bloqueante: si el navegador está en inglés, alemán,
  francés o valenciano/catalán, muestra una barra para cambiar de idioma.
  La elección se guarda en la cookie de preferencias "lang_preference"
  (30 días), documentada en la política de cookies.
{%- endcomment -%}
<div id="lang-suggestion" class="lang-suggestion" role="region" aria-live="polite" hidden>
  <span id="lang-suggestion-text"></span>
  <button type="button" class="cookie-btn cookie-btn-accept" id="lang-suggestion-yes"></button>
  <button type="button" class="cookie-btn cookie-btn-reject" id="lang-suggestion-no"></button>
</div>

<script>
(function() {
  var OPTIONS = {
    en: { url: '/en/', text: 'This website is also available in English.', yes: 'View in English', no: 'Stay in Spanish' },
    de: { url: '/de/', text: 'Diese Website ist auch auf Deutsch verfügbar.', yes: 'Auf Deutsch ansehen', no: 'Auf Spanisch bleiben' },
    fr: { url: '/fr/', text: 'Ce site est aussi disponible en français.', yes: 'Voir en français', no: 'Rester en espagnol' },
    ca: { url: '/ca/', text: 'Aquest web també està disponible en valencià.', yes: 'Veure en valencià', no: 'Continuar en castellà' }
  };

  function setPreference(lang) {
    document.cookie = 'lang_preference=' + lang + '; max-age=2592000; path=/; SameSite=Lax';
  }

  if (window.location.pathname !== '/' || document.cookie.indexOf('lang_preference=') !== -1) return;

  var lang = (navigator.language || navigator.userLanguage || '').substring(0, 2).toLowerCase();
  var option = OPTIONS[lang];
  if (!option) return;

  var bar = document.getElementById('lang-suggestion');
  document.getElementById('lang-suggestion-text').textContent = option.text;
  var yes = document.getElementById('lang-suggestion-yes');
  var no = document.getElementById('lang-suggestion-no');
  yes.textContent = option.yes;
  no.textContent = option.no;
  yes.onclick = function() { setPreference(lang); window.location.href = option.url; };
  no.onclick = function() { setPreference('es'); bar.hidden = true; };
  bar.hidden = false;
})();
</script>
