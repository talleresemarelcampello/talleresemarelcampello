/** Muestra la sugerencia de idioma (ver LanguageSuggestion.astro). */
import { hasLanguagePreference, languageCookie } from '../lib/consent.ts';
import { suggestLocale } from '../i18n/locales.ts';

interface Option {
  url: string;
  text: string;
  yes: string;
  no: string;
}

export function initLanguageSuggestion(root: Document = document, nav: Navigator = navigator): void {
  const bar = root.querySelector<HTMLElement>('[data-lang-suggestion]');
  if (!bar) return;
  const options = JSON.parse(bar.dataset.options ?? '{}') as Record<string, Option>;
  const locale = suggestLocale(nav.language, root.location.pathname, hasLanguagePreference(root.cookie));
  const option = locale ? options[locale] : undefined;
  if (!locale || !option) return;

  const text = bar.querySelector('[data-lang-suggestion-text]');
  const yes = bar.querySelector<HTMLButtonElement>('[data-lang-suggestion-yes]');
  const no = bar.querySelector<HTMLButtonElement>('[data-lang-suggestion-no]');
  if (!text || !yes || !no) return;

  text.textContent = option.text;
  yes.textContent = option.yes;
  no.textContent = option.no;
  yes.addEventListener('click', () => {
    root.cookie = languageCookie(locale);
    root.location.href = option.url;
  });
  no.addEventListener('click', () => {
    root.cookie = languageCookie('es');
    bar.hidden = true;
  });
  bar.hidden = false;
}
