/**
 * Cookies propias: lectura y escritura (funciones puras para poder probarlas).
 * Cada cookie que se crea debe estar en src/config/site.ts › COOKIES y en la
 * política de cookies (lo comprueba tests/build/privacy.test.ts).
 */
import { COOKIES } from '../config/site.ts';

export type ConsentChoice = 'accepted' | 'rejected';

export function readCookie(cookieHeader: string, name: string): string | null {
  for (const part of cookieHeader.split(';')) {
    const [key, ...rest] = part.trim().split('=');
    if (key === name) return decodeURIComponent(rest.join('='));
  }
  return null;
}

export function serializeCookie(name: string, value: string, maxAgeDays: number): string {
  const maxAge = Math.round(maxAgeDays * 24 * 60 * 60);
  return `${name}=${encodeURIComponent(value)}; max-age=${maxAge}; path=/; SameSite=Lax`;
}

export function getConsent(cookieHeader: string): ConsentChoice | null {
  const value = readCookie(cookieHeader, COOKIES.consent.name);
  return value === 'accepted' || value === 'rejected' ? value : null;
}

export function consentCookie(choice: ConsentChoice): string {
  return serializeCookie(COOKIES.consent.name, choice, COOKIES.consent.maxAgeDays);
}

export function languageCookie(locale: string): string {
  return serializeCookie(COOKIES.language.name, locale, COOKIES.language.maxAgeDays);
}

export function hasLanguagePreference(cookieHeader: string): boolean {
  return readCookie(cookieHeader, COOKIES.language.name) !== null;
}
