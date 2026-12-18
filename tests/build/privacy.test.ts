/** Privacidad y textos legales en la web construida. */
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { BUSINESS, DATA_PROCESSORS } from '../../src/config/business.ts';
import { COOKIES, LEGAL_PATHS } from '../../src/config/site.ts';
import { CONTENT_PAGES, HOME_PAGES, SITE_DIR, dom, read } from './site.ts';

const builtScripts = readdirSync(join(SITE_DIR, '_astro'))
  .filter((f) => f.endsWith('.js'))
  .map((f) => readFileSync(join(SITE_DIR, '_astro', f), 'utf8'))
  .join('\n');

describe('terceros solo con consentimiento', () => {
  it.each(CONTENT_PAGES)('%s no carga iframes, scripts ni estilos de otros dominios', (file) => {
    const doc = dom(file);
    expect(doc.querySelectorAll('iframe[src]')).toHaveLength(0);
    for (const el of doc.querySelectorAll('script[src], link[rel="stylesheet"]')) {
      const url = el.getAttribute('src') ?? el.getAttribute('href') ?? '';
      expect(url, el.outerHTML).toMatch(/^\//);
    }
  });

  it('el mapa de Google espera al consentimiento (data-consent-src)', () => {
    const map = dom('index.html').querySelector('iframe[data-consent-src]');
    expect(map?.getAttribute('data-consent-src')).toMatch(/^https:\/\/www\.google\.com\/maps\?/);
  });
});

describe('aviso de cookies', () => {
  it.each(HOME_PAGES)('%s separa el texto del aviso de sus enlaces', (file) => {
    const text = dom(file).querySelector('[data-cookie-banner] p')?.textContent?.replace(/\s+/g, ' ') ?? '';
    expect(text).toMatch(/[.!] \S/);
    expect(text).toMatch(/\S · \S/);
    expect(text).not.toMatch(/\.[A-ZÀ-Ý]/);
  });
});

describe('cookies documentadas', () => {
  const policy = read('politica-cookies.html');

  it('cada cookie propia está en la política de cookies con su duración', () => {
    expect(policy).toContain(`<code>${COOKIES.consent.name}</code>`);
    expect(policy).toContain('1 año');
    expect(policy).toContain(`<code>${COOKIES.language.name}</code>`);
    expect(policy).toContain('30 días');
  });

  it('el JavaScript no crea cookies que no estén en COOKIES', () => {
    const known: string[] = Object.values(COOKIES).map((c) => c.name);
    for (const name of known) expect(builtScripts).toContain(name);
    const literalCookies = [...builtScripts.matchAll(/cookie\s*=\s*["'`]([\w-]+)=/g)].map((m) => m[1]);
    for (const name of literalCookies) expect(known).toContain(name);
  });
});

describe('textos legales', () => {
  it('el aviso legal muestra los datos de la empresa', () => {
    const text = dom(LEGAL_PATHS.notice.slice(1)).body.textContent ?? '';
    for (const value of [BUSINESS.legalName, BUSINESS.taxId, BUSINESS.address.full, BUSINESS.commercialRegistry]) {
      expect(text).toContain(value);
    }
  });

  it('la política de privacidad lista todos los proveedores', () => {
    const text = dom(LEGAL_PATHS.privacy.slice(1)).body.textContent ?? '';
    for (const processor of DATA_PROCESSORS) expect(text).toContain(processor.name);
  });

  it.each(CONTENT_PAGES)('%s enlaza las tres páginas legales y la configuración de cookies en el pie', (file) => {
    const footer = dom(file).querySelector('footer')!;
    for (const key of ['aviso-legal', 'privacidad', 'cookies', 'configurar-cookies']) {
      expect(footer.querySelector(`[data-legal-link="${key}"]`), key).not.toBeNull();
    }
  });
});

describe('formulario', () => {
  it.each(HOME_PAGES)('%s: casilla de privacidad obligatoria, sin marcar y con enlace a la política', (file) => {
    const doc = dom(file);
    const box = doc.querySelector<HTMLInputElement>('form[data-intake-form] input[name="privacy"]')!;
    expect(box.type).toBe('checkbox');
    expect(box.hasAttribute('required')).toBe(true);
    expect(box.hasAttribute('checked')).toBe(false);
    expect(box.closest('label')!.querySelector(`a[href="${LEGAL_PATHS.privacy}"]`)).not.toBeNull();
  });

  it.each(HOME_PAGES)('%s: campo trampa antispam oculto y fuera del orden de tabulación', (file) => {
    const honeypot = dom(file).querySelector('input[name="_honey"]')!;
    expect(honeypot.getAttribute('tabindex')).toBe('-1');
    expect(honeypot.closest('[aria-hidden="true"]')).not.toBeNull();
  });
});
