/**
 * Acceso a los textos de cada idioma. Ver docs/adr/0005-idiomas.md.
 */
import { es } from './es.ts';
import { en } from './en.ts';
import { de } from './de.ts';
import { fr } from './fr.ts';
import { ca } from './ca.ts';
import type { Locale } from './locales.ts';
import type { Dictionary } from './types.ts';

export * from './locales.ts';
export type { Dictionary } from './types.ts';

const DICTIONARIES: Record<Locale, Dictionary> = { es, en, de, fr, ca };

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale];
}
