import { describe, expect, it } from 'vitest';
import { SERVICE_IDS } from '../../src/config/services.ts';
import { LOCALES, getDictionary, homePath, isLocale, suggestLocale } from '../../src/i18n/index.ts';

/** Estructura de un objeto: claves anidadas y longitud de las listas. */
function shape(value: unknown, path = ''): string[] {
  if (Array.isArray(value)) return [`${path}[${value.length}]`, ...value.flatMap((v, i) => shape(v, `${path}[${i}]`))];
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([k, v]) => [`${path}.${k}`, ...shape(v, `${path}.${k}`)]);
  }
  return [];
}

const es = getDictionary('es');

describe('diccionarios', () => {
  it.each(LOCALES.filter((l) => l !== 'es'))('"%s" tiene las mismas claves y listas que el castellano', (locale) => {
    expect(shape(getDictionary(locale))).toEqual(shape(es));
  });

  it.each(LOCALES)('"%s" no tiene textos vacíos (salvo la nota de versión vinculante en castellano)', (locale) => {
    const empty: string[] = [];
    const walk = (value: unknown, path: string) => {
      if (typeof value === 'string' && value.trim() === '') empty.push(path);
      else if (value && typeof value === 'object') Object.entries(value).forEach(([k, v]) => walk(v, `${path}.${k}`));
    };
    walk(getDictionary(locale), '');
    expect(empty).toEqual(locale === 'es' ? ['.legal.bindingVersion'] : []);
  });

  it.each(LOCALES)('"%s" describe todos los servicios', (locale) => {
    expect(Object.keys(getDictionary(locale).services.items)).toEqual([...SERVICE_IDS]);
  });

  it.each(LOCALES)('"%s": título ≤ 70 y descripción ≤ 160 caracteres (buscadores)', (locale) => {
    const { meta } = getDictionary(locale);
    expect(meta.title.length).toBeLessThanOrEqual(70);
    expect(meta.description.length).toBeLessThanOrEqual(160);
  });
});

describe('rutas e idioma sugerido', () => {
  it('homePath', () => {
    expect(homePath('es')).toBe('/');
    expect(homePath('ca')).toBe('/ca/');
  });

  it('isLocale', () => {
    expect(isLocale('de')).toBe(true);
    expect(isLocale('it')).toBe(false);
  });

  it.each([
    ['en-GB', '/', false, 'en'],
    ['ca-ES-valencia', '/', false, 'ca'],
    ['de', '/', true, null], // ya eligió idioma
    ['de', '/en/', false, null], // no está en la portada en castellano
    ['es-ES', '/', false, null],
    ['it-IT', '/', false, null],
    [undefined, '/', false, null],
  ] as const)('navegador %s en %s (preferencia: %s) → %s', (lang, path, pref, expected) => {
    expect(suggestLocale(lang, path, pref)).toBe(expected);
  });
});
