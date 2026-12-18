/**
 * Idiomas de la web (sin los textos, para que el JavaScript del navegador no
 * cargue los cinco diccionarios). Ver docs/adr/0005-idiomas.md.
 */
export const LOCALES = ['es', 'en', 'de', 'fr', 'ca'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'es';

/** Nombre de cada idioma en su propio idioma (selector de idioma). */
export const LANGUAGE_NAMES: Record<Locale, string> = {
  es: 'Español',
  en: 'English',
  de: 'Deutsch',
  fr: 'Français',
  ca: 'Valencià',
};

/** Etiqueta BCP 47 para hreflang y `<html lang>`. */
export const HTML_LANG: Record<Locale, string> = {
  es: 'es-ES',
  en: 'en',
  de: 'de',
  fr: 'fr',
  ca: 'ca-ES-valencia',
};

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/** Ruta de la portada de un idioma: "/" para el castellano, "/en/" para el inglés… */
export function homePath(locale: Locale): string {
  return locale === DEFAULT_LOCALE ? '/' : `/${locale}/`;
}

/**
 * Idioma que se sugiere al visitante de la portada en castellano según el
 * idioma del navegador, o null si no hay que sugerir nada.
 */
export function suggestLocale(
  browserLanguage: string | undefined,
  pathname: string,
  hasPreference: boolean,
): Exclude<Locale, 'es'> | null {
  if (pathname !== '/' || hasPreference || !browserLanguage) return null;
  const code = browserLanguage.slice(0, 2).toLowerCase();
  if (code === DEFAULT_LOCALE || !isLocale(code)) return null;
  return code as Exclude<Locale, 'es'>;
}
