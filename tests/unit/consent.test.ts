import { describe, expect, it } from 'vitest';
import {
  consentCookie,
  getConsent,
  hasLanguagePreference,
  languageCookie,
  readCookie,
  serializeCookie,
} from '../../src/lib/consent.ts';

describe('cookies propias', () => {
  it('lee una cookie entre varias', () => {
    expect(readCookie('a=1; cookieConsent=accepted; b=2', 'cookieConsent')).toBe('accepted');
    expect(readCookie('a=1', 'cookieConsent')).toBeNull();
    expect(readCookie('x=a%20b', 'x')).toBe('a b');
  });

  it('serializa con duración, ruta y SameSite', () => {
    expect(serializeCookie('x', 'a b', 1)).toBe('x=a%20b; max-age=86400; path=/; SameSite=Lax');
  });

  it('consentimiento: 1 año y solo valores conocidos', () => {
    expect(consentCookie('accepted')).toBe('cookieConsent=accepted; max-age=31536000; path=/; SameSite=Lax');
    expect(getConsent('cookieConsent=rejected')).toBe('rejected');
    expect(getConsent('cookieConsent=quizas')).toBeNull();
    expect(getConsent('')).toBeNull();
  });

  it('preferencia de idioma: 30 días', () => {
    expect(languageCookie('en')).toBe('lang_preference=en; max-age=2592000; path=/; SameSite=Lax');
    expect(hasLanguagePreference('lang_preference=en')).toBe(true);
    expect(hasLanguagePreference('')).toBe(false);
  });
});
